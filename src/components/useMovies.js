import {useEffect, useState} from 'react'
import Cookies from 'js-cookie'

export default function useMovies(url) {
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState(null)
  useEffect(() => {
    if (!url) return
    let active = true
    const controller = new AbortController()
    async function load() {
      try {
        const response = await fetch(url, {method: 'GET', signal: controller.signal,
          headers: {Authorization: 'Bearer ' + Cookies.get('jwt_token')}})
        if (!response.ok) throw new Error('Request failed')
        const data = await response.json()
        if (active) setResult({url, attempt, status: 'success', data})
      } catch {
        if (active) setResult({url, attempt, status: 'failure'})
      }
    }
    load()
    return () => { active = false; controller.abort() }
  }, [url, attempt])
  const current = result?.url === url && result?.attempt === attempt
  return {...(current ? result : {status: url ? 'loading' : 'idle'}), retry: () => setAttempt(n => n + 1)}
}
