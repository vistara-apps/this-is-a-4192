import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Clock, Star, MapPin, Heart, Plus, Users, ShoppingCart } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'
import Tag from './ui/Tag'
import Modal from './ui/Modal'
import { mockRestaurants } from '../data/mockData'
import { useApp } from '../context/AppContext'

const RestaurantMenu = () => {
  const { id } = useParams()
  const { addToCart, cart, createGroupOrder } = useApp()
  const [showGroupOrderModal, setShowGroupOrderModal] = useState(false)
  const [showCartModal, setShowCartModal] = useState(false)
  
  const restaurant = mockRestaurants.find(r => r.restaurantId === id)

  if (!restaurant) {
    return (
      <div className="py-6 text-center">
        <h2 className="text-xl font-semibold text-gray-900">Restaurant not found</h2>
        <Link to="/" className="text-primary hover:underline">
          Return to feed
        </Link>
      </div>
    )
  }

  const handleAddToCart = (item) => {
    addToCart({ ...item, restaurantName: restaurant.name })
    setShowCartModal(true)
    setTimeout(() => setShowCartModal(false), 2000)
  }

  const handleCreateGroupOrder = () => {
    const deadline = new Date()
    deadline.setMinutes(deadline.getMinutes() + 30) // 30 minutes from now
    
    const groupOrder = createGroupOrder(restaurant.restaurantId, deadline.toISOString())
    setShowGroupOrderModal(false)
    
    // In a real app, this would generate a shareable link
    alert(`Group order created! Share this link: ${window.location.origin}/group-order/${groupOrder.groupOrderId}`)
  }

  const cartTotal = cart.reduce((total, item) => total + item.price, 0)

  return (
    <div className="py-6 space-y-6">
      {/* Back Navigation */}
      <Link to="/" className="flex items-center space-x-2 text-gray-600 hover:text-primary">
        <ArrowLeft size={20} />
        <span>Back to feed</span>
      </Link>

      {/* Restaurant Header */}
      <Card variant="restaurant">
        <div className="relative">
          <img
            src={restaurant.imageUrl}
            alt={restaurant.name}
            className="w-full h-48 object-cover rounded-t-lg"
          />
        </div>
        
        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900 mb-2">{restaurant.name}</h1>
              <p className="text-gray-600 mb-2">{restaurant.cuisineType}</p>
              <div className="flex items-center space-x-1 text-gray-500">
                <MapPin size={16} />
                <span className="text-sm">{restaurant.address}</span>
              </div>
            </div>
            <div className="flex items-center space-x-1">
              <Star size={16} className="text-yellow-400 fill-current" />
              <span className="font-semibold">{restaurant.rating}</span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <div className="flex items-center space-x-1">
                <Clock size={16} />
                <span>{restaurant.deliveryTime}</span>
              </div>
              <span>•</span>
              <span>{restaurant.deliveryOptions.join(', ')}</span>
            </div>
            
            <Button
              variant="outline"
              onClick={() => setShowGroupOrderModal(true)}
              className="flex items-center space-x-2"
            >
              <Users size={16} />
              <span>Start Group Order</span>
            </Button>
          </div>
        </div>
      </Card>

      {/* Menu Items */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Menu</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {restaurant.menu.map((item) => (
            <Card key={item.itemId} variant="menuItem" className="group">
              <div className="flex space-x-4">
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="w-24 h-24 object-cover rounded-lg flex-shrink-0"
                />
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-gray-900">{item.name}</h3>
                    <button className="p-1 text-gray-400 hover:text-red-500">
                      <Heart size={16} />
                    </button>
                  </div>
                  
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">{item.description}</p>
                  
                  <div className="flex flex-wrap gap-1 mb-3">
                    {item.tags?.map((tag) => (
                      <Tag key={tag} variant="dietary" className="text-xs">
                        {tag}
                      </Tag>
                    ))}
                  </div>

                  {item.nutritionalInfo && (
                    <div className="flex space-x-3 text-xs text-gray-500 mb-3">
                      <span>{item.nutritionalInfo.calories} cal</span>
                      <span>{item.nutritionalInfo.protein}g protein</span>
                      <span>{item.nutritionalInfo.carbs}g carbs</span>
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-primary text-lg">${item.price}</span>
                    <Button
                      onClick={() => handleAddToCart(item)}
                      className="flex items-center space-x-1"
                    >
                      <Plus size={16} />
                      <span>Add</span>
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Floating Cart Button */}
      {cart.length > 0 && (
        <div className="fixed bottom-6 right-6 z-40">
          <Button
            className="flex items-center space-x-2 shadow-lg"
            onClick={() => setShowCartModal(true)}
          >
            <ShoppingCart size={20} />
            <span>{cart.length} items</span>
            <span className="font-semibold">${cartTotal.toFixed(2)}</span>
          </Button>
        </div>
      )}

      {/* Group Order Modal */}
      <Modal
        isOpen={showGroupOrderModal}
        onClose={() => setShowGroupOrderModal(false)}
        title="Start Group Order"
      >
        <div className="space-y-4">
          <p className="text-gray-600">
            Create a group order from {restaurant.name} and share it with your friends!
          </p>
          
          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="font-medium text-gray-900 mb-2">How it works:</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• You'll get a shareable link to send to friends</li>
              <li>• Everyone can add their items to the group order</li>
              <li>• Order deadline is set to 30 minutes from now</li>
              <li>• You can place the final order and split payments</li>
            </ul>
          </div>

          <div className="flex space-x-3">
            <Button variant="outline" onClick={() => setShowGroupOrderModal(false)}>
              Cancel
            </Button>
            <Button onClick={handleCreateGroupOrder}>
              Create Group Order
            </Button>
          </div>
        </div>
      </Modal>

      {/* Cart Success Modal */}
      <Modal
        isOpen={showCartModal}
        onClose={() => setShowCartModal(false)}
        title="Added to Cart"
        variant="success"
      >
        <div className="text-center">
          <div className="text-green-500 mb-2">
            <ShoppingCart size={24} className="mx-auto" />
          </div>
          <p className="text-gray-600">Item added to your cart successfully!</p>
        </div>
      </Modal>
    </div>
  )
}

export default RestaurantMenu