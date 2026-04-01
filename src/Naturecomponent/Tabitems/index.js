import React from 'react'

function TabItems(props) {
    const{ImgFile,changeActiveId,isActive} = props;
    const {id,imgUrl} = ImgFile
  return (
    <div>
        <li>
      <div>
        <button onClick={()=>changeActiveId(id)} style={{ border: isActive ? '2px solid blue' : 'none' }}>
          <img src={imgUrl} alt='thumbnail' style={{ width: '50px',height: "50px",objectFit: 'cover' }}/>
        </button>
      </div>
      </li>
    </div>
  )
}

export default TabItems
