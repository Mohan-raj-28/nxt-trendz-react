import { TailSpin } from 'react-loader-spinner'

function LoaderView() {
  return (
    <div className="loader-container">
      <TailSpin
        height="50"
        width="50"
        color="#4fa94d"
        ariaLabel="loading"
      />
    </div>
  )
}

export default LoaderView
