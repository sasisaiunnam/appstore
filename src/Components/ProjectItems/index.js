import React from 'react'
import './index.css'

function index(props) {
    const {projectDetails} = props
    const {category,appDetails} = projectDetails
    const {imgUrl,title } = appDetails



  return (
    <>
        <li>
            <div className='card-container'>
                <img src={imgUrl} alt={category}/>
                <h5>{title}</h5>
                
            </div>

        </li>
    </>
      

  )
  }


export default index
