export const mockRestaurants = [
  {
    restaurantId: '1',
    name: 'Green Garden Bowls',
    address: '123 Health St, Wellness City',
    cuisineType: 'Healthy Bowls',
    deliveryOptions: ['delivery', 'pickup'],
    rating: 4.8,
    deliveryTime: '25-35 min',
    imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400',
    menu: [
      {
        itemId: '1',
        restaurantId: '1',
        name: 'Superfood Buddha Bowl',
        description: 'Quinoa, kale, avocado, chickpeas, sweet potato, tahini dressing',
        price: 14.99,
        imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300',
        nutritionalInfo: { calories: 520, protein: 18, carbs: 65, fat: 22 },
        tags: ['vegan', 'gluten-free', 'high-protein']
      },
      {
        itemId: '2',
        restaurantId: '1',
        name: 'Mediterranean Power Bowl',
        description: 'Brown rice, grilled chicken, cucumbers, tomatoes, hummus, olives',
        price: 16.99,
        imageUrl: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=300',
        nutritionalInfo: { calories: 580, protein: 32, carbs: 45, fat: 18 },
        tags: ['high-protein', 'mediterranean']
      },
      {
        itemId: '3',
        restaurantId: '1',
        name: 'Green Goddess Smoothie',
        description: 'Spinach, banana, mango, coconut milk, chia seeds',
        price: 8.99,
        imageUrl: 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=300',
        nutritionalInfo: { calories: 280, protein: 8, carbs: 52, fat: 6 },
        tags: ['vegan', 'smoothie', 'antioxidants']
      }
    ]
  },
  {
    restaurantId: '2',
    name: 'Fresh Fuel Juice Bar',
    address: '456 Vitality Ave, Energy District',
    cuisineType: 'Juices & Smoothies',
    deliveryOptions: ['delivery', 'pickup'],
    rating: 4.9,
    deliveryTime: '15-25 min',
    imageUrl: 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=400',
    menu: [
      {
        itemId: '4',
        restaurantId: '2',
        name: 'Immunity Boost Juice',
        description: 'Orange, ginger, turmeric, lemon, cayenne',
        price: 7.99,
        imageUrl: 'https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=300',
        nutritionalInfo: { calories: 120, protein: 2, carbs: 28, fat: 0 },
        tags: ['immunity', 'anti-inflammatory', 'citrus']
      },
      {
        itemId: '5',
        restaurantId: '2',
        name: 'Protein Power Smoothie',
        description: 'Banana, peanut butter, protein powder, almond milk, dates',
        price: 9.99,
        imageUrl: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=300',
        nutritionalInfo: { calories: 380, protein: 25, carbs: 35, fat: 12 },
        tags: ['high-protein', 'post-workout', 'nut-free-option']
      }
    ]
  },
  {
    restaurantId: '3',
    name: 'Mindful Meals',
    address: '789 Zen Way, Peaceful Plaza',
    cuisineType: 'Plant-Based',
    deliveryOptions: ['delivery', 'pickup'],
    rating: 4.7,
    deliveryTime: '30-40 min',
    imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400',
    menu: [
      {
        itemId: '6',
        restaurantId: '3',
        name: 'Rainbow Veggie Wrap',
        description: 'Hummus, roasted vegetables, sprouts, spinach wrap',
        price: 11.99,
        imageUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=300',
        nutritionalInfo: { calories: 420, protein: 14, carbs: 58, fat: 16 },
        tags: ['vegan', 'high-fiber', 'colorful']
      }
    ]
  }
]

export const dietaryPreferences = [
  'Vegan',
  'Vegetarian',
  'Gluten-Free',
  'Keto',
  'Paleo',
  'Mediterranean',
  'Low-Carb',
  'High-Protein',
  'Dairy-Free',
  'Nut-Free'
]

export const healthGoals = [
  'Weight Loss',
  'Muscle Gain',
  'Improved Energy',
  'Better Digestion',
  'Heart Health',
  'Mental Clarity',
  'Athletic Performance',
  'General Wellness'
]