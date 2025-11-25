import './index.css'

const LanguageFilterItem = props => {
  const {tabDetails, onClickTabBtn, isActive} = props
  const {id, language} = tabDetails

  const onClickTab = () => {
    onClickTabBtn(id)
  }

  const addStyle = isActive === true ? 'newStyle' : 'tab'

  return (
    <li className="listItem">
      <button type="button" className={addStyle} onClick={onClickTab}>
        {language}
      </button>
    </li>
  )
}

export default LanguageFilterItem
