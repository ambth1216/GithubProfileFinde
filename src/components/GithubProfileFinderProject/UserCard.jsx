function UserCard({user}){

    let accCreateDate = new Date(user.created_at)
    return(
        <div className="user">
            <div id="imageContainer" className="userProfileData">
            <img src={user.avatar_url} alt="User Image" id="avatar" loading="lazy"/>
            </div>
            <div id="name" className="userProfileData">
                <p className="dest">Name: </p>
                <p>{user.name === null ? 'Null':user.name}</p>
            </div>
            <div id="profileVisit" className="userProfileData">
                <p className="dest">Visit user profile: </p>
                <a href={user.html_url}>{user.login}</a>
            </div>
            <div id="repos" className="userProfileData">
                <p className="dest">Nunber of public repos: </p>
                <p>{user.public_repos}</p>
            </div>
            <div id="gits" className="userProfileData">
                <p className="dest">Nunber of public repos: </p>
                <p>{user.public_gists}</p>
            </div>
            <div id="followers" className="userProfileData">
                <p className="dest">Followers: </p>
                <p>{user.followers}</p>
            </div >
            <div id="following" className="userProfileData">
                <p className="dest">Followings: </p>
                <p>{user.following}</p>
            </div>
            <div id="gitJoinDate" className="userProfileData">
                <p className="dest">User joined on: </p>
                <p>{`${accCreateDate.getDate()} ${accCreateDate.toLocaleString("en-us", {month: "short"})} ${accCreateDate.getFullYear()}`}</p>
            </div>
        </div>
    )
}

export default UserCard