import React, { useEffect } from 'react'

const Home = () => {
    useEffect(()=>{
        console.log("hello")
    },[]);
  return (
    <div className='home'>
      <center>
        <h1>Welcome to student feedback portal</h1>
        <p>Share your feedback with us.</p>
        </center>
        
    </div>
  )
}

export default Home