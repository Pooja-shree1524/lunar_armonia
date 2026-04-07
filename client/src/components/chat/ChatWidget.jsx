import React, { useState, useEffect, useRef } from 'react'
import { Card, Button } from '../ui'

export const ChatBubble = ({ message, role }) => (
  <div className={`flex ${role === 'user' ? 'justify-end' : 'justify-start'} mb-4`}>
    <div className={`max-w-xs lg:max-w-md px-4 py-3 rounded-softer ${
      role === 'user' 
        ? 'bg-rose text-white rounded-br-none' 
        : 'bg-white border border-border rounded-bl-none'
    }`}>
      <p className={role === 'user' ? 'text-white' : 'text-text-dark'}>
        {message}
      </p>
    </div>
  </div>
)

export const TypingIndicator = () => (
  <div className='flex gap-1'>
    <div className='w-2 h-2 bg-text-mid rounded-full animate-bounce' style={{ animationDelay: '0s' }}></div>
    <div className='w-2 h-2 bg-text-mid rounded-full animate-bounce' style={{ animationDelay: '0.1s' }}></div>
    <div className='w-2 h-2 bg-text-mid rounded-full animate-bounce' style={{ animationDelay: '0.2s' }}></div>
  </div>
)

export const ChatWidget = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState([
    { id: 1, message: 'Hi! I\'m Lunar Arumonia AI. How can I help you today?', role: 'assistant' }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = async () => {
    if (!input.trim()) return
    
    setMessages(prev => [...prev, { id: Date.now(), message: input, role: 'user' }])
    setInput('')
    setLoading(true)
    
    // TODO: Call /api/chat endpoint
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        id: Date.now() + 1,
        message: 'Lunar Arumonia AI is coming soon! Stay tuned.',
        role: 'assistant' 
      }])
      setLoading(false)
    }, 1000)
  }

  if (!isOpen) return null

  return (
    <Card className='fixed bottom-20 right-4 w-96 h-[500px] flex flex-col shadow-soft z-40'>
      <div className='flex justify-between items-center border-b border-border pb-3 mb-4'>
        <h3 className='font-heading font-bold text-text-dark'>Lunar Arumonia AI</h3>
        <button 
          onClick={onClose}
          className='text-text-mid hover:text-text-dark text-2xl leading-none'
        >
          ×
        </button>
      </div>
      
      <div className='flex-1 overflow-y-auto mb-4 pr-2'>
        {messages.map(msg => (
          <ChatBubble key={msg.id} message={msg.message} role={msg.role} />
        ))}
        {loading && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </div>
      
      <div className='flex gap-2 border-t border-border pt-4'>
        <input 
          type='text'
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          placeholder='Type your message...'
          className='flex-1 px-3 py-2 border border-border rounded-soft focus:outline-none focus:ring-2 focus:ring-rose text-sm'
        />
        <Button size='sm' onClick={handleSend} disabled={loading}>Send</Button>
      </div>
    </Card>
  )
}
