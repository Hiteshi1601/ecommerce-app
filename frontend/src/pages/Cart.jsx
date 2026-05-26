import { useEffect, useState } from 'react'

function Cart() {
  const [cartItems, setCartItems] = useState([])

  // Load cart from localStorage
  useEffect(() => {
    const savedCart =
      JSON.parse(localStorage.getItem('cart')) || []

    setCartItems(savedCart)
  }, [])

  // Save cart
  const updateCart = (updatedCart) => {
    setCartItems(updatedCart)
    localStorage.setItem('cart', JSON.stringify(updatedCart))
  }

  // Increase Quantity
  const increaseQuantity = (id) => {
    const updatedCart = cartItems.map(item =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    )

    updateCart(updatedCart)
  }

  // Decrease Quantity
  const decreaseQuantity = (id) => {
    const updatedCart = cartItems
      .map(item =>
        item.id === id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter(item => item.quantity > 0)

    updateCart(updatedCart)
  }

  // Remove Item
  const removeItem = (id) => {
    const updatedCart = cartItems.filter(
      item => item.id !== id
    )

    updateCart(updatedCart)
  }

  // Total Price
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  // Checkout
  const handleCheckout = () => {
    alert('Order Placed Successfully')
  }

  return (
    <div className='cart-container'>
      <h1>Your Cart</h1>

      {cartItems.length === 0 ? (
        <h2>Cart is Empty</h2>
      ) : (
        <>
          {cartItems.map(item => (
            <div className='cart-item' key={item.id}>
              <img src={item.image} alt={item.name} />

              <div className='cart-details'>
                <h3>{item.name}</h3>

                <p>₹{item.price}</p>

                <div className='quantity-controls'>
                  <button
                    onClick={() =>
                      decreaseQuantity(item.id)
                    }
                  >
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() =>
                      increaseQuantity(item.id)
                    }
                  >
                    +
                  </button>
                </div>

                <button
                  className='remove-btn'
                  onClick={() => removeItem(item.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <h2>Total: ₹{totalPrice}</h2>

          <button
            className='checkout-btn'
            onClick={handleCheckout}
          >
            Proceed to Checkout
          </button>
        </>
      )}
    </div>
  )
}

export default Cart