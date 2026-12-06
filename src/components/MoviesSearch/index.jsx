import {useLocation, useNavigate} from 'react-router'
import {HiOutlineSearch} from 'react-icons/hi'

export default function MoviesSearch({searchInput = '', changeSearchInput, getMoviesWithInitialValue}) {
  const searching = useLocation().pathname === '/search'
  const navigate = useNavigate()
  function submit(event) {
    event.preventDefault()
    if (searching) getMoviesWithInitialValue()
    else navigate('/search')
  }
  return <form className={'search-box ' + (searching ? 'expanded' : '')} onSubmit={submit}>
    {searching && <input type="search" autoFocus aria-label="Search movies" placeholder="Search movies" value={searchInput} onChange={e => changeSearchInput(e.target.value)} />}
    <button type="button" onClick={submit} aria-label="Search" data-testid="searchButton"><HiOutlineSearch /></button>
  </form>
}
