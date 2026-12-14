import React from 'react'
import { Link, NavLink } from 'react-router-dom'

function Navbar() {
    const links = [
        {label: 'Home', to: '/'},
        {label: 'Products', to: '/products'},
        {label: 'Cart', to: '/cart'},
        { label: 'Login', to: '/login' },
        { label: 'Register', to: '/register' }
    ]
    return (
      
      <header className="border-b border-slate-200 bg-white">
          <nav className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between" >
                < Link to="/" className="text-xl font-bold text-slate-900 hover:text-slate-700">
                    My Shop
                </Link>
                <ul className="flex flex-col gap-4 sm:flex-row sm:items-center">
                    {
                        links.map((link) => (
                            <li key={link.to}>
                                <NavLink to={link.to} end>{link.label}</NavLink> 
                            </li>
                        ))
                    }
                </ul>
          </nav>

      </header> 
  )
}

export default Navbar