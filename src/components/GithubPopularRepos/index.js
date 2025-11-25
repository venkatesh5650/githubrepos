import {Component} from 'react'

import Loader from 'react-loader-spinner'
import LanguageFilterItem from '../LanguageFilterItem'
import RepositoryItem from '../RepositoryItem'

import './index.css'

const languageFiltersData = [
  {id: 'ALL', language: 'All'},
  {id: 'JAVASCRIPT', language: 'Javascript'},
  {id: 'RUBY', language: 'Ruby'},
  {id: 'JAVA', language: 'Java'},
  {id: 'CSS', language: 'CSS'},
]

const apiStatusConstants = {
  success: 'SUCCESS',
  failure: 'FAILURE',
  loading: 'INPROGRESS',
}

class GithubPopularRepos extends Component {
  state = {
    activeTabId: languageFiltersData[0].id,
    languagesList: [],
    activeStatus: apiStatusConstants.loading,
  }

  componentDidMount() {
    this.getLanguages()
  }

  onClickTabBtn = tabId => {
    this.setState(
      {activeTabId: tabId, activeStatus: apiStatusConstants.loading},
      this.getLanguages,
    )
  }

  getActiveTabLanguages = data => {
    const dataList = data
    const updataedDataList = dataList.popular_repos.map(eachData => ({
      name: eachData.name,
      id: eachData.id,
      issuesCount: eachData.issues_count,
      forksCount: eachData.forks_count,
      starsCount: eachData.stars_count,
      avatarUrl: eachData.avatar_url,
    }))
    this.setState({languagesList: updataedDataList})
  }

  getLanguages = async () => {
    const {activeTabId} = this.state
    const url = `https://apis.ccbp.in/popular-repos?language=${activeTabId}`
    const response = await fetch(url)
    const data = await response.json()
    console.log(data)
    if (response.ok === true) {
      this.getActiveTabLanguages(data)
      this.setState({activeStatus: apiStatusConstants.success})
    } else {
      this.setState({activeStatus: apiStatusConstants.failure})
    }
  }

  getAllCards = () => {
    const {languagesList} = this.state
    return (
      <div className="allCardsContainer">
        {languagesList.map(eachRepo => (
          <RepositoryItem eachRepoItem={eachRepo} key={eachRepo.id} />
        ))}
      </div>
    )
  }

  getFailureCard = () => (
    <div>
      <img
        src="https://assets.ccbp.in/frontend/react-js/api-failure-view.png"
        alt="failure view"
        className="failureImg"
      />
      <p className="failureText">Something Went Wrong</p>
    </div>
  )

  getLoadingCard = () => (
    <div data-testid="loader" className="loaderContainer">
      <Loader type="ThreeDots" color="#0284c7" height={80} width={80} />
    </div>
  )

  renderResult = () => {
    const {activeStatus} = this.state
    switch (activeStatus) {
      case apiStatusConstants.success:
        return this.getAllCards()
      case apiStatusConstants.failure:
        return this.getFailureCard()
      case apiStatusConstants.loading:
        return this.getLoadingCard()
      default:
        return null
    }
  }

  render() {
    const {activeTabId} = this.state
    return (
      <div className="bgContainer">
        <h1 className="mainHeading">Popular</h1>
        <ul className="tabsContainer">
          {languageFiltersData.map(eachTab => (
            <LanguageFilterItem
              tabDetails={eachTab}
              key={eachTab.id}
              onClickTabBtn={this.onClickTabBtn}
              isActive={eachTab.id === activeTabId}
            />
          ))}
        </ul>
        {this.renderResult()}
      </div>
    )
  }
}

export default GithubPopularRepos
