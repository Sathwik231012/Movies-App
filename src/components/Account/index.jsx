import {useNavigate} from 'react-router'
import Cookies from 'js-cookie'
import Header from '../Header'
import Footer from '../Footer'

export default function Account() {
  const navigate = useNavigate()
  function logout() {
    Cookies.remove('jwt_token')
    localStorage.removeItem('username')
    localStorage.removeItem('password')
    navigate('/login', {replace: true})
  }
  return <><Header/><main className="wrap page account"><h1>Account</h1>
    <section><p className="account-label">Member ship</p><div><p>{localStorage.getItem('username')}</p><p>Password : {'*'.repeat((localStorage.getItem('password') || '').length)}</p></div></section>
    <section><p className="account-label">Plan details</p><div><p>Premium</p><p className="rating">Ultra HD</p></div></section>
    <button className="primary" onClick={logout}>Logout</button></main><Footer/></>
}
