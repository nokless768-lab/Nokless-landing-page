import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './lib/auth.jsx'
import Home from './pages/Home.jsx'
import Solution from './pages/Solution.jsx'
import NewPost from './pages/NewPost.jsx'
import Legal from './pages/Legal.jsx'
import ScrollManager from './components/ScrollManager.jsx'
import Blog from './pages/Blog.jsx'
import BlogPost from './pages/BlogPost.jsx'
import AuthLayout from './pages/AuthLayout.jsx'
import Dashboard from './pages/Dashboard.jsx'
import ForgotPassword from './pages/ForgotPassword.jsx'
import Invite from './pages/Invite.jsx'

export default function App() {
  return (
    <AuthProvider>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/solutions/:slug" element={<Solution />} />
        <Route path="/blog/new" element={<NewPost />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="/privacy" element={<Legal kind="privacy" />} />
        <Route path="/terms" element={<Legal kind="terms" />} />
        <Route path="/login" element={<AuthLayout mode="login" />} />
        <Route path="/register" element={<AuthLayout mode="register" />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/invite/:id" element={<Invite />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthProvider>
  )
}
