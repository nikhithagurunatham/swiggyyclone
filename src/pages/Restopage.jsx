import React, { useState } from "react"
import { useParams } from "react-router-dom"
import {useEffect} from 'react'
import {useDispatch} from 'react-redux'
import {addItems} from "../redux/CartSlice"

function Restoitem(props){
    const dispatch = useDispatch()
    const[count,setcount]= useState(0)
    function handleadditem(){

        
        dispatch(addItems(props.data.card.info))
        setcount(count+1)
        
    }
    function handleremoveitem(){
        setcount(count-1)
    }
    console.log(props.data)
    return(
        <div className='resto-item'>
            <div className='data'>
               <h3>{props.data.card.info.name}</h3>
               <p>{props.data.card.info.defaultPrice/100}</p>
               <p>{props.data.card.info.ratings.aggregatedRating.rating}({props.data.card.info.ratings.aggregatedRating.ratingCountV2})</p>
               <p>{props.data.card.info.description}</p>
            </div>
            <div className='image-data'>

                <img src={`https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_300,h_300,c_fit/${props.data.card.info.imageId}`} alt=""/>
                <div className="btn-flex">
                    <button onClick={handleremoveitem}>-</button> 
                    <p>{count}</p>
                    <button onClick={handleadditem}>+</button>
                </div>
            </div>
        </div>
    )
}
function Restopage(){
    const [restoItems,setrestoItems]=useState([])
    const {id} = useParams()
    async function restopagefetch(){
        const response = await fetch(`https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=12.97530&lng=77.59100&restaurantId=${id}&catalog_qa=undefined&submitAction=ENTER`)

        const result = await response.json()
         const grouped = result.data.cards.find(c => c.groupedCard);

    const regularCards = grouped.groupedCard.cardGroupMap.REGULAR.cards;

   
    const items = regularCards.find(c => c.card.card.itemCards)?.card.card.itemCards || [];

    setrestoItems(items);
    }
    useEffect(()=>{
     restopagefetch()
    },[id])
    return(
     <div className='resto-page'>
        {
         restoItems.map((x)=>{
            return <Restoitem data={x} />
         })
         
        }
        
     </div>

    )
}
export default Restopage