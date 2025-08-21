import React from 'react'
import Foodcard from '../components/Foodcard'
import {useState,useEffect} from 'react'
import Bodyshimmer from './shimmer/Bodyshimmer'
function BodyCard(){
    const [bodycard,setBodyCards]= useState([])
    const [search,setsearch]=useState([])
    async function bodycardsFetch(params) {
        const response = await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.956924&lng=77.701127&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING")
        const data = await response.json()
        setBodyCards(data.data.cards[4].card.card.gridElements.infoWithStyle.restaurants)
    }
    useEffect(()=>{
        bodycardsFetch()
    },[])
    function handlefastdelivery(){
        const fast=bodycard.filter((x)=>{
           return x.info.sla.deliveryTime<30
        })
        setBodyCards(fast)
    }
    function handletopratings(){
        const ratings=bodycard.filter((x)=>{
           return x.info.avgRating>4.4
        })
        setBodyCards(ratings)
    }
    function handlesearch(){
        const send=bodycard.filter((x)=>{
           return x.info.name.toLowerCase().includes(search.toLowerCase())
        })
        setBodyCards(send)
    }
    if(bodycard.length==0){
        return <div>
            <Bodyshimmer/>
        </div>
    }
    else{
        return(
        <div> 
            <h3>Restaurants with online food delivery in Bangalore</h3>
            <div className = "button-flex">
                <div>
                    <button className ="f-btn" onClick={handlefastdelivery}> Fastest Delivery</button>
                    <button className= "f-btn" onClick={handletopratings}>Ratings 4.5+</button>
                </div>
            
            <div>
                <input type="search resto" value={search} onChange={(x)=>{setsearch(x.target.value)}}/>
                <button onClick ={handlesearch}> Search</button>
            </div>
</div>
            <div className="body-card-flex">
                {
                    bodycard.map((x)=>{
                      return <Foodcard data={x}/>
                    })
                }
            </div>
        </div>
    )
    }
}
export default BodyCard
