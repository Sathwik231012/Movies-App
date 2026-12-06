import {useMemo} from 'react'
import {useNavigate} from 'react-router'
import Header from '../Header'
import Footer from '../Footer'
import ReactSlick from '../ReactSlick'
import useMovies from '../useMovies'
import endpoints from '../endpoints'
import RequestState from '../RequestState'

function Shelf({title, request}) {
  const status = {success: 'SUCCESS', loading: 'IN_PROGRESS', failure: 'FAILURE'}
  const movies = request.data?.results.map(movie => ({...movie, posterPath: movie.poster_path})) || []
  return <section className="shelf"><h2>{title}</h2>
    <ReactSlick moviesList={movies} apiStatus={status[request.status]} retryFn={request.retry} /></section>
}
export default function Home() {
  const navigate = useNavigate()
  const originals = useMovies(endpoints.originals)
  const trending = useMovies(endpoints.trending)
  const movie = useMemo(() => {
    const choices = originals.data?.results || []
    return choices[Math.floor(Math.random() * choices.length)]
  }, [originals.data])
  return <><Header/><main>
    {movie ? <section className="hero" style={{backgroundImage: 'url("' + movie.backdrop_path + '")'}}>
      <div className="hero-copy"><p className="eyebrow">Featured original</p><h1>{movie.title}</h1>
      <p>{movie.overview}</p><button onClick={() => navigate('/movies/' + movie.id)}>Play</button></div>
    </section> : <RequestState request={originals}/>}
    <div className="wrap"><Shelf title="Trending Now" request={trending}/><Shelf title="Originals" request={originals}/></div>
  </main><Footer/></>
}
