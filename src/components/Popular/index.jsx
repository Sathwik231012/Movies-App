import Header from '../Header'
import Footer from '../Footer'
import MovieItem from '../MovieItem'
import RequestState from '../RequestState'
import endpoints from '../endpoints'
import useMovies from '../useMovies'

export default function Popular() {
  const request = useMovies(endpoints.popular)
  return <><Header/><main className="wrap page"><h1>Popular</h1>
    <RequestState request={request}/><ul className="grid">{request.data?.results.map(movie => <MovieItem key={movie.id} movieDetails={movie}/>)}</ul>
  </main><Footer/></>
}
