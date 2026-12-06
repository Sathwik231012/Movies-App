import {useState} from 'react'
import Header from '../Header'
import Footer from '../Footer'
import MovieItem from '../MovieItem'
import RequestState from '../RequestState'
import endpoints from '../endpoints'
import useMovies from '../useMovies'

export default function Search() {
  const [input, setInput] = useState('')
  const [query, setQuery] = useState('')
  const request = useMovies(query ? endpoints.search(query) : null)
  function submit() {
    if (query === input.trim()) request.retry()
    else setQuery(input.trim())
  }
  return <><Header searchInput={input} changeSearchInput={setInput} getMoviesWithInitialValue={submit}/>
    <main className="wrap page"><h1>Search movies</h1>
    {request.status === 'idle' && <p>Enter a movie title to search the catalog.</p>}
    <RequestState request={request}/>
    {request.data?.results.length === 0 && <div className="state"><img alt="no movies" src="https://res.cloudinary.com/do4qwwms8/image/upload/v1635502157/no-movies-view_kg7qpp.png"/>
    <p>Your search for {query} did not find any matches.</p></div>}
    <ul className="grid">{request.data?.results.map(movie => <MovieItem key={movie.id} movieDetails={movie}/>)}</ul></main><Footer/></>
}
