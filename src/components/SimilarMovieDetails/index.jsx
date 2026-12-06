import SimilarMovies from '../SimilarMovies'
export default function SimilarMovieDetails({movies}) {
  return <section className="wrap"><h2>More like this</h2><ul className="grid">
    {movies.map(movie => <SimilarMovies key={movie.id} movieDetails={movie}/>)}
  </ul></section>
}
