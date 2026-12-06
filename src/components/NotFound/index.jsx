import {Link} from 'react-router'

export default function NotFound() {
  return <main className="missing"><img alt="not found" src="/login-backdrop.png"/><div><h1>Lost Your Way?</h1>
    <p>We are sorry, the page you requested could not be found Please go back to the homepage.</p>
    <Link to="/"><button type="button" tabIndex={-1}>Go to Home</button></Link></div></main>
}
