const base = 'https://apis.ccbp.in/movies-app'
export default {
  login: 'https://apis.ccbp.in/login',
  trending: base + '/trending-movies',
  originals: base + '/originals',
  popular: base + '/popular-movies',
  details: id => base + '/movies/' + encodeURIComponent(id),
  search: query => base + '/movies-search?search=' + encodeURIComponent(query),
}
