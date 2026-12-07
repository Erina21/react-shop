import Cart from './pages/Cart'
import Home from './pages/Home'
import Products from './pages/Products'
import Login from './pages/Login'
import NotFound from './pages/NotFound'
import { Routes, Route } from 'react-router-dom'
import './App.css'

function App() {
 
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <h2>NavBar</h2>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/products' element={<Products />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/login' element={<Login />} />
        <Route path='*' element={<NotFound />} />
      </Routes>

  </div>
  )
}

export default App
