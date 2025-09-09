// import React from 'react'
import {  NavLink, Outlet } from 'react-router-dom'

export default function Default() {
      const customerStyle=({isActive}:{isActive:boolean})=>{
    return {
      fontWeight:isActive? "bold":"",
      color:isActive ?"black":"",
      backgroudColor:isActive?"red":""
    }
  }
  return (
    <div>
        <nav style={{display:'flex' ,gap:10}}>
        <NavLink style={customerStyle}  end to="/">Home</NavLink>
        <NavLink style={customerStyle} to="/product">Product</NavLink>
        <NavLink style={customerStyle} to="/detail">Detail</NavLink>
      </nav>
        <nav style={{display :'flex'}}>
            <Outlet/>
        </nav>
    </div>
  )
}
