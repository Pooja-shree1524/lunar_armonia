import React, { useState } from 'react'
import { Card, Button } from '../components/ui'
import { ChatBubble, TypingIndicator } from '../components/chat/ChatWidget'

const ChatPage = () => {
  const [messages, setMessages] = useState([
    { id: 1, message: 'Welcome to Lunar Armonia AI! How can I help you with your hormonal health today?', role: 'assistant' }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  const getReply = (question) => {
    const text = question.toLowerCase()
    if (text.includes('period') || text.includes('cycle')) {
      return 'Tracking your cycle can help identify hormonal patterns. Try logging your symptoms daily.'
    }
    if (text.includes('mood') || text.includes('anxiety') || text.includes('stress')) {
      return 'Mood shifts are common with hormonal changes. Gentle movement, sleep, and hydration can help.'
    }
    if (text.includes('diet') || text.includes('food')) {
      return 'A balanced diet rich in whole foods and healthy fats supports hormonal balance.'
    }
    if (text.includes('sleep')) {
      return 'Consistent sleep is vital for hormone regulation. Aim for 7-9 hours each night.'
    }
    return 'Lunar Armonia AI is learning! For now, focus on healthy routines, hydration, and stress relief.'
  }

  const handleSend = () => {
    if (!input.trim()) return

    const userMessage = { id: Date.now(), message: input, role: 'user' }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setLoading(true)

    setTimeout(() => {
      const reply = getReply(input)
      setMessages(prev => [...prev, { id: Date.now() + 1, message: reply, role: 'assistant' }])
      setLoading(false)
    }, 600)
  }

  return (
    <div className='py-12'>
      <div className='container max-w-2xl'>
        <Card className='h-[600px] flex flex-col'>
          <div className='border-b border-border pb-4 mb-4'>
            <h1 className='font-heading text-2xl font-bold text-text-dark'>💬 Lunar Armonia AI</h1>
            <p className='text-sm text-text-mid'>Ask anything about your hormonal health</p>
          </div>

          <div className='flex-1 overflow-y-auto mb-4 pr-2'>
            <div className='bg-rose text-white p-3 rounded-soft mb-4 text-sm'>
              ⚠️ Medical Disclaimer: Lunar Armonia AI provides educational information only. Always consult with a healthcare professional.
            </div>

            {messages.map(msg => (
              <ChatBubble key={msg.id} message={msg.message} role={msg.role} />
            ))}

            {loading && <TypingIndicator />}
          </div>

          <div className='flex gap-2 border-t border-border pt-4'>
            <input
              type='text'
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder='Ask your question here...'
              className='flex-1 px-4 py-3 border border-border rounded-soft focus:outline-none focus:ring-2 focus:ring-rose'
              disabled={loading}
            />
            <Button onClick={handleSend} disabled={loading || !input.trim()}>Send</Button>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default ChatPage
