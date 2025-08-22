import React, { Component } from 'react'
import'./css/Page6.css'
export default class Page6 extends Component {
  render() {
    return (
      <>
      <div id='header'>
        <div className='logo'>
            My Project Logo
        </div>
      </div>
      <div id='section'>
        <div className='card'>
            <img src= 'Images/1vs.jpg' alt='Image1'></img>
            <label>BMW</label>
        </div>
        <div className='card'>
          <img src='Images/2vs.jpg' alt='Image2'></img>
          <label>Audi</label>  
        </div>
        <div className='card'>
          <img src='Images/3vs.jpg' alt='Image2'></img>
          <label>Porsche</label> 
        </div>
        <div className='card'>
          <img src='Images/4vs.jpg' alt='Image2'></img>
          <label>Rolls Royce</label> 
        </div>  
        <div className='card'>
          <img src='Images/5vs.jpg' alt='Image2'></img>
          <label>Mercedes</label> 
        </div>  
        <div className='card'>
          <img src='Images/6vs.jpg' alt='Image2'></img>
          <label>Porsche</label> 
        </div>    
      </div>
      <div id='footer'>Copyright @ 2025.All rights reserved.</div>
      </>
    )
  }
}