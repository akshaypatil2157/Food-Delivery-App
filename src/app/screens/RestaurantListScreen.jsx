import { useState } from "react";
import { useNavigate } from "react-router";
import { Search, MapPin, ShoppingCart, Star, Clock, DollarSign } from "lucide-react";
import { restaurants } from "../data/mockData.js";
import { useCart } from "../context/CartContext.jsx";
import { Input } from "../components/ui/input";

export function RestaurantListScreen() {
  const navigate = useNavigate();
  const { getTotalItems } = useCart();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredRestaurants = restaurants.filter(
    (restaurant) =>
      restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      restaurant.cuisine.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-orange-500 text-white px-6 py-6 pb-24 rounded-b-[32px] sticky top-0 z-10 shadow-lg">
        <div className="max-w-md mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-sm text-orange-100 mb-1">Deliver to</p>
              <div className="flex items-center gap-2">
                <MapPin size={20} />
                <span>Bhusawal</span>
              </div>
            </div>
            <button
              onClick={() => navigate("/cart")}
              className="relative bg-white text-orange-500 p-3 rounded-full shadow-lg"
            >
              <ShoppingCart size={24} />
              {getTotalItems() > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {getTotalItems()}
                </span>
              )}
            </button>
          </div>

          <h1 className="text-2xl mb-1">Hey Akshay 👋</h1>
          <p className="text-orange-100 text-sm">What would you like to eat today?</p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="px-6 -mt-16 mb-6 max-w-md mx-auto relative z-20">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <Input
            type="text"
            placeholder="Search restaurants or cuisines..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-6 rounded-xl bg-white shadow-lg border-2 border-transparent focus:border-orange-500 transition-colors"
          />
        </div>
      </div>

      {/* Categories */}
      <div className="px-6 mb-6 max-w-md mx-auto">
        <div className="flex gap-3 overflow-x-auto pb-2 hide-scrollbar">
          {["All"].map((category) => (
             //"Italian", "American", "Japanese", "Mexican", "Thai", "Indian"
            <button
              key={category}
              className={`px-6 py-2 rounded-full whitespace-nowrap ${
                category === "All"
                  ? "bg-orange-500 text-white"
                  : "bg-white text-gray-700 border border-gray-200"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Popular Restaurants Section */}
      <div className="px-6 mb-6 max-w-md mx-auto">
        <h2 className="text-xl mb-4">Popular Restaurants</h2>
        <div className="space-y-4">
          {filteredRestaurants.map((restaurant) => (
            <button
              key={restaurant.id}
              onClick={() => navigate(`/restaurant/${restaurant.id}`)}
              className="w-full bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="relative h-40">
                <img
                  src={restaurant.image}
                  alt={restaurant.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 right-3 bg-white px-3 py-1 rounded-full flex items-center gap-1 shadow-md">
                  <Star className="text-yellow-400 fill-yellow-400" size={16} />
                  <span className="text-sm">{restaurant.rating}</span>
                </div>
              </div>

              <div className="p-4">
                <h3 className="text-lg mb-1">{restaurant.name}</h3>
                <p className="text-sm text-gray-500 mb-3">{restaurant.cuisine}</p>

                <div className="flex items-center justify-between text-xs text-gray-600">
                  <div className="flex items-center gap-1">
                    <Clock size={14} />
                    <span>{restaurant.deliveryTime}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <DollarSign size={14} />
                    <span>{restaurant.deliveryFee} delivery</span>
                  </div>
                  <div className="text-gray-500">
                    Min {restaurant.minOrder}
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}