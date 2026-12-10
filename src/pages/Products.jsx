import React from 'react'

function Products() {
  const products = [
    {
      id: 1,
      tittle: 'iphone X',
      price: 200,
    }
  ]
  return (
    <main className="mx-auto  w-full max-w-6xl flex-1 px-4 py-8">
      <h1>Products</h1>
    
      {
        products.map((product) => (
          <div key={product.id}>
            <h2>{product.tittle}</h2>
            <p>{product.description}</p>
          </div>
        ))
      }
    </main>
  )
}

export default Products