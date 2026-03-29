import { useParams, useNavigate } from "react-router";
import { ArrowLeft, Star, Clock, ShoppingCart, Plus } from "lucide-react";
import { restaurants, foodItems } from "../data/mockData.js";
import { useCart } from "../context/CartContext.jsx";
import { Button } from "../components/ui/button";
import { toast } from "sonner";
import { Toaster } from "../components/ui/sonner";

export function RestaurantDetailScreen() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, getTotalItems } = useCart();

  const restaurant = restaurants.find((r) => r.id === id);
  const items = id ? foodItems[id] || [] : [];

  if (!restaurant) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p>Restaurant not found</p>
      </div>
    );
  }

  const handleAddToCart = (item) => {
    addToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      restaurantId: restaurant.id,
      restaurantName: restaurant.name,
      image: item.image,
    });
    toast.success(`${item.name} added to cart!`);
  };

  // Group items by category
  const groupedItems = items.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <Toaster />
      
      {/* Restaurant Header Image */}
      <div className="relative h-64">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        
        {/* Back Button */}
        <button
          onClick={() => navigate("/restaurants")}
          className="absolute top-6 left-6 bg-white p-3 rounded-full shadow-lg"
        >
          <ArrowLeft size={20} />
        </button>

        {/* Cart Button */}
        <button
          onClick={() => navigate("/cart")}
          className="absolute top-6 right-6 bg-white p-3 rounded-full shadow-lg"
        >
          <ShoppingCart size={20} />
          {getTotalItems() > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
              {getTotalItems()}
            </span>
          )}
        </button>

        {/* Gradient Overlay */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/60 to-transparent"></div>
      </div>

      {/* Restaurant Info */}
      <div className="bg-white px-6 py-4 -mt-8 mx-4 rounded-t-3xl shadow-lg relative z-10">
        <h1 className="text-2xl mb-2">{restaurant.name}</h1>
        <p className="text-gray-500 mb-3">{restaurant.cuisine} Cuisine</p>

        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-1">
            <Star className="text-yellow-400 fill-yellow-400" size={16} />
            <span>{restaurant.rating}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock size={16} className="text-gray-400" />
            <span>{restaurant.deliveryTime}</span>
          </div>
          <div className="text-gray-500">
            Min {restaurant.minOrder}
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="px-6 py-6 max-w-md mx-auto">
        {Object.entries(groupedItems).map(([category, categoryItems]) => (
          <div key={category} className="mb-8">
            <h2 className="text-xl mb-4">{category}</h2>
            <div className="space-y-4">
              {categoryItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-shadow"
                >
                  <div className="flex gap-4 p-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-24 h-24 rounded-xl object-cover flex-shrink-0"
                    />
                    
                    <div className="flex-1 min-w-0">
                      <h3 className="mb-1">{item.name}</h3>
                      <p className="text-sm text-gray-500 mb-2 line-clamp-2">
                        {item.description}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-orange-500">₹{item.price.toFixed(2)}</span>
                        
                        <Button
                          onClick={() => handleAddToCart(item)}
                          size="sm"
                          className="bg-orange-500 hover:bg-orange-600 text-white rounded-lg px-4 py-2 flex items-center gap-1"
                        >
                          <Plus size={16} />
                          Add
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {items.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            No items available at this restaurant yet.
          </div>
        )}
      </div>

      {/* View Cart Button */}
      {getTotalItems() > 0 && (
        <div className="fixed bottom-6 left-0 right-0 px-6 max-w-md mx-auto">
          <Button
            onClick={() => navigate("/cart")}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white py-6 rounded-xl text-lg shadow-2xl flex items-center justify-between"
          >
            <span className="flex items-center gap-2">
              <ShoppingCart size={20} />
              View Cart
            </span>
            <span className="bg-white/20 px-3 py-1 rounded-lg">
              {getTotalItems()} {getTotalItems() === 1 ? "item" : "items"}
            </span>
          </Button>
        </div>
      )}
    </div>
  );
}