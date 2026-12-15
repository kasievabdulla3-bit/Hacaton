import React from 'react'
import "./header.css"
export default function Header() {
  return (
    <header>
        <div className='logo'>CaucasusTrails</div>
        <div className='nav'>
            <a>Главная</a>
            <a>В тренде</a>
            <a>Все места</a>
            <a>Contact</a>
        </div>
        <div className='ex'>
            <p>Explore</p>
        </div>

    </header>
  )
}