import React from 'react'
import { Utensils, Pizza, Wine, Coffee } from 'lucide-react'

const Menu = () => {
  const menuItems = [
    {
      category: 'Pasta',
      icon: <Utensils className="w-6 h-6" />,
      items: [
        { name: 'Spaghetti Carbonara', description: 'Classic Roman pasta with eggs, cheese, pancetta', price: '$18' },
        { name: 'Fettuccine Alfredo', description: 'Creamy parmesan sauce with fresh herbs', price: '$16' },
        { name: 'Penne Arrabbiata', description: 'Spicy tomato sauce with garlic and chili', price: '$14' },
      ]
    },
    {
      category: 'Pizza',
      icon: <Pizza className="w-6 h-6" />,
      items: [
        { name: 'Margherita', description: 'Fresh mozzarella, tomatoes, basil', price: '$15' },
        { name: 'Quattro Formaggi', description: 'Four cheese blend with truffle oil', price: '$19' },
        { name: 'Diavola', description: 'Spicy salami with mozzarella', price: '$17' },
      ]
    },
    {
      category: 'Wines',
      icon: <Wine className="w-6 h-6" />,
      items: [
        { name: 'Chianti Classico', description: 'Tuscan red wine, full-bodied', price: '$12/glass' },
        { name: 'Prosecco', description: 'Italian sparkling wine', price: '$10/glass' },
        { name: 'Pinot Grigio', description: 'Crisp white wine from Veneto', price: '$11/glass' },
      ]
    },
    {
      category: 'Desserts',
      icon: <Coffee className="w-6 h-6" />,
      items: [
        { name: 'Tiramisu', description: 'Classic Italian coffee-flavored dessert', price: '$9' },
        { name: 'Panna Cotta', description: 'Vanilla cream with berry compote', price: '$8' },
        { name: 'Cannoli', description: 'Crispy shells with sweet ricotta', price: '$7' },
      ]
    },
  ]

  return (
    <section id="menu" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Our Menu
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Crafted with love using the finest ingredients from Italy
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {menuItems.map((category) => (
            <div key={category.category} className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-primary text-white rounded-xl">
                  {category.icon}
                </div>
                <h3 className="font-display text-2xl font-bold text-gray-900">
                  {category.category}
                </h3>
              </div>

              <div className="space-y-4">
                {category.items.map((item) => (
                  <div key={item.name} className="flex justify-between items-start border-b border-amber-200 pb-4 last:border-0">
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 mb-1">{item.name}</h4>
                      <p className="text-gray-600 text-sm">{item.description}</p>
                    </div>
                    <span className="text-primary font-bold text-lg ml-4">{item.price}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-amber-700 transition-all shadow-lg hover:shadow-xl"
          >
            Order Now
          </a>
        </div>
      </div>
    </section>
  )
}

export default Menu
