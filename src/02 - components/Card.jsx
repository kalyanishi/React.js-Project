import React from 'react'

const Card = (props) => {
  return (
    <div className='parent'>
        <div className='Card'>
           
            <div className="img1">

            <img src= {props.img} alt="" />
            </div>
             <div className="textName">
            <h2>{props.user},{props.age}</h2>
            <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ipsam, omnis.</p>
             <button>View profile</button>
          </div>
        </div>
    </div>
  )
}

export default Card