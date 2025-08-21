import React from 'react'
import Foodcard from '../components/Foodcard'
import {useState,useEffect} from 'react'
import Imageshimmer from './shimmer/Imageshimmer'
function ScrollCards(){
    const [cards,setCards]= useState([])
    async function cardsFetch(params) {
        const response = await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.956924&lng=77.701127&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING")
        const data = await response.json()
        setCards(data.data.cards[1].card.card.gridElements.infoWithStyle.restaurants)
    }
    useEffect(()=>{
        cardsFetch()
    },[])
    if(cards.length ==0){
        return <div>
            <Imageshimmer/>
        </div>
    }
    else{
    return(
        <div> 
            <h1>Top restaurant chains in Banglore</h1>
            <div className="card-flex">
                {
                    cards.map((x)=>{
                      return <Foodcard data={x}/>
                    })
                }
            </div>
        </div>
    )
    }
    
}
export default ScrollCards
