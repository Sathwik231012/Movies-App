import {Link} from 'react-router'
export default function MovieItem({movieDetails: movie}) {
  return <li><Link className="movie-card" to={'/movies/' + movie.id}>
    {movie.poster_path && <img loading="lazy" alt={movie.title} src={movie.poster_path} />}
    <span>{movie.title}</span></Link></li>
}
