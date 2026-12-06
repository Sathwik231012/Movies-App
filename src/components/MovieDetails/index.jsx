import {useState} from 'react'
import {format, parseISO, isValid} from 'date-fns'

export default function MovieDetails({movie}) {
  const [showPlayback, setShowPlayback] = useState(false)
  const date = parseISO(movie.release_date || '')
  const runtime = Number(movie.runtime)
  const facts = [
    ['Genres', movie.genres?.map(item => item.name)],
    ['Audio Available', movie.spoken_languages?.map(item => item.english_name || item.name)],
    ['Rating Count', movie.vote_count], ['Rating Average', movie.vote_average],
    ['Budget', movie.budget], ['Release Date', isValid(date) && format(date, 'do MMMM yyyy')],
  ]
  return <><section className="hero" style={{backgroundImage: 'url("' + movie.backdrop_path + '")'}}>
    <div className="hero-copy"><h1>{movie.title}</h1><div className="meta">
      <p>{Math.floor(runtime / 60)}h {runtime % 60}m</p><p className="rating">{movie.adult ? 'A' : 'U/A'}</p>
      <p>{isValid(date) && format(date, 'yyyy')}</p></div><p>{movie.overview}</p><button onClick={() => setShowPlayback(true)}>Play</button>
      {showPlayback && <p role="status">Playback is unavailable for this title.</p>}</div></section>
    <section className="wrap facts">{facts.map(([label, value]) => <div key={label}><h2>{label}</h2>{Array.isArray(value) ? <ul>{value.map(name => <li key={name}><p>{name}</p></li>)}</ul> : <p>{value ?? '—'}</p>}</div>)}</section></>
}
