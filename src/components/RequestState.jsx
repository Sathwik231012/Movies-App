import BeatLoader from 'react-spinners/BeatLoader'
import ClipLoader from 'react-spinners/ClipLoader'

export default function RequestState({request, clip = false}) {
  if (request.status === 'loading') return <div className="state" role="status" aria-label="Loading movies" data-testid="loader">
    {clip ? <ClipLoader color="#D81F26" size={50} /> : <BeatLoader color="#D81F26" size={15} />}
  </div>
  if (request.status === 'failure') return <div className="state">
    <img alt="failure view" src="https://assets.ccbp.in/frontend/react-js/failure-img.png" />
    <p>Something went wrong. Please try again</p><button onClick={request.retry}>Try Again</button>
  </div>
  return null
}
