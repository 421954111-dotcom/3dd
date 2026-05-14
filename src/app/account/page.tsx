'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Package, User, MapPin, CreditCard, Clock, CheckCircle, Truck } from 'lucide-react';

const orders = [
  {
    id: 'PC-M7K9X2',
    date: '2026-05-10',
    status: 'delivered',
    total: 74.97,
    items: [
      { name: 'Fantasy Dragon Miniature', quantity: 2, price: 49.98 },
      { name: 'Custom Keyboard Keycap', quantity: 2, price: 25.99 },
    ],
  },
  {
    id: 'PC-L5N8P1',
    date: '2026-04-28',
    status: 'shipped',
    total: 34.99,
    items: [
      { name: 'Geometric Vase', quantity: 1, price: 34.99 },
    ],
  },
  {
    id: 'PC-K3R6T9',
    date: '2026-04-15',
    status: 'processing',
    total: 18.99,
    items: [
      { name: 'Adjustable Phone Stand', quantity: 1, price: 18.99 },
    ],
  },
];

export default function AccountPage() {
  const [activeTab, setActiveTab] = useState('orders');

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-8">My Account</h1>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 border-b border-gray-200">
          {[
            { id: 'orders', label: 'Orders', icon: Package },
            { id: 'profile', label: 'Profile', icon: User },
            { id: 'addresses', label: 'Addresses', icon: MapPin },
            { id: 'payment', label: 'Payment', icon: CreditCard },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 font-medium border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            {orders.map((order) => (
              <div key={order.id} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                  <div className="flex items-center gap-6">
                    <div>
                      <p className="text-sm text-gray-500">Order</p>
                      <p className="font-semibold text-gray-900">{order.id}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Date</p>
                      <p className="font-medium text-gray-900">{order.date}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Total</p>
                      <p className="font-semibold text-gray-900">${order.total.toFixed(2)}</p>
                    </div>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                    order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                    order.status === 'shipped' ? 'bg-blue-100 text-blue-700' :
                    'bg-yellow-100 text-yellow-700'
                  }`}>
                    {order.status === 'delivered' && <CheckCircle className="w-4 h-4 inline mr-1" />}
                    {order.status === 'shipped' && <Truck className="w-4 h-4 inline mr-1" />}
                    {order.status === 'processing' && <Clock className="w-4 h-4 inline mr-1" />}
                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                  </div>
                </div>
                <div className="p-6">
                  <div className="space-y-3">
                    {order.items.map((item, i) => (
                      <div key={i} className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">{item.name} × {item.quantity}</span>
                        <span className="font-medium">${item.price.toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Personal Information</h2>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-500 mb-1">First Name</label>
                <input type="text" defaultValue="Alex" className="input" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500 mb-1">Last Name</label>
                <input type="text" defaultValue="Johnson" className="input" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500 mb-1">Email</label>
                <input type="email" defaultValue="alex.johnson@example.com" className="input" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500 mb-1">Phone</label>
                <input type="tel" defaultValue="+1 (555) 123-4567" className="input" />
              </div>
            </div>
            <button className="btn-primary mt-6">Save Changes</button>
          </div>
        )}

        {/* Addresses Tab */}
        {activeTab === 'addresses' && (
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Shipping Address</h3>
                <span className="text-xs bg-primary-100 text-primary-700 px-2 py-1 rounded">Default</span>
              </div>
              <p className="text-gray-600">
                123 Maker Street<br />
                San Francisco, CA 94102<br />
                United States
              </p>
              <button className="text-primary-600 text-sm font-medium mt-4 hover:text-primary-700">
                Edit Address
              </button>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Billing Address</h3>
              <p className="text-gray-600">
                123 Maker Street<br />
                San Francisco, CA 94102<br />
                United States
              </p>
              <button className="text-primary-600 text-sm font-medium mt-4 hover:text-primary-700">
                Edit Address
              </button>
            </div>
          </div>
        )}

        {/* Payment Tab */}
        {activeTab === 'payment' && (
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Payment Methods</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-6 bg-blue-600 rounded flex items-center justify-center text-white text-xs font-bold">
                    VISA
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">•••• •••• •••• 4242</p>
                    <p className="text-sm text-gray-500">Expires 12/27</p>
                  </div>
                </div>
                <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">Default</span>
              </div>
              <button className="text-primary-600 font-medium hover:text-primary-700">
                + Add Payment Method
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}