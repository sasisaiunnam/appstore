import React,{useState} from 'react'

import Header from './Components/Header'
import TabItems from './Components/TabItems'
import ProjectItems from './Components/ProjectItems'
import './App.css'

import ImgBar from './Naturecomponent/ImgBar'
import Country from './Components/Country/Country'

const tabItems =[
    {tabId : 0 , displayText :'Social'},
    {tabId : 1 , displayText :'Games'},
    {tabId : 2 , displayText :'News'},
    {tabId : 3 , displayText : 'Food'}
  ]

  const projectLists = [
    {projectId : 0,
     category : 'Social',
     appDetails :{
      appId : 0 ,
      imgUrl : 'data:image/png;base64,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',
      title : 'Facebook',

     } 
    },
    {projectId : 0,
     category : 'Social',
     appDetails :{
      appId : 1 ,
      imgUrl : 'data:image/png;base64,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',
      title : 'Messenger',

     } 
    },
    {projectId : 0,
     category : 'Social',
     appDetails :{
      appId : 2 ,
      imgUrl : 'data:image/png;base64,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',
      title : 'WhatsApp',

     } 
    },
    {projectId : 0,
     category : 'Social',
     appDetails :{
      appId : 3 ,
      imgUrl : 'https://freepngimg.com/download/instagram/118546-logo-instagram-free-hd-image.png',
       title : 'Instagram',

     } 
    },
    {projectId : 0,
     category : 'Social',
     appDetails :{
      appId : 5 ,
      imgUrl : 'data:image/png;base64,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',
      title : 'Snapchat',

     } 
    },
    {projectId : 1,
     category : 'Games',
     appDetails :{
      appId : 0 ,
      imgUrl : '',
      title : 'Subway Surfers',

     } 
    },
    {projectId : 1,
     category : 'Games',
     appDetails :{
      appId : 1 ,
      imgUrl : '',
      title : 'Crossy Road'

     } 
    },
    {projectId : 1,
     category : 'Games',
     appDetails :{
      appId : 2 ,
      imgUrl : '',
      title : 'Super Chef'

     } 
    },
    {projectId : 1,
     category : 'Games',
     appDetails :{
      appId : 3 ,
      imgUrl : '',
      title : 'Angry Birds'

     } 
    },
    {projectId : 1,
     category : 'Games',
     appDetails :{
      appId : 4 ,
      imgUrl : '',
      title : 'Hill Climb 2'

     } 
    },
    {projectId : 2,
     category : 'News',
     appDetails :{
      appId : 0 ,
      imgUrl : '',
      title : 'Inshorts'

     } 
    },
    {projectId : 2,
     category : 'News',
     appDetails :{
      appId : 1 ,
      imgUrl : '',
      title : 'Way2News'

     } 
    },
    {projectId : 2,
     category : 'News',
     appDetails :{
      appId : 2 ,
      imgUrl : '',
      title : 'Google News'

     } 
    },
    {projectId : 2,
     category : 'News',
     appDetails :{
      appId : 3 ,
      imgUrl : '',
      title : 'Flipboard'

     } 
    },
    {projectId : 2,
     category : 'News',
     appDetails :{
      appId : 4 ,
      imgUrl : '',
      title : 'SmartNews'

     } 
    },
    {projectId : 3,
     category : 'Food',
     appDetails :{
      appId : 0 ,
      imgUrl : '',
      title : 'Zomato'

     } 
    },
     {projectId : 3,
     category : 'Food',
     appDetails :{
      appId : 1 ,
      imgUrl : '',
      title : 'Swiggy'

     } 
    },
     {projectId : 3,
     category : 'Food',
     appDetails :{
      appId : 2 ,
      imgUrl : '',
      title : 'All in One'

     } 
    },
     {projectId : 3,
     category : 'Food',
     appDetails :{
      appId : 3 ,
      imgUrl : '',
      title : 'Instacart'

     } 
    },
     {projectId : 3,
     category : 'Food',
     appDetails :{
      appId : 4 ,
      imgUrl : '',
      title : 'Saucey'

     } 
    },   
    
    
  ]

function App() {
  
    const [activeId,setActiveId] = useState(tabItems[0].tabId);
    const [searchInput, setSearchInput] = useState('')

    const onChangeSearch =(value) => setSearchInput(value)


    const changeActiveId = (tabId) => {
      setActiveId(tabId)
    }

  const filterDetails = projectLists.filter(project => {
    
    const matchTab = project.projectId === activeId;
    const matchSearch = project.appDetails.title.toLowerCase().includes(searchInput.toLowerCase())
    return matchTab && matchSearch;
})


  
  return (
    <>
    <div>
      <Header searchInput = {searchInput}
      onChangeSearch={onChangeSearch}/>

    </div>
   
    <ul>
     { tabItems.map(tab =>(
      <TabItems
      key = {tab.tabId }
      tabItemsList ={tab}
      changeActiveId={changeActiveId}
      isActivated ={activeId === tab.tabId}
      />)
     )}
    </ul>
    <ul>
      {filterDetails.map( list => (
        <ProjectItems
        key ={list.appDetails.appId}
        projectDetails={list}/>
       )

      )}
    </ul>

     <div className="center-container">
    <ImgBar />
    </div>

    <Country/>


    </>
    
    
  )
}


  
 

export default App
