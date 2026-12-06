import {createContext, useState} from 'react'

export const Conexapi = createContext()

export const ConexapiProvider = ({children}) => {
      const [isLoggedIn, setIsLoggedIn] = useState(false)
      const [showAuth, setShowAuth] = useState(false)
      const [isAuthenticated, setIsAuthenticated] = useState(false)
      const [data, setData]= useState([])

    const [produtdata, setProdutData] = useState([])
    const [cart, setCart] = useState([])

    return (
        <Conexapi.Provider value={{isLoggedIn, setIsLoggedIn, showAuth, setShowAuth, data, setData, produtdata, setProdutData, cart, setCart , isAuthenticated, setIsAuthenticated}}>
            {children}
        </Conexapi.Provider>
    )
}