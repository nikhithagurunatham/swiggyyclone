import React from 'react'
function Imagecard(){
    return(
        <div>
            <div className="gray-box"></div>
        </div>
    )
}
function Bodyshimmer(){
    return(
       <div> 
            <div className="body-card-flex">
                <Imagecard/>
                <Imagecard/>
                <Imagecard/>
                <Imagecard/>
                <Imagecard/>
                <Imagecard/>
                
                
            </div>
        </div>
    )
}
export default Bodyshimmer