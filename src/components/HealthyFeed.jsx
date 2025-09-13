import React, { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Search, Filter, Heart, Clock, Star, Users } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'
import Tag from './ui/Tag'
import { mockRestaurants } from '../data/mockData'
import { useApp } from '../context/AppContext'

const HealthyFeed = () => {
  const { user, favorites, addToFavorites, removeFromFavorites } = useApp()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedFilters, setSelectedFilters] = useState([])
  const [showFilters, setShowFilters] = useState(false)

  // Get all menu items from all restaurants for personalized feed
  const allMenuItems = useMemo(() => {
    return mockRestaurants.flatMap(restaurant => 
      restaurant.menu.map(item => ({
        ...item,
        restaurant: {
          name: restaurant.name,
          rating: restaurant.rating,
          deliveryTime: restaurant.deliveryTime
        }
      }))
    )
  }, [])

  // Filter items based on user preferences and search
  const filteredItems = useMemo(() => {
    let items = allMenuItems

    // Filter by user dietary preferences
    if (user?.dietaryPreferences?.length > 0) {
      items = items.filter(item => 
        item.tags?.some(tag => 
          user.dietaryPreferences.some(pref => 
            tag.toLowerCase().includes(pref.toLowerCase()) ||
            pref.toLowerCase().includes(tag.toLowerCase())
          )
        )
      )
    }

    // Filter by search query
    if (searchQuery) {
      items = items.filter(item =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.restaurant.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    // Filter by selected filters
    if (selectedFilters.length > 0) {
      items = items.filter(item =>
        selectedFilters.every(filter =>
          item.tags?.some(tag => tag.toLowerCase().includes(filter.toLowerCase()))
        )
      )
    }

    return items
  }, [allMenuItems, user, searchQuery, selectedFilters])

  const availableFilters = ['vegan', 'gluten-free', 'high-protein', 'smoothie', 'low-carb', 'keto']

  const toggleFilter = (filter) => {
    setSelectedFilters(prev =>
      prev.includes(filter)
        ? prev.filter(f => f !== filter)
        : [...prev, filter]
    )
  }

  const isFavorite = (itemId) => {
    return favorites.some(fav => fav.itemId === itemId)
  }

  const toggleFavorite = (item) => {
    if (isFavorite(item.itemId)) {
      removeFromFavorites(item.itemId)
    } else {
      addToFavorites(item)
    }
  }

  return (
    <div className="py-6 space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">
          Good morning, {user?.name}! 👋
        </h1>
        <p className="text-gray-600">
          Discover healthy meals personalized for you
        </p>
      </div>

      {/* Search and Filters */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search for healthy meals..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>

        <div className="flex items-center space-x-3">
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-2"
          >
            <Filter size={16} />
            <span>Filters</span>
          </Button>
          {selectedFilters.length > 0 && (
            <span className="text-sm text-gray-600">
              {selectedFilters.length} filter{selectedFilters.length > 1 ? 's' : ''} applied
            </span>
          )}
        </div>

        {showFilters && (
          <div className="flex flex-wrap gap-2">
            {availableFilters.map((filter) => (
              <Tag
                key={filter}
                variant={selectedFilters.includes(filter) ? 'selected' : 'default'}
                onClick={() => toggleFilter(filter)}
                className="cursor-pointer"
              >
                {filter}
              </Tag>
            ))}
          </div>
        )}
      </div>

      {/* Personalized Recommendations */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Recommended for You
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredItems.map((item) => (
            <Card key={item.itemId} variant="menuItem" className="group">
              <div className="relative">
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="w-full h-40 object-cover rounded-t-lg"
                />
                <button
                  onClick={() => toggleFavorite(item)}
                  className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-sm hover:bg-gray-50 transition-colors"
                >
                  <Heart
                    size={16}
                    className={isFavorite(item.itemId) ? 'text-red-500 fill-current' : 'text-gray-400'}
                  />
                </button>
              </div>
              
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-gray-900 text-sm">{item.name}</h3>
                  <span className="font-semibold text-primary">${item.price}</span>
                </div>
                
                <p className="text-xs text-gray-600 mb-3 line-clamp-2">{item.description}</p>
                
                <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                  <div className="flex items-center space-x-1">
                    <span>{item.restaurant.name}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center space-x-1">
                      <Star size={12} className="text-yellow-400 fill-current" />
                      <span>{item.restaurant.rating}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock size={12} />
                      <span>{item.restaurant.deliveryTime}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1 mb-3">
                  {item.tags?.slice(0, 3).map((tag) => (
                    <Tag key={tag} variant="dietary" className="text-xs">
                      {tag}
                    </Tag>
                  ))}
                </div>

                <div className="flex space-x-2">
                  <Link 
                    to={`/restaurant/${item.restaurantId}`}
                    className="flex-1"
                  >
                    <Button variant="outline" className="w-full text-xs">
                      View Menu
                    </Button>
                  </Link>
                  <Button 
                    variant="outline"
                    className="flex items-center space-x-1 text-xs"
                  >
                    <Users size={12} />
                    <span>Group Order</span>
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search size={48} className="mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No items found</h3>
            <p className="text-gray-600">
              Try adjusting your search or filters to discover more healthy options
            </p>
          </div>
        )}
      </div>

      {/* Featured Restaurants */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Featured Healthy Restaurants
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {mockRestaurants.map((restaurant) => (
            <Card key={restaurant.restaurantId} variant="restaurant" className="group">
              <div className="relative">
                <img
                  src={restaurant.imageUrl}
                  alt={restaurant.name}
                  className="w-full h-32 object-cover rounded-t-lg"
                />
              </div>
              
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-gray-900">{restaurant.name}</h3>
                  <div className="flex items-center space-x-1 text-sm">
                    <Star size={14} className="text-yellow-400 fill-current" />
                    <span>{restaurant.rating}</span>
                  </div>
                </div>
                
                <p className="text-sm text-gray-600 mb-2">{restaurant.cuisineType}</p>
                
                <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                  <div className="flex items-center space-x-1">
                    <Clock size={14} />
                    <span>{restaurant.deliveryTime}</span>
                  </div>
                  <span>{restaurant.menu.length} items</span>
                </div>

                <Link to={`/restaurant/${restaurant.restaurantId}`}>
                  <Button className="w-full">
                    View Menu
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}

export default HealthyFeed