import { useEffect, useState } from 'react'
import './style.css'
import UserCard from './UserCard'

function GithubUserProfile(){
    const [userName, setUserName] = useState('tom')
    const [userData, setUserData] = useState(null)
    const [loading, setLoading] = useState(true)

    async function fetchGithubUserData() {
        try {
            setLoading(true)
            const response = await fetch(`https://api.github.com/users/${userName}`)
            const data = await response.json()
            // setUserData(data)
            if(data) {
                setUserData(data)
                setLoading(false)
                setUserName('')
            }

            console.log("Parent: ",data)
        } catch (error) {
            console.log(error)
        }
    }

    function handleSubmit() {
        fetchGithubUserData()
    }

    useEffect(() => {
        fetchGithubUserData()
    }, [])

    if(loading){
        return <h1>Please wait</h1>
    }

    return(
        <div className="container">
            <div className="input-wrapper">
                <input type="text" 
                    name="userName" 
                    id="userName" 
                    placeholder='Search github username...'
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}/>
                <button 
                    id="search"
                    onClick={handleSubmit}>Search</button>
            </div>
            <div className="content">
                {
                    userData !== null ? <UserCard user = {userData}/>:null
                }
            </div>
        </div>
    )
}

export default GithubUserProfile