import React from 'react'
function Imagecard(){
    return(
        <div>
            <div className="gray-box"></div>
        </div>
    )
}
function Imageshimmer(){
      return(
        <>
        <div className='scroll'>
           <Imagecard/>
           <Imagecard/>
           <Imagecard/>
           <Imagecard/>
           <Imagecard/>
           <Imagecard/>
           <Imagecard/>
           <Imagecard/>
       
        </div>
        </>
        
    )
}
export default Imageshimmer