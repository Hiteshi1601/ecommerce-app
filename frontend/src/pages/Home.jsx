import ProductCard from '../components/ProductCard'

function Home() {
  const products = [
    {
      id: 1,
      name: 'Wireless Headphones',
      price: 1899,
      image:
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e'
    },
    {
      id: 2,
      name: 'Smart Watch',
      price: 2999,
      image:
        'https://images.unsplash.com/photo-1523275335684-37898b6baf30'
    },
    {
      id: 3,
      name: 'Gaming Mouse',
      price: 1499,
      image:
        'https://images.unsplash.com/photo-1527814050087-3793815479db'
    }
  ]

  const addToCart = (product) => {
    const existingCart =
      JSON.parse(localStorage.getItem('cart')) || []

    const existingItem = existingCart.find(
      item => item.id === product.id
    )

    let updatedCart

    if (existingItem) {
      updatedCart = existingCart.map(item =>
        item.id === product.id
          ? {
              ...item,
              quantity: item.quantity + 1
            }
          : item
      )
    } else {
      updatedCart = [
        ...existingCart,
        { ...product, quantity: 1 }
      ]
    }

    localStorage.setItem(
      'cart',
      JSON.stringify(updatedCart)
    )

    alert(`${product.name} added to cart`)
  }

  return (
    <div className='container'>
      {products.map(product => (
        <ProductCard
          key={product.id}
          product={product}
          addToCart={addToCart}
        />
      ))}
    </div>
  )
}

export default Home