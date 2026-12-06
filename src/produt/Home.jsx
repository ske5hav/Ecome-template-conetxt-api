
import React ,{useState  , useContext} from 'react'
import { Conexapi } from '../dadi/Conexapi.jsx'
import './Home.css'

const Home = () => {

  const { produtdata, setProdutData ,setCart ,cart } = useContext(Conexapi)

  

  const api = async () => {
    try {
      const response = await fetch('https://fakestoreapi.com/products')
      const data = await response.json()

      setProdutData(data)

    } catch (error) {
      console.error('Error fetching data:', error)
    }
  }

  React.useEffect(() => {
    api()
  }, [])

  // Add product to cart
  const addToCart = (product) => {
    setCart([...cart, product])
  }

 
  return (
    <div className="home">

      <h1 className="home-title">Our Products</h1>

      <div className="product-grid">

        {produtdata.map((item) => (
          <div className="product-card" key={item.id}>

            <img src={item.image} alt={item.title} />

            <h2>{item.title}</h2>

            <p>{item.description}</p>

            <h3>${item.price}</h3>

            <button onClick={() => addToCart(item)}>
              Add To Cart
            </button>

          </div>
        ))}

      </div>

      

    </div>
  )
}

export default Home
