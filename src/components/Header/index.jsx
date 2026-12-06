import {Link, NavLink} from 'react-router'
import MoviesSearch from '../MoviesSearch'
export default function Header(props) {
  return <header><nav aria-label="Main navigation">
    <Link to="/"><img className="brand" alt="website logo" src="/movies.svg" /></Link>
    <ul className="nav-links"><li><NavLink to="/" end>Home</NavLink></li><li><NavLink to="/popular">Popular</NavLink></li></ul>
    <MoviesSearch {...props} />
    <Link to="/account" aria-label="Account"><img className="profile" alt="profile" src="/profile.svg" /></Link>
  </nav></header>
}
