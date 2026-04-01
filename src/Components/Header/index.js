
import React from 'react'

function Header(props) {
  const {searchInput,onChangeSearch} = props
  

  return (
    <div style={{ display: "flex",flexDirection:"column",justifyContent: "center",alignItems:"center", padding: "20px" ,textAlign: "center"}}>
      <h1>App Store</h1>
      <input 
        type='text' 
        placeholder="Search projects..."
        value={searchInput} 
        onChange={(e) => onChangeSearch(e.target.value)}
       style={{height:"30px",width:"200px"}}
        
      />
    </div>
  )
}

export default Header