import React from 'react'
import ScrollComponents from '../components/ScrollComponents'
import ScrollCards from '../components/ScrollCards'
import BodyCard from '../components/BodyCard'

function Home(){
    return(
 <div className='home'>
    <ScrollComponents/>
    <hr/>
    <ScrollCards/>
    <hr/>
    <BodyCard/>
 </div>
    )
}
export default Home