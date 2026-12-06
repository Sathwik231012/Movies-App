import {useState} from 'react'
import {Navigate, useNavigate} from 'react-router'
import Cookies from 'js-cookie'
import endpoints from '../endpoints'
import {HiOutlineEye, HiOutlineEyeOff} from 'react-icons/hi'

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [visible, setVisible] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const navigate = useNavigate()
  if (Cookies.get('jwt_token')) return <Navigate to="/" replace />
  async function submit(event) {
    event.preventDefault()
    setBusy(true)
    setError('')
    try {
      const response = await fetch(endpoints.login, {method: 'POST', body: JSON.stringify({username, password})})
      const data = await response.json()
      if (!response.ok || !data.jwt_token) throw new Error(data.error_msg || 'Sign-in failed')
      localStorage.setItem('username', username)
      localStorage.setItem('password', '*'.repeat(password.length))
      Cookies.set('jwt_token', data.jwt_token, {expires: 30})
      navigate('/', {replace: true})
    } catch (err) {
      setError(err instanceof TypeError ? 'Could not reach the sign-in service. Please try again.' : err.message)
    } finally { setBusy(false) }
  }
  return <main className="login">
    <img className="login-logo" src="/movies.svg" alt="login website logo" />
    <form className="login-card" onSubmit={submit}>
      <h1>Login</h1>
      <label htmlFor="username">Username</label>
      <input id="username" autoComplete="username" value={username} onChange={e => setUsername(e.target.value)} placeholder="Enter your username" required />
      <label htmlFor="password">Password</label>
      <div className="password"><input id="password" autoComplete="current-password" type={visible ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter your password" required />
      <button type="button" aria-label={visible ? 'Hide characters' : 'Show characters'} onClick={() => setVisible(!visible)}>{visible ? <HiOutlineEyeOff /> : <HiOutlineEye />}</button></div>
      {error && <p role="alert">{error}</p>}
      <button className="primary" disabled={busy}>{busy ? 'Signing in…' : 'Login'}</button>
    </form>
  </main>
}
