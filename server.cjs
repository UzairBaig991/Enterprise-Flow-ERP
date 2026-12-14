const http = require('node:http')
require('dotenv').config()

const port = Number(process.env.AI_PORT || 8787)
const apiKey = process.env.OPENAI_API_KEY
const model = process.env.OPENAI_MODEL || 'gpt-4.1-mini'

const send = (response, status, body) => {
  response.writeHead(status, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': 'http://localhost:5173' })
  response.end(JSON.stringify(body))
}

const server = http.createServer(async (request, response) => {
  if (request.method === 'OPTIONS') {
    response.writeHead(204, { 'Access-Control-Allow-Origin': 'http://localhost:5173', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Allow-Methods': 'POST, OPTIONS' })
    response.end()
    return
  }
  if (request.method !== 'POST' || request.url !== '/api/ai') {
    send(response, 404, { error: 'Not found' })
    return
  }
  if (!apiKey) {
    send(response, 503, { error: 'OpenAI is not configured. Add OPENAI_API_KEY to the server environment.' })
    return
  }
  let raw = ''
  request.on('data', (chunk) => { raw += chunk })
  request.on('end', async () => {
    try {
      const body = JSON.parse(raw || '{}')
      const messages = Array.isArray(body.messages) ? body.messages.slice(-12) : []
      const context = body.context && typeof body.context === 'object' ? JSON.stringify(body.context).slice(0, 12000) : '{}'
      const input = messages.map((message) => ({ role: message.role === 'assistant' ? 'assistant' : 'user', content: String(message.content || '') }))
      let openAiResponse
      try {
        openAiResponse = await fetch('https://api.openai.com/v1/responses', { method: 'POST', headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ model, instructions: `You are EnterpriseFlow AI, an ERP business assistant. Answer the user's actual question directly and differently for each request. Use the ERP context below when relevant, state when data is missing, and never invent metrics or claim an action was completed. ERP context: ${context}`, input }) })
      } catch (error) {
        send(response, 502, { error: `Unable to reach OpenAI: ${error.message || 'network request failed.'}` })
        return
      }
      let result
      try {
        result = await openAiResponse.json()
      } catch {
        send(response, 502, { error: 'OpenAI returned an unreadable response.' })
        return
      }
      if (!openAiResponse.ok) {
        const providerMessage = result.error?.message || 'OpenAI request failed.'
        const error = openAiResponse.status === 401 ? 'The OpenAI API key was rejected or invalidated. Create a new key and replace OPENAI_API_KEY in .env.' : openAiResponse.status === 429 ? 'OpenAI rejected the request because the project has no available quota or billing capacity.' : providerMessage
        send(response, openAiResponse.status, { error })
        return
      }
      const answer = result.output?.flatMap((item) => item.content || []).find((item) => item.type === 'output_text')?.text || 'The AI service returned no text.'
      send(response, 200, { answer })
    } catch (error) { send(response, 400, { error: error.message || 'Invalid request.' }) }
  })
})

server.listen(port, () => console.log(`EnterpriseFlow AI endpoint listening on http://localhost:${port}`))
