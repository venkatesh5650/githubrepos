import './index.css'

const RepositoryItem = props => {
  const {eachRepoItem} = props
  const {name, issuesCount, forksCount, starsCount, avatarUrl} = eachRepoItem
  return (
    <div className="repoContainer">
      <img src={avatarUrl} alt={name} className="avatarImg" />
      <h1 className="repoName">{name}</h1>
      <div className="contentContainer">
        <img
          src="https://assets.ccbp.in/frontend/react-js/stars-count-img.png"
          alt="stars"
          className="icon"
        />
        <p className="counts">{starsCount} stars</p>
      </div>
      <div className="contentContainer">
        <img
          src="https://assets.ccbp.in/frontend/react-js/forks-count-img.png"
          alt="forks"
          className="icon"
        />
        <p className="counts">{forksCount} forks</p>
      </div>
      <div className="contentContainer">
        <img
          src="https://assets.ccbp.in/frontend/react-js/issues-count-img.png"
          alt="open issues"
          className="icon"
        />
        <p className="counts">{issuesCount} issues</p>
      </div>
    </div>
  )
}

export default RepositoryItem
