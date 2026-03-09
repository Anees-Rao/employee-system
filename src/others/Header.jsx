import React from 'react'

const Header = () => {
  return (
    <div className='flex items-end justify-between'>
        <h1 className= "text-3xl text-white">Hello <br/><span className = " text-3xl font-semibold">Anees </span> 👋</h1>
        <button className='text-white bg-red-500 px-4 py-2 rounded' >Log out</button>
    </div>
  )
}

export default Header

