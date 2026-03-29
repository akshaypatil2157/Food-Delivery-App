import { useNavigate } from "react-router";
import { useState } from "react";
import {
  ArrowLeft,
  Minus,
  Plus,
  Trash2,
  MapPin,
  CreditCard,
  Wallet,
} from "lucide-react";
import { useCart } from "../context/CartContext.jsx";
import { Button } from "../components/ui/button";
import { toast } from "sonner";
import { Toaster } from "../components/ui/sonner";

export function CartScreen() {
  const navigate = useNavigate();
  const {
    cartItems,
    updateQuantity,
    removeFromCart,
    getTotalPrice,
    clearCart,
  } = useCart();

  // ✅ Image Popup State
  const [showCardImage, setShowCardImage] = useState(false);

  const deliveryFee = 3.99;
  const tax = getTotalPrice() * 0.08;
  const total = getTotalPrice() + deliveryFee + tax;

  const handleCheckout = () => {
    toast.success("Order placed successfully! 🎉");
    clearCart();
    setTimeout(() => {
      navigate("/restaurants");
    }, 2000);
  };

  // ✅ Empty Cart
  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Toaster />

        <div className="bg-white px-6 py-4 shadow-sm sticky top-0 z-10">
          <div className="max-w-md mx-auto flex items-center gap-4">
            <button
              onClick={() => navigate("/restaurants")}
              className="p-2 hover:bg-gray-100 rounded-full"
            >
              <ArrowLeft size={24} />
            </button>
            <h1 className="text-xl">My Cart</h1>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center px-6 py-20">
          <h2 className="text-2xl mb-2">Your cart is empty</h2>
          <Button
            onClick={() => navigate("/restaurants")}
            className="bg-orange-500 text-white px-8 py-6 rounded-xl"
          >
            Browse Restaurants
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-32">
      <Toaster />

      {/* Header */}
      <div className="bg-white px-6 py-4 shadow-sm sticky top-0 z-10">
        <div className="max-w-md mx-auto flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-gray-100 rounded-full"
          >
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-xl">My Cart ({cartItems.length})</h1>
        </div>
      </div>

      <div className="px-6 py-6 max-w-md mx-auto">

        {/* Delivery Address */}
        <div className="bg-white rounded-2xl p-4 shadow-md mb-6">
          <div className="flex items-start gap-3">
            <div className="bg-orange-100 p-2 rounded-lg">
              <MapPin className="text-orange-500" size={20} />
            </div>
            <div className="flex-1">
              <h3>Delivery Address</h3>
              <p className="text-sm text-gray-500">
                Maharashtra, India
              </p>
            </div>
          </div>
        </div>

        {/* Cart Items */}
        <div className="bg-white rounded-2xl shadow-md mb-6">
          {cartItems.map((item) => (
            <div key={item.id} className="p-4 border-b">
              <div className="flex justify-between">
                <h3>{item.name}</h3>
                <button onClick={() => removeFromCart(item.id)}>
                  <Trash2 size={18} />
                </button>
              </div>

              <div className="flex justify-between mt-2">
                <div className="flex items-center gap-2">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                    <Minus size={16} />
                  </button>

                  <span>{item.quantity}</span>

                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                    <Plus size={16} />
                  </button>
                </div>

                <span>₹{(item.price * item.quantity).toFixed(2)}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Payment Method */}
        <div className="bg-white rounded-2xl p-4 shadow-md mb-6">
          <h3 className="mb-3">Payment Method</h3>

          {/* ✅ Credit Card Click */}
          <button
            onClick={() => setShowCardImage(true)}
            className="w-full flex items-center gap-3 p-3 border-2 border-orange-500 bg-orange-50 rounded-xl mb-2"
          >
            <CreditCard className="text-orange-500" size={20} />
            <span>Credit Card •••• 4242</span>
          </button>

          <button className="w-full flex items-center gap-3 p-3 border rounded-xl">
            <Wallet size={20} />
            <span>Digital Wallet</span>
          </button>
        </div>

        {/* Order Summary */}
        <div className="bg-white rounded-2xl p-4 shadow-md">
          <h3>Order Summary</h3>

          <div className="flex justify-between">
            <span>Total</span>
            <span className="text-orange-500">₹{total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Checkout */}
      <div className="fixed bottom-0 left-0 right-0 bg-white p-4">
        <Button
          onClick={handleCheckout}
          className="w-full bg-orange-500 text-white py-4 rounded-xl"
        >
          Place Order ₹{total.toFixed(2)}
        </Button>
      </div>

      {/* ✅ Card Image Popup */}
      {showCardImage && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center">
          <div className="bg-white rounded-2xl p-4 w-[90%] max-w-sm">

            <img
              src="https://images.unsplash.com/photo-1601597111158-2fceff292cdc"
              alt="Card"
              className="w-full rounded-xl mb-4"
            />

            <button
              onClick={() => setShowCardImage(false)}
              className="w-full bg-red-500 text-white py-2 rounded-lg"
            >
              Close
            </button>

          </div>
        </div>
      )}
    </div>
  );
}