import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { ChatWidget } from './components/chat/ChatWidget'
import { useAuth } from './hooks/useAuth'

// Pages
import LandingPage from './pages/LandingPage'
import SignupPage from './pages/SignupPage'
import LoginPage from './pages/LoginPage'
import OnboardingPage from './pages/OnboardingPage'
import DashboardPage from './pages/DashboardPage'
import SymptomCheckerPage from './pages/SymptomCheckerPage'
import LabReportsPage from './pages/LabReportsPage'
import ConditionPage from './pages/ConditionPage'
import ChatPage from './pages/ChatPage'
import ResourcesPage from './pages/ResourcesPage'
import SettingsPage from './pages/SettingsPage'

const PrivateRoute = ({ element }) => {
  const { isAuthenticated } = useAuth()
  return isAuthenticated ? element : <Navigate to='/login' />
}

function App() {
  const [chatOpen, setChatOpen] = useState(false)

  return (
    <Router>
      <div className='flex flex-col min-h-screen bg-cream'>
        <Navbar />
        
        <main className='flex-1'>
          <Routes>
            <Route path='/' element={<LandingPage />} />
            <Route path='/signup' element={<SignupPage />} />
            <Route path='/login' element={<LoginPage />} />
            <Route path='/onboarding' element={<PrivateRoute element={<OnboardingPage />} />} />
            <Route path='/dashboard' element={<PrivateRoute element={<DashboardPage />} />} />
            <Route path='/symptom-checker' element={<SymptomCheckerPage />} />
            <Route path='/lab-reports' element={<PrivateRoute element={<LabReportsPage />} />} />
            <Route path='/conditions/:slug' element={<ConditionPage />} />
            <Route path='/chat' element={<PrivateRoute element={<ChatPage />} />} />
            <Route path='/resources' element={<ResourcesPage />} />
            <Route path='/settings' element={<PrivateRoute element={<SettingsPage />} />} />
          </Routes>
        </main>
        
        <Footer />
        
        {/* Floating Chat Button */}
        <button 
          onClick={() => setChatOpen(!chatOpen)}
          className='fixed bottom-4 right-4 w-14 h-14 rounded-full bg-rose text-white shadow-soft flex items-center justify-center hover:bg-mauve transition-colors z-30'
        >
          💬
        </button>
        
        <ChatWidget isOpen={chatOpen} onClose={() => setChatOpen(false)} />
      </div>
    </Router>
  )
}

export default App
