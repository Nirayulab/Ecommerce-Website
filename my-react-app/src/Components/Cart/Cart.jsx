import { useState, useContext } from "react";
import { X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { CartContext } from "../../Context/CartContext";

const Cart = ({ isOpen, onClose }) => {
  const { cartItems, removeFromCart, updateQuantity, clearCart } = useContext(CartContext);
  
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  // Calculate total price
  const calculateTotal = () => {
    return cartItems.reduce((total, item) => {
      const price = parseFloat(item.currentPrice?.replace('Rs', '') || item.price?.replace('Rs', '') || 0);
      return total + (price * item.quantity);
    }, 0);
  };

  // Calculate total items
  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  const handleQuantityChange = (itemId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(itemId);
    } else {
      updateQuantity(itemId, newQuantity);
    }
  };

  const handleCheckout = () => {
    setIsCheckingOut(true);
    // Simulate checkout process
    setTimeout(() => {
      clearCart();
      setIsCheckingOut(false);
      onClose();
      alert('Order placed successfully!');
    }, 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Left Side - Home Page Content */}
      <div className="absolute left-0 top-0 h-full w-1/2 bg-white overflow-y-auto">
        <div className="p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Continue Shopping</h2>
          
          {/* Related Products Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-700 mb-4">Related Products</h3>
            
            {/* Sample Related Products */}
            <div className="grid grid-cols-1 gap-4">
              <div className="flex gap-4 p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                <img 
                  src="assets/products/product_1.png" 
                  alt="Related Product" 
                  className="w-16 h-16 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <h4 className="font-medium text-gray-800">Library Stool</h4>
                  <p className="text-sm text-gray-600">Rs200</p>
                  <p className="text-xs text-gray-500">Perfect for your workspace</p>
                </div>
              </div>
              
              <div className="flex gap-4 p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                <img 
                  src="assets/products/product_2.png" 
                  alt="Related Product" 
                  className="w-16 h-16 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <h4 className="font-medium text-gray-800">Library Chair</h4>
                  <p className="text-sm text-gray-600">Rs250</p>
                  <p className="text-xs text-gray-500">Comfortable seating solution</p>
                </div>
              </div>
              
              <div className="flex gap-4 p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                <img 
                  src="assets/products/product_3.png" 
                  alt="Related Product" 
                  className="w-16 h-16 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <h4 className="font-medium text-gray-800">Modern Stool</h4>
                  <p className="text-sm text-gray-600">Rs200</p>
                  <p className="text-xs text-gray-500">Contemporary design</p>
                </div>
              </div>
              
              <div className="flex gap-4 p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                <img 
                  src="assets/products/product_4.png" 
                  alt="Related Product" 
                  className="w-16 h-16 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <h4 className="font-medium text-gray-800">Ergonomic Chair</h4>
                  <p className="text-sm text-gray-600">Rs250</p>
                  <p className="text-xs text-gray-500">Designed for comfort</p>
                </div>
              </div>
            </div>
            
            {/* Continue Shopping Button */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <button
                onClick={onClose}
                className="w-full bg-[#029fae] text-white py-3 px-4 rounded-lg font-medium hover:bg-[#007580] transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Right Side - Cart Panel */}
      <div className="absolute right-0 top-0 h-full w-1/2 bg-white shadow-xl">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <div className="flex items-center gap-2">
              <ShoppingBag size={24} className="text-[#029fae]" />
              <h2 className="text-xl font-semibold text-gray-800">Shopping Cart</h2>
              {totalItems > 0 && (
                <span className="bg-[#029fae] text-white text-xs px-2 py-1 rounded-full">
                  {totalItems}
                </span>
              )}
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-4">
            {cartItems.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <ShoppingBag size={64} className="text-gray-300 mb-4" />
                <h3 className="text-lg font-medium text-gray-600 mb-2">Your cart is empty</h3>
                <p className="text-gray-500">Add some products to get started!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex gap-4 p-4 border border-gray-200 rounded-lg">
                    {/* Product Image */}
                    <div className="flex-shrink-0">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                    </div>
                    
                    {/* Product Details */}
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-medium text-gray-800 truncate">
                        {item.title}
                      </h4>
                      {item.status && (
                        <span className="inline-block bg-[#007580] text-white text-xs px-2 py-1 rounded mt-1">
                          {item.status}
                        </span>
                      )}
                      <p className="text-sm text-gray-600 mt-1">
                        {item.currentPrice || item.price}
                      </p>
                    </div>
                    
                    {/* Quantity Controls */}
                    <div className="flex flex-col items-end gap-2">
                      <div className="flex items-center border border-gray-300 rounded-lg">
                        <button
                          onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                          className="p-1 hover:bg-gray-100 transition-colors"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="px-3 py-1 text-sm font-medium">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                          className="p-1 hover:bg-gray-100 transition-colors"
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                      
                      {/* Remove Button */}
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-500 hover:text-red-700 transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {cartItems.length > 0 && (
            <div className="border-t border-gray-200 p-4 space-y-4">
              {/* Total */}
              <div className="flex justify-between items-center">
                <span className="text-lg font-semibold text-gray-800">Total:</span>
                <span className="text-xl font-bold text-[#029fae]">
                  Rs{calculateTotal().toFixed(2)}
                </span>
              </div>
              
              {/* Action Buttons */}
              <div className="space-y-2">
                <button
                  onClick={handleCheckout}
                  disabled={isCheckingOut}
                  className="w-full bg-[#029fae] text-white py-3 px-4 rounded-lg font-medium hover:bg-[#007580] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isCheckingOut ? 'Processing...' : 'Proceed to Checkout'}
                </button>
                
                <button
                  onClick={clearCart}
                  className="w-full border border-gray-300 text-gray-700 py-2 px-4 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                >
                  Clear Cart
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Cart; 