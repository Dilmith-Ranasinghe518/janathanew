'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Package,
  ShoppingBag,
  MessageSquare,
  Plus,
  Trash2,
  Edit2,
  RefreshCw,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  Search,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react';

interface PartDoc {
  _id: string;
  name: string;
  partNumber: string;
  brand: string;
  category: string;
  vehicleModels: string[];
  priceLKR: number;
  stock: number;
  image: string;
  isGenuine: boolean;
}

interface OrderDoc {
  _id: string;
  orderNumber: string;
  customerName: string;
  phone: string;
  district: string;
  deliveryAddress: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  items: any[];
  totalLKR: number;
  paymentMethod: string;
  status: string;
  createdAt: string;
}

interface InquiryDoc {
  _id: string;
  name: string;
  phone: string;
  vehicleMake: string;
  vehicleModel: string;
  year?: string;
  partRequired: string;
  chassisNumber?: string;
  message?: string;
  status: string;
  createdAt: string;
}

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<'inventory' | 'orders' | 'inquiries'>('inventory');
  const [parts, setParts] = useState<PartDoc[]>([]);
  const [orders, setOrders] = useState<OrderDoc[]>([]);
  const [inquiries, setInquiries] = useState<InquiryDoc[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionMessage, setActionMessage] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // New part form state
  const [newPart, setNewPart] = useState({
    name: '',
    partNumber: '',
    brand: 'Perodua',
    vehicleModels: 'Axia, Bezza',
    category: 'Engine',
    priceLKR: 5000,
    stock: 20,
    image: 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?w=800&auto=format&fit=crop&q=80',
    description: '100% Genuine OEM Replacement Part with factory warranty.',
    warranty: '6 Months Genuine Warranty',
  });

  const fetchData = async () => {
    setLoading(true);
    try {
      const [partsRes, ordersRes, inquiriesRes] = await Promise.all([
        fetch('/api/parts?limit=100'),
        fetch('/api/orders'),
        fetch('/api/inquiries'),
      ]);

      const partsData = await partsRes.json();
      const ordersData = await ordersRes.json();
      const inquiriesData = await inquiriesRes.json();

      if (partsData.success) setParts(partsData.data);
      if (ordersData.success) setOrders(ordersData.data);
      if (inquiriesData.success) setInquiries(inquiriesData.data);
    } catch (e) {
      console.error('Failed to load admin data', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreatePart = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        ...newPart,
        priceLKR: Number(newPart.priceLKR),
        stock: Number(newPart.stock),
        vehicleModels: newPart.vehicleModels.split(',').map((s) => s.trim()),
      };

      const res = await fetch('/api/parts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const json = await res.json();
      if (json.success) {
        setActionMessage('New OEM part added successfully to MongoDB!');
        setIsAddModalOpen(false);
        fetchData();
        setTimeout(() => setActionMessage(''), 4000);
      }
    } catch (err) {
      console.error('Failed to add part', err);
    }
  };

  const handleDeletePart = async (id: string) => {
    if (!confirm('Are you sure you want to delete this spare part from MongoDB?')) return;
    try {
      const res = await fetch(`/api/parts/${id}`, { method: 'DELETE' });
      const json = await res.json();
      if (json.success) {
        setActionMessage('Part deleted successfully');
        fetchData();
        setTimeout(() => setActionMessage(''), 3000);
      }
    } catch (e) {
      console.error('Delete error', e);
    }
  };

  const handleReseed = async () => {
    if (!confirm('Are you sure you want to reseed the database with default Perodua & Proton genuine parts?')) return;
    try {
      const res = await fetch('/api/seed', { method: 'POST' });
      const json = await res.json();
      if (json.success) {
        setActionMessage(json.message);
        fetchData();
        setTimeout(() => setActionMessage(''), 4000);
      }
    } catch (e) {
      console.error('Reseed error', e);
    }
  };

  const totalInventoryValue = parts.reduce((acc, p) => acc + p.priceLKR * p.stock, 0);
  const totalRevenue = orders.reduce((acc, o) => acc + o.totalLKR, 0);

  return (
    <div className="w-full bg-[#FAFAFA] min-h-screen py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-gray-200 gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-mono font-bold text-gray-500 uppercase tracking-wider">
                MongoDB Atlas: janathanew (Connected)
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight mt-1">
              Janatha Motors Control Portal
            </h1>
            <p className="text-xs sm:text-sm text-gray-600">
              Manage live warehouse stock, customer orders, and vehicle inquiries.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleReseed}
              className="px-3.5 py-2 rounded-lg border border-gray-300 hover:bg-gray-100 text-xs font-bold text-gray-700 transition-colors flex items-center gap-1.5"
              title="Reset sample genuine parts catalog in database"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reseed Data</span>
            </button>

            <button
              onClick={() => setIsAddModalOpen(true)}
              className="px-4 py-2 rounded-lg bg-[#E51D24] hover:bg-[#C8141A] text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Part</span>
            </button>
          </div>
        </div>

        {/* Action notification */}
        {actionMessage && (
          <div className="my-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2 animate-fadeIn">
            <CheckCircle className="w-4 h-4 text-emerald-600" />
            <span>{actionMessage}</span>
          </div>
        )}

        {/* Stats Metrics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 my-6">
          <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs">
            <div className="flex items-center justify-between text-gray-500 text-xs font-semibold mb-2">
              <span>Catalog SKUs</span>
              <Package className="w-4 h-4 text-[#E51D24]" />
            </div>
            <div className="text-2xl font-black text-gray-900">{parts.length} Parts</div>
            <span className="text-[11px] text-gray-500">Perodua & Proton OEM</span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs">
            <div className="flex items-center justify-between text-gray-500 text-xs font-semibold mb-2">
              <span>Total Orders</span>
              <ShoppingBag className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-2xl font-black text-gray-900">{orders.length}</div>
            <span className="text-[11px] text-emerald-600 font-semibold">
              LKR {totalRevenue.toLocaleString()} volume
            </span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs">
            <div className="flex items-center justify-between text-gray-500 text-xs font-semibold mb-2">
              <span>Customer Inquiries</span>
              <MessageSquare className="w-4 h-4 text-blue-600" />
            </div>
            <div className="text-2xl font-black text-gray-900">{inquiries.length}</div>
            <span className="text-[11px] text-blue-600 font-semibold">Chassis lookups</span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs">
            <div className="flex items-center justify-between text-gray-500 text-xs font-semibold mb-2">
              <span>Stock Value</span>
              <TrendingUp className="w-4 h-4 text-amber-600" />
            </div>
            <div className="text-xl sm:text-2xl font-black text-gray-900">
              LKR {totalInventoryValue.toLocaleString()}
            </div>
            <span className="text-[11px] text-gray-500">Warehouse stock</span>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 border-b border-gray-200 mb-6">
          <button
            onClick={() => setActiveTab('inventory')}
            className={`pb-3 px-4 text-xs font-bold tracking-wider uppercase border-b-2 transition-colors ${
              activeTab === 'inventory'
                ? 'border-[#E51D24] text-[#E51D24]'
                : 'border-transparent text-gray-500 hover:text-gray-900'
            }`}
          >
            Inventory ({parts.length})
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`pb-3 px-4 text-xs font-bold tracking-wider uppercase border-b-2 transition-colors ${
              activeTab === 'orders'
                ? 'border-[#E51D24] text-[#E51D24]'
                : 'border-transparent text-gray-500 hover:text-gray-900'
            }`}
          >
            Orders ({orders.length})
          </button>
          <button
            onClick={() => setActiveTab('inquiries')}
            className={`pb-3 px-4 text-xs font-bold tracking-wider uppercase border-b-2 transition-colors ${
              activeTab === 'inquiries'
                ? 'border-[#E51D24] text-[#E51D24]'
                : 'border-transparent text-gray-500 hover:text-gray-900'
            }`}
          >
            Inquiries ({inquiries.length})
          </button>
        </div>

        {/* Tab 1: Inventory Table */}
        {activeTab === 'inventory' && (
          <div className="bg-white rounded-2xl border border-gray-200 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-gray-50 border-b border-gray-200 text-gray-600 font-bold uppercase tracking-wider text-[11px]">
                  <tr>
                    <th className="p-4">Part / OEM Code</th>
                    <th className="p-4">Brand & Category</th>
                    <th className="p-4">Compatible Models</th>
                    <th className="p-4">Price (LKR)</th>
                    <th className="p-4">Stock</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {parts.map((p) => (
                    <tr key={p._id} className="hover:bg-gray-50/70 transition-colors">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={p.image}
                            alt={p.name}
                            className="w-10 h-10 rounded-lg object-cover bg-gray-100 border"
                          />
                          <div>
                            <Link
                              href={`/parts/${p._id}`}
                              className="font-bold text-gray-900 hover:text-[#E51D24] block"
                            >
                              {p.name}
                            </Link>
                            <span className="font-mono text-[11px] text-gray-500">
                              OEM: {p.partNumber}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className="inline-block px-2 py-0.5 rounded bg-red-50 text-[#E51D24] font-bold text-[10px] uppercase mr-1">
                          {p.brand}
                        </span>
                        <span className="text-gray-600 text-xs">{p.category}</span>
                      </td>
                      <td className="p-4">
                        <div className="flex flex-wrap gap-1 max-w-xs">
                          {p.vehicleModels.map((m) => (
                            <span
                              key={m}
                              className="px-1.5 py-0.5 rounded bg-gray-100 text-gray-700 text-[10px]"
                            >
                              {m}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="p-4 font-bold text-gray-900">
                        LKR {p.priceLKR.toLocaleString()}
                      </td>
                      <td className="p-4">
                        <span
                          className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                            p.stock > 10
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-amber-50 text-amber-700'
                          }`}
                        >
                          {p.stock} units
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            href={`/parts/${p._id}`}
                            className="p-1.5 text-gray-500 hover:text-gray-900 rounded-lg hover:bg-gray-100"
                            title="View"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </Link>
                          <button
                            onClick={() => handleDeletePart(p._id)}
                            className="p-1.5 text-gray-400 hover:text-red-600 rounded-lg hover:bg-red-50"
                            title="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 2: Orders List */}
        {activeTab === 'orders' && (
          <div className="space-y-4">
            {orders.length === 0 ? (
              <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center text-gray-500 text-xs">
                No customer orders recorded yet. Place an order from the front-end to see it here!
              </div>
            ) : (
              orders.map((o) => (
                <div
                  key={o._id}
                  className="bg-white rounded-2xl border border-gray-200 p-5 shadow-xs space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-gray-100 gap-2">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-bold px-2.5 py-1 rounded bg-red-50 text-[#E51D24] border border-red-200">
                        {o.orderNumber}
                      </span>
                      <span className="text-xs font-bold text-gray-900">
                        {o.customerName} ({o.phone})
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                      <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 font-bold uppercase text-[10px]">
                        {o.status}
                      </span>
                      <span className="font-black text-gray-900 text-sm">
                        LKR {o.totalLKR.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <div className="text-xs text-gray-600">
                    <strong>Delivery Address:</strong> {o.deliveryAddress}, {o.district} |{' '}
                    <strong>Payment:</strong>{' '}
                    <span className="capitalize">{o.paymentMethod.replace(/_/g, ' ')}</span>
                  </div>

                  {/* Items list */}
                  <div className="pt-2 flex flex-wrap gap-2">
                    {o.items.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 p-2 rounded-lg bg-gray-50 border border-gray-200 text-xs"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-8 h-8 rounded object-cover"
                        />
                        <div>
                          <span className="font-bold text-gray-800 line-clamp-1 max-w-xs">
                            {item.name}
                          </span>
                          <span className="text-[10px] text-gray-500 font-mono">
                            Qty: {item.quantity} • LKR {item.priceLKR.toLocaleString()}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Tab 3: Inquiries List */}
        {activeTab === 'inquiries' && (
          <div className="space-y-4">
            {inquiries.length === 0 ? (
              <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center text-gray-500 text-xs">
                No customer inquiries received yet.
              </div>
            ) : (
              inquiries.map((inq) => (
                <div
                  key={inq._id}
                  className="bg-white rounded-2xl border border-gray-200 p-5 shadow-xs space-y-2"
                >
                  <div className="flex items-center justify-between pb-2 border-b border-gray-100">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-gray-900">{inq.name}</span>
                      <a
                        href={`tel:${inq.phone}`}
                        className="text-xs text-[#E51D24] font-semibold hover:underline"
                      >
                        {inq.phone}
                      </a>
                    </div>
                    <span className="text-[10px] text-gray-400">
                      {new Date(inq.createdAt).toLocaleDateString()}
                    </span>
                  </div>

                  <div className="text-xs text-gray-800">
                    <strong>Vehicle:</strong> {inq.vehicleMake} {inq.vehicleModel} ({inq.year || 'N/A'})
                    {inq.chassisNumber && (
                      <span className="ml-2 px-2 py-0.5 bg-gray-100 font-mono text-[11px] rounded border">
                        Chassis: {inq.chassisNumber}
                      </span>
                    )}
                  </div>

                  <div className="text-xs text-gray-700">
                    <strong>Part Required:</strong> {inq.partRequired}
                  </div>

                  {inq.message && (
                    <div className="text-xs text-gray-500 bg-gray-50 p-2.5 rounded-lg border border-gray-200">
                      &ldquo;{inq.message}&rdquo;
                    </div>
                  )}

                  <div className="pt-2 flex justify-end">
                    <a
                      href={`https://wa.me/${inq.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                        `Hi ${inq.name}, regarding your spare part inquiry for ${inq.vehicleMake} ${inq.vehicleModel} (${inq.partRequired}) from Janatha Motors:`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-lg bg-[#25D366] text-white text-xs font-bold flex items-center gap-1"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      Reply on WhatsApp
                    </a>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* Add New Part Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-bold text-base text-gray-900">Add New Genuine Spare Part</h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-gray-400 hover:text-black">
                ✕
              </button>
            </div>

            <form onSubmit={handleCreatePart} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold mb-1">Part Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Front Disc Brake Rotor Set"
                  value={newPart.name}
                  onChange={(e) => setNewPart({ ...newPart, name: e.target.value })}
                  className="w-full p-2 border rounded-lg"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">OEM Part #</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 43512-BZ010"
                    value={newPart.partNumber}
                    onChange={(e) => setNewPart({ ...newPart, partNumber: e.target.value })}
                    className="w-full p-2 border rounded-lg font-mono uppercase"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">Brand</label>
                  <select
                    value={newPart.brand}
                    onChange={(e) => setNewPart({ ...newPart, brand: e.target.value })}
                    className="w-full p-2 border rounded-lg bg-white"
                  >
                    <option value="Perodua">Perodua</option>
                    <option value="Proton">Proton</option>
                    <option value="Toyota">Toyota</option>
                    <option value="Daihatsu">Daihatsu</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">Price in LKR</label>
                  <input
                    type="number"
                    required
                    value={newPart.priceLKR}
                    onChange={(e) => setNewPart({ ...newPart, priceLKR: Number(e.target.value) })}
                    className="w-full p-2 border rounded-lg"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">Initial Stock Units</label>
                  <input
                    type="number"
                    required
                    value={newPart.stock}
                    onChange={(e) => setNewPart({ ...newPart, stock: Number(e.target.value) })}
                    className="w-full p-2 border rounded-lg"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold mb-1">Vehicle Models (comma separated)</label>
                <input
                  type="text"
                  placeholder="Axia, Bezza, Myvi"
                  value={newPart.vehicleModels}
                  onChange={(e) => setNewPart({ ...newPart, vehicleModels: e.target.value })}
                  className="w-full p-2 border rounded-lg"
                />
              </div>

              <div>
                <label className="block font-bold mb-1">Image URL</label>
                <input
                  type="url"
                  value={newPart.image}
                  onChange={(e) => setNewPart({ ...newPart, image: e.target.value })}
                  className="w-full p-2 border rounded-lg font-mono text-[11px]"
                />
              </div>

              <div>
                <label className="block font-bold mb-1">Description</label>
                <textarea
                  rows={2}
                  value={newPart.description}
                  onChange={(e) => setNewPart({ ...newPart, description: e.target.value })}
                  className="w-full p-2 border rounded-lg"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-[#E51D24] text-white font-bold rounded-lg uppercase tracking-wider hover:bg-[#C8141A] transition-colors"
              >
                Save Part to MongoDB
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
