import React from 'react'
import { Link } from 'react-router-dom'

function Home() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-4 py-16">
      <p className='text-sm font-medium text-blue-700'>My shop</p>
      <h1 className="mt-3 max-w-3xl text-4xl font-bold "> This is my shop e-commerce</h1>

      <Link to="/products" className="mt-8 inline-flex w-fit px-5 py-2
       rounded-lg bg-slate-900 text-white hover:text-slate-800">
        Shop Now
      </Link>
    </main>
  )
}

export default Home