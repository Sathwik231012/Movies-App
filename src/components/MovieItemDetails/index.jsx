import {useParams} from 'react-router'
import Header from '../Header'
import Footer from '../Footer'
import MovieDetails from '../MovieDetails'
import SimilarMovieDetails from '../SimilarMovieDetails'
import useMovies from '../useMovies'
import endpoints from '../endpoints'
import RequestState from '../RequestState'

export default function MovieItemDetails() {
  const {id} = useParams()
  const request = useMovies(endpoints.details(id))
  const movie = request.data?.movie_details
  return <><Header/><main><RequestState request={request} clip/>
    {movie && <><MovieDetails movie={movie}/><SimilarMovieDetails movies={movie.similar_movies || []}/></>}
  </main><Footer/></>
}
