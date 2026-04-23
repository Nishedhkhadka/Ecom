import { useCart } from "../hooks/useCart";

function CartDrawer({ isOpen, onClose }) {
  const { cart, removeFromCart, totalPrice } = useCart();

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div onClick={onClose} className="fixed inset-0 bg-black/40 z-40" />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-[350px] bg-white shadow-lg z-50 transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="p-4 border-b flex justify-between items-center">
          <h2 className="text-lg font-bold">Your Cart</h2>
          <button onClick={onClose}>✕</button>
        </div>

        {/* Items */}
        <div className="p-4 space-y-4 overflow-y-auto h-[70%]">
          {cart.length === 0 ? (
            <p className="text-gray-500">Cart is empty</p>
          ) : (
            cart.map((item, index) => (
              <div key={index} className="flex gap-4 border-b pb-3">
                <img
                  src={item.thumbnail}
                  className="w-16 h-16 object-cover rounded"
                />

                <div className="flex-1">
                  <h3 className="text-sm font-semibold">{item.title}</h3>

                  <p className="text-sm text-gray-500">${item.price}</p>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 text-xs mt-1"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t">
          <p className="font-semibold mb-4">Total: ${totalPrice}</p>

          <button className="w-full bg-black text-white py-3 rounded">
            Checkout
          </button>
        </div>
      </div>
    </>
  );
}

export default CartDrawer;
