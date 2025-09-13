import React, { createContext, useContext, useState } from 'react'

const AppContext = createContext()

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}

export const AppProvider = ({ children, user: initialUser }) => {
  const [user, setUser] = useState(initialUser)
  const [cart, setCart] = useState([])
  const [groupOrders, setGroupOrders] = useState([])
  const [favorites, setFavorites] = useState([])

  const addToCart = (item) => {
    setCart(prev => [...prev, { ...item, id: Date.now() }])
  }

  const removeFromCart = (itemId) => {
    setCart(prev => prev.filter(item => item.id !== itemId))
  }

  const clearCart = () => {
    setCart([])
  }

  const createGroupOrder = (restaurantId, deadline) => {
    const groupOrder = {
      groupOrderId: Date.now().toString(),
      initiatorUserId: user.userId,
      restaurantId,
      orderDeadline: deadline,
      status: 'active',
      individualSelections: []
    }
    setGroupOrders(prev => [...prev, groupOrder])
    return groupOrder
  }

  const addToFavorites = (item) => {
    setFavorites(prev => [...prev, item])
  }

  const removeFromFavorites = (itemId) => {
    setFavorites(prev => prev.filter(item => item.itemId !== itemId))
  }

  const value = {
    user,
    setUser,
    cart,
    addToCart,
    removeFromCart,
    clearCart,
    groupOrders,
    createGroupOrder,
    favorites,
    addToFavorites,
    removeFromFavorites
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}