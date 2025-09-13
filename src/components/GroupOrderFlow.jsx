import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Clock, Users, Plus, Trash2, CreditCard } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'
import { mockRestaurants } from '../data/mockData'

const GroupOrderFlow = () => {
  const { id } = useParams()
  const [groupOrder, setGroupOrder] = useState(null)
  const [mySelections, setMySelections] = useState([])
  const [timeRemaining, setTimeRemaining] = useState('')

  // Mock group order data
  useEffect(() => {
    const mockGroupOrder = {
      groupOrderId: id,
      initiatorUserId: 'user123',
      restaurantId: '1',
      orderDeadline: new Date(Date.now() + 25 * 60000).toISOString(), // 25 minutes from now
      status: 'active',
      individualSelections: [
        {
          userId: 'user123',
          name: 'Alex Chen',
          items: [
            { itemId: '1', name: 'Superfood Buddha Bowl', price: 14.99, quantity: 1 }
          ],
          total: 14.99
        },
        {
          userId: 'user456', 
          name: 'Sarah Kim',
          items: [
            { itemId: '2', name: 'Mediterranean Power Bowl', price: 16.99, quantity: 1 },
            { itemId: '3', name: 'Green Goddess Smoothie', price: 8.99, quantity: 1 }
          ],
          total: 25.98
        }
      ]
    }
    setGroupOrder(mockGroupOrder)
  }, [id])

  // Update countdown timer
  useEffect(() => {
    if (!groupOrder) return

    const updateTimer = () => {
      const deadline = new Date(groupOrder.orderDeadline)
      const now = new Date()
      const diff = deadline - now

      if (diff <= 0) {
        setTimeRemaining('Expired')
        return
      }

      const minutes = Math.floor(diff / 60000)
      const seconds = Math.floor((diff % 60000) / 1000)
      setTimeRemaining(`${minutes}:${seconds.toString().padStart(2, '0')}`)
    }

    updateTimer()
    const interval = setInterval(updateTimer, 1000)
    return () => clearInterval(interval)
  }, [groupOrder])

  const restaurant = mockRestaurants.find(r => r.restaurantId === groupOrder?.restaurantId)

  if (!groupOrder || !restaurant) {
    return (
      <div className="py-6 text-center">
        <h2 className="text-xl font-semibold text-gray-900">Group order not found</h2>
        <Link to="/" className="text-primary hover:underline">
          Return to feed
        </Link>
      </div>
    )
  }

  const addToMySelections = (item) => {
    setMySelections(prev => [...prev, { ...item, id: Date.now() }])
  }

  const removeFromMySelections = (itemId) => {
    setMySelections(prev => prev.filter(item => item.id !== itemId))
  }

  const myTotal = mySelections.reduce((total, item) => total + item.price, 0)
  const groupTotal = groupOrder.individualSelections.reduce((total, selection) => total + selection.total, 0) + myTotal

  return (
    <div className="py-6 space-y-6">
      {/* Back Navigation */}
      <Link to="/" className="flex items-center space-x-2 text-gray-600 hover:text-primary">
        <ArrowLeft size={20} />
        <span>Back to feed</span>
      </Link>

      {/* Group Order Header */}
      <Card>
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-xl font-semibold text-gray-900 mb-1">
                Group Order from {restaurant.name}
              </h1>
              <p className="text-gray-600">Join your friends' order</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{timeRemaining}</div>
              <div className="text-sm text-gray-500">Time remaining</div>
            </div>
          </div>

          <div className="flex items-center space-x-4 text-sm text-gray-600">
            <div className="flex items-center space-x-1">
              <Users size={16} />
              <span>{groupOrder.individualSelections.length + 1} people joined</span>
            </div>
            <span>•</span>
            <div className="flex items-center space-x-1">
              <Clock size={16} />
              <span>{restaurant.deliveryTime} delivery</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Current Group Selections */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Group Selections</h2>
        <div className="space-y-3">
          {groupOrder.individualSelections.map((selection) => (
            <Card key={selection.userId}>
              <div className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-medium text-gray-900">{selection.name}</h3>
                  <span className="font-semibold text-primary">${selection.total.toFixed(2)}</span>
                </div>
                <div className="space-y-1">
                  {selection.items.map((item, index) => (
                    <div key={index} className="flex items-center justify-between text-sm text-gray-600">
                      <span>{item.quantity}x {item.name}</span>
                      <span>${item.price.toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          ))}

          {/* My Selections */}
          {mySelections.length > 0 && (
            <Card>
              <div className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-medium text-gray-900">Your Selections</h3>
                  <span className="font-semibold text-primary">${myTotal.toFixed(2)}</span>
                </div>
                <div className="space-y-2">
                  {mySelections.map((item) => (
                    <div key={item.id} className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">{item.name}</span>
                      <div className="flex items-center space-x-2">
                        <span className="text-gray-900">${item.price.toFixed(2)}</span>
                        <button
                          onClick={() => removeFromMySelections(item.id)}
                          className="p-1 text-red-500 hover:bg-red-50 rounded"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>

      {/* Available Menu Items */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Add Items from Menu</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {restaurant.menu.map((item) => (
            <Card key={item.itemId} variant="menuItem">
              <div className="flex space-x-4">
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
                />
                
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-gray-900 mb-1">{item.name}</h3>
                  <p className="text-sm text-gray-600 mb-2 line-clamp-2">{item.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-primary">${item.price}</span>
                    <Button
                      size="sm"
                      onClick={() => addToMySelections(item)}
                      className="flex items-center space-x-1"
                    >
                      <Plus size={14} />
                      <span>Add</span>
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Order Summary & Checkout */}
      {mySelections.length > 0 && (
        <Card>
          <div className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h3>
            
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-gray-600">
                <span>Group Total:</span>
                <span>${groupTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-semibold text-gray-900">
                <span>Your Portion:</span>
                <span>${myTotal.toFixed(2)}</span>
              </div>
            </div>

            <div className="flex space-x-3">
              <Button
                variant="outline"
                onClick={() => setMySelections([])}
                className="flex-1"
              >
                Clear My Items
              </Button>
              <Button className="flex-1 flex items-center justify-center space-x-2">
                <CreditCard size={16} />
                <span>Pay ${myTotal.toFixed(2)}</span>
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Share Link */}
      <Card>
        <div className="p-4">
          <h3 className="font-medium text-gray-900 mb-2">Share with Friends</h3>
          <div className="flex space-x-2">
            <input
              type="text"
              readOnly
              value={window.location.href}
              className="flex-1 px-3 py-2 bg-gray-50 border border-gray-300 rounded-md text-sm"
            />
            <Button
              variant="outline"
              onClick={() => navigator.clipboard.writeText(window.location.href)}
            >
              Copy
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default GroupOrderFlow