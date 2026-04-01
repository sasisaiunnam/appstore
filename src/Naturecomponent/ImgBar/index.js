import React, {useState} from 'react'
import TabItems from '../Tabitems';

const ImgFile = [
    {id:0,imgUrl:'https://media.istockphoto.com/id/473954724/photo/a-footpath-through-a-forest-with-sunshine.webp?b=1&s=612x612&w=0&k=20&c=io8zWhWp4SpCP586rRCwysH_-Ca56r3_s7QuvtmMyDU='},
    {id:1,imgUrl:'https://cdn.stocksnap.io/img-thumbs/280h/CHJ9QS9YWP.jpg'},
    {id:2,imgUrl:'https://cdn.stocksnap.io/img-thumbs/280h/hiking-trail_M7FXFSIDOG.jpg'},
    {id:3,imgUrl:'https://media.istockphoto.com/id/912607058/photo/arabian-desert-in-egypt.webp?b=1&s=612x612&w=0&k=20&c=HTEgCxMzVPhrq2zoNRgRdBpczqUR_tMxCY6mWBE10_o='},
    {id:4,imgUrl:'https://media.istockphoto.com/id/951128716/photo/crossroad-two-ways-choose-the-way.webp?b=1&s=612x612&w=0&k=20&c=oBfcuzaTao2hCOPilEzQTknenDVmUf_I_PF5cjPvDWk='}
];

function ImgBar() {
    const [ActiveId,SetActiveId] = useState(ImgFile[0].id);

    const changeActiveId = (id) => {SetActiveId(id)}

    const activeImageData = ImgFile.find(img => img.id === ActiveId)



  return (
    <>
        <div style={{display:"flex", justifyContent:"center",flexDirection:"column",alignItems:"center", backgroundColor:"white",
            width:"500px",padding:"20px",borderRadius:"20px"
        }}>
            <div > <img src={activeImageData.imgUrl} alt='Thumbnail' 
            style={{ width: '450px', maxWidth: '600px', borderRadius: '8px',height:'200px' }} /> </div>
            <h3>Nature Photography</h3>
            <p>Natural Photography by Rahul</p>
            <ul style={{ display: 'flex', listStyle: 'none', padding: 0 }}>
            {ImgFile.map(img => (
                <TabItems 
                key = {img.id}
                ImgFile={img}
            changeActiveId={changeActiveId}
            isActive={ActiveId === img.id}
            />))}
            </ul>
        </div>
      
    </>
  )
}

export default ImgBar
