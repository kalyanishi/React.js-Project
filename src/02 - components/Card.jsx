import React from 'react'

const Card = () => {
  return (
    <div className='parent'>
        <div className='Card'>
           
            <div className="img1">
            <img src="https://images.unsplash.com/photo-1765871319903-810a5d315f12?q=80&w=791&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
            </div>
             <div className="textName">
            <h2>Kalyani shindalkar</h2>
            <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ipsam, omnis.</p>
             <button>View profile</button>
          </div>
        </div>
    </div>
  )
}

export default Card