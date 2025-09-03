import { useState } from 'react'
import GithubUserProfile from './components/GithubProfileFinderProject/GithubUserProfile.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <GithubUserProfile/>
    </>
  )
}

export default App
