import React from 'react'
import './index.css'

function index(props) {

    const {tabItemsList,changeActiveId,isActivated} = props
    const {tabId,displayText} = tabItemsList

  return (
    <div>
        <li>
            <button type="button" className={isActivated ? 'btn-active' : ""} onClick={() => {changeActiveId(tabId)}}>{displayText}</button>
        </li>
      
    </div>
  )
}

export default index
