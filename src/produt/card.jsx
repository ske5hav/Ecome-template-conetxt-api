
import React, { useContext } from 'react'
import { Conexapi } from '../dadi/Conexapi.jsx'
import './card.css'

const Cart = () => {

  // Context API se cart data lena
  const { cart, setCart } = useContext(Conexapi)

  // Delete product
  const deleteProduct = (id) => {
    const updatedCart = cart.filter((item, index) => index !== id)
    setCart(updatedCart)
  }

  // Total price calculate
  const totalPrice = cart.reduce((total, item) => {
    return total + item.price
  }, 0)

  return (
    <div className="cart">

      <h1 className="cart-title">My Shopping Cart</h1>

      <div className="cart-header">
        <h2>Cart Items: {cart.length}</h2>
        <h2>Total: ${totalPrice.toFixed(2)}</h2>
      </div>

      <div className="cart-products">

        {cart.length === 0 ? (

          <h2 className="empty">Your Cart Is Empty!</h2>

        ) : (

          cart.map((item, index) => (

            <div className="cart-card" key={index}>

              <img src={item.image} alt={item.title} />

              <div className="cart-info">

                <h2>{item.title}</h2>

                <p>{item.description}</p>

                <h3>${item.price}</h3>

                <button onClick={() => deleteProduct(index)}>
                  Delete
                </button>

              </div>

            </div>

          ))

        )}

      </div>

    </div>
  )
}

export default Cart
