'use client';

import React, { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, ShieldCheck, MessageSquare } from 'lucide-react';
import { CheckoutModal } from './CheckoutModal';

export const CartDrawer: React.FC = () => {
  const { cart, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, subtotalLKR, totalItems } =
    useCart();
  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);

  if (!isCartOpen) return null;

  return (
    <>
      <div className="fixed inset-0 z-50 overflow-hidden">
        {/* Backdrop overlay */}
        <div
          onClick={() => setIsCartOpen(false)}
          className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity animate-fadeIn"
        />

        <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
          <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between animate-slideLeft">
            {/* Drawer Header */}
            <div className="p-5 sm:p-6 border-b border-gray-200 flex items-center justify-between bg-gray-50/70">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-[#E51D24] text-white">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-gray-900">Your Spare Parts Cart</h2>
                  <p className="text-xs text-gray-500">{totalItems} {totalItems === 1 ? 'item' : 'items'} selected</p>
                </div>
              </div>

              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 text-gray-400 hover:text-gray-700 rounded-lg hover:bg-gray-200/60 transition-colors"
                aria-label="Close Cart"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16 space-y-3">
                  <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center text-gray-400">
                    <ShoppingBag className="w-8 h-8 stroke-[1.5]" />
                  </div>
                  <h3 className="text-sm font-bold text-gray-800">Your cart is empty</h3>
                  <p className="text-xs text-gray-500 max-w-xs">
                    Browse our guaranteed genuine Perodua and Proton components to find the exact replacement for your car.
                  </p>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="mt-3 px-5 py-2.5 rounded-lg bg-[#E51D24] text-white text-xs font-bold uppercase tracking-wider"
                  >
                    Browse Parts Now
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.partId}
                    className="flex gap-4 p-3.5 rounded-xl border border-gray-200 bg-white shadow-xs"
                  >
                    {/* Item Image */}
                    <div className="w-20 h-20 rounded-lg bg-gray-100 flex-shrink-0 overflow-hidden border border-gray-200">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Item Info */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-1">
                          <h4 className="text-xs font-bold text-gray-900 line-clamp-2">
                            {item.name}
                          </h4>
                          <button
                            onClick={() => removeFromCart(item.partId)}
                            className="text-gray-400 hover:text-red-600 p-1 transition-colors"
                            title="Remove"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <div className="flex items-center gap-2 mt-0.5 text-[11px] font-mono text-gray-500">
                          <span>OEM: {item.partNumber}</span>
                          <span>•</span>
                          <span className="text-[#E51D24] font-semibold">{item.brand}</span>
                        </div>
                      </div>

                      {/* Quantity & Price */}
                      <div className="flex items-center justify-between mt-2 pt-1 border-t border-gray-100">
                        <div className="flex items-center border border-gray-300 rounded-lg bg-gray-50">
                          <button
                            onClick={() => updateQuantity(item.partId, item.quantity - 1)}
                            className="p-1 text-gray-600 hover:text-black hover:bg-gray-200 rounded-l-lg transition-colors"
                            aria-label="Decrease"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2 text-xs font-bold text-gray-800">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.partId, item.quantity + 1)}
                            className="p-1 text-gray-600 hover:text-black hover:bg-gray-200 rounded-r-lg transition-colors"
                            aria-label="Increase"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <div className="text-xs font-black text-gray-900">
                          LKR {(item.priceLKR * item.quantity).toLocaleString()}
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Cart Footer */}
            {cart.length > 0 && (
              <div className="p-5 sm:p-6 border-t border-gray-200 bg-gray-50/90 space-y-4">
                <div className="space-y-1.5 text-xs text-gray-600">
                  <div className="flex justify-between">
                    <span>Parts Subtotal</span>
                    <span className="font-semibold text-gray-900">
                      LKR {subtotalLKR.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-gray-500">
                    <span>Estimated Shipping (Sri Lanka)</span>
                    <span className="font-mono text-xs">Calculated at checkout</span>
                  </div>
                  <div className="flex justify-between text-sm font-black text-gray-900 pt-2 border-t border-gray-200">
                    <span>Total Amount</span>
                    <span className="text-[#E51D24]">
                      LKR {subtotalLKR.toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  <button
                    onClick={() => {
                      setIsCartOpen(false);
                      setCheckoutModalOpen(true);
                    }}
                    className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-lg bg-[#E51D24] hover:bg-[#C8141A] text-white text-xs sm:text-sm font-bold tracking-wider uppercase transition-all shadow-md shadow-red-900/30 active:scale-98"
                  >
                    <span>Proceed to Order</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  {/* Direct WhatsApp Instant Quote */}
                  <a
                    href={`https://wa.me/94771234567?text=${encodeURIComponent(
                      `Hello Janatha Motors! I would like to order the following genuine parts:\n${cart
                        .map((i) => `• ${i.name} (OEM: ${i.partNumber}) x ${i.quantity} = LKR ${(i.priceLKR * i.quantity).toLocaleString()}`)
                        .join('\n')}\nTotal: LKR ${subtotalLKR.toLocaleString()}\nPlease confirm delivery to my location.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg border border-emerald-500 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 text-xs font-bold transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Quick Order via WhatsApp</span>
                  </a>
                </div>

                <div className="flex items-center justify-center gap-1.5 text-[11px] text-gray-500 text-center">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#E51D24]" />
                  <span>100% Genuine Spare Parts • Island-wide Courier</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Checkout Modal */}
      {checkoutModalOpen && (
        <CheckoutModal onClose={() => setCheckoutModalOpen(false)} />
      )}
    </>
  );
};
