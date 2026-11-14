'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  LayoutDashboard,
  Package,
  Car,
  MessageSquare,
  Plus,
  Search,
  Edit2,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Clock,
  ArrowUpRight,
  RefreshCw,
  ShieldCheck,
  Star,
  X,
  Phone,
  Filter,
  Save,
  Sliders,
  ExternalLink,
  Lock,
  User,
  Eye,
  EyeOff,
  LogOut,
  KeyRound,
  ShieldAlert,
  Upload,
  ImageIcon,
  Check,
} from 'lucide-react';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';
import { CustomConfirmDialog } from '@/components/CustomConfirmDialog';
import { PageLoader, WheelSpinner } from '@/components/Loader';
import { RecaptchaNotice } from '@/components/Recaptcha';
import { getRecaptchaToken } from '@/lib/recaptchaClient';
import { formatLkDateTime } from '@/lib/datetime';

interface PartItem {
  _id: string;
  name: string;
  partNumber?: string;
  brand: 'Perodua' | 'Proton' | 'Toyota' | 'Daihatsu' | 'Generic';
  vehicleModels: string[];
  category: string;
  stock: number;
  image: string;
  description: string;
  isGenuine: boolean;
  warranty: string;
  isFeatured?: boolean;
  isVisible?: boolean;
}

interface VehicleModelItem {
  _id: string;
  name: string;
  brand: 'Perodua' | 'Proton';
  slug: string;
  generationYears: string;
  popularPartsCount?: number;
  description?: string;
  image?: string;
  accentColor?: string;
  isVisible?: boolean;
}

interface InquiryItem {
  _id: string;
  name: string;
  phone: string;
  vehicleMake: string;
  vehicleModel: string;
  year?: string;
  partRequired: string;
  chassisNumber?: string;
  message?: string;
  status: 'new' | 'contacted' | 'resolved';
  createdAt: string;
}

const categoriesList = [
  'Engine',
  'Braking',
  'Suspension & Steering',
  'Transmission',
  'Electrical',
  'Filters & Fluids',
  'Body & Lighting',
  'Cooling System',
];

export default function ManagementPortalPage() {
  // Auth state
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [loginUsername, setLoginUsername] = useState('admin');
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);

  // Tab state
  const [activeTab, setActiveTab] = useState<
    'overview' | 'parts' | 'models' | 'inquiries'
  >('overview');

  // Data states
  const [parts, setParts] = useState<PartItem[]>([]);
  const [models, setModels] = useState<VehicleModelItem[]>([]);
  const [inquiries, setInquiries] = useState<InquiryItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  const [notification, setNotification] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  // Filter states
  const [partsSearch, setPartsSearch] = useState('');
  const [partsBrandFilter, setPartsBrandFilter] = useState('all');
  const [partsCategoryFilter, setPartsCategoryFilter] = useState('all');
  const [inquiryStatusFilter, setInquiryStatusFilter] = useState<
    'all' | 'new' | 'contacted' | 'resolved'
  >('all');

  // Modals
  const [partModalOpen, setPartModalOpen] = useState(false);
  const [editingPart, setEditingPart] = useState<PartItem | null>(null);
  const [partFormData, setPartFormData] = useState({
    name: '',
    partNumber: '',
    brand: 'Perodua' as 'Perodua' | 'Proton' | 'Toyota' | 'Daihatsu',
    vehicleModels: '',
    category: 'Engine',
    stock: 10,
    image: '',
    description: '',
    warranty: '',
    isGenuine: true,
    isFeatured: false,
    isVisible: true,
  });

  const [customModelInput, setCustomModelInput] = useState('');

  const [modelModalOpen, setModelModalOpen] = useState(false);
  const [editingModel, setEditingModel] = useState<VehicleModelItem | null>(null);
  const [modelFormData, setModelFormData] = useState({
    name: '',
    brand: 'Perodua' as 'Perodua' | 'Proton',
    generationYears: '',
    description: '',
    image: '',
    accentColor: '#E51D24',
    isVisible: true,
  });

  // Custom Confirm Dialog State
  const [confirmDialog, setConfirmDialog] = useState<{
    isOpen: boolean;
    title: string;
    message: React.ReactNode;
    confirmLabel?: string;
    cancelLabel?: string;
    type?: 'danger' | 'warning' | 'info';
    onConfirm: () => Promise<void> | void;
  }>({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: () => {},
  });

  // Check existing session (HttpOnly cookie, verified on the server)
  useEffect(() => {
    fetch('/api/auth/session', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data: { authenticated: boolean }) => {
        setIsAuthenticated(data.authenticated);
        if (data.authenticated) fetchData();
      })
      .catch(() => setIsAuthenticated(false));
  }, []);

  const [uploadingImage, setUploadingImage] = useState<'model' | 'part' | null>(null);

  const showNotification = (type: 'success' | 'error', message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 4000);
  };

  const handleFileUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    target: 'model' | 'part'
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      showNotification('error', 'Image size must be less than 10MB');
      return;
    }

    try {
      setUploadingImage(target);
      const formData = new FormData();
      formData.append('file', file);

      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      if (data.success && data.url) {
        if (target === 'model') {
          setModelFormData((prev) => ({ ...prev, image: data.url }));
        } else {
          setPartFormData((prev) => ({ ...prev, image: data.url }));
        }
        showNotification('success', 'Image uploaded successfully!');
      } else {
        // Fallback to FileReader Base64
        const reader = new FileReader();
        reader.onloadend = () => {
          const base64String = reader.result as string;
          if (target === 'model') {
            setModelFormData((prev) => ({ ...prev, image: base64String }));
          } else {
            setPartFormData((prev) => ({ ...prev, image: base64String }));
          }
          showNotification('success', 'Image loaded successfully!');
        };
        reader.readAsDataURL(file);
      }
    } catch {
      // Fallback to FileReader Base64
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        if (target === 'model') {
          setModelFormData((prev) => ({ ...prev, image: base64String }));
        } else {
          setPartFormData((prev) => ({ ...prev, image: base64String }));
        }
        showNotification('success', 'Image loaded successfully!');
      };
      reader.readAsDataURL(file);
    } finally {
      setUploadingImage(null);
    }
  };

  // --- LOGIN ACTION ---
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginLoading(true);
    setLoginError('');

    try {
      const recaptchaToken = await getRecaptchaToken('portal_login');
      const res = await fetch('/api/auth/portal-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: loginUsername,
          password: loginPassword,
          recaptchaToken,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setIsAuthenticated(true);
        showNotification('success', 'Logged in to Janatha Motors Control Center.');
        fetchData();
      } else {
        setLoginError(data.error || 'Invalid credentials. Please verify username and password.');
      }
    } catch (err) {
      console.error(err);
      setLoginError('Authentication service unreachable. Please try again.');
    } finally {
      setLoginLoading(false);
    }
  };

  // --- LOGOUT ACTION ---
  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } catch (err) {
      console.error('Logout request failed', err);
    }
    setIsAuthenticated(false);
    setLoginPassword('');
    showNotification('success', 'Logged out successfully.');
  };

  // Fetch all data
  const fetchData = async () => {
    setLoading(true);
    try {
      const [partsRes, modelsRes, inqRes] = await Promise.all([
        fetch(`/api/parts?limit=300&includeHidden=true&_t=${Date.now()}`, {
          cache: 'no-store',
        }),
        fetch(`/api/models?includeHidden=true&_t=${Date.now()}`, { cache: 'no-store' }),
        fetch(`/api/inquiries?_t=${Date.now()}`, { cache: 'no-store' }),
      ]);

      // Session expired or missing: send the admin back to the login screen
      if ([partsRes, modelsRes, inqRes].some((r) => r.status === 401)) {
        setIsAuthenticated(false);
        showNotification('error', 'Your session has expired. Please log in again.');
        return;
      }

      const partsData = await partsRes.json();
      const modelsData = await modelsRes.json();
      const inqData = await inqRes.json();

      if (partsData.success) setParts(partsData.data || []);
      if (modelsData.success) setModels(modelsData.data || []);
      if (inqData.success) setInquiries(inqData.data || []);
    } catch (err) {
      console.error('Failed to load portal data', err);
      showNotification('error', 'Failed to connect to database API.');
    } finally {
      setLoading(false);
    }
  };

  // --- PART ACTIONS ---
  const handleOpenAddPart = () => {
    setEditingPart(null);
    setPartFormData({
      name: '',
      partNumber: '',
      brand: 'Perodua',
      vehicleModels: '',
      category: 'Engine',
      stock: 10,
      image: '',
      description: '',
      warranty: '',
      isGenuine: true,
      isFeatured: false,
      isVisible: true,
    });
    setPartModalOpen(true);
  };

  const handleOpenEditPart = (part: PartItem) => {
    setEditingPart(part);
    setPartFormData({
      name: part.name,
      partNumber: part.partNumber || '',
      brand: part.brand as 'Perodua' | 'Proton' | 'Toyota' | 'Daihatsu',
      vehicleModels: part.vehicleModels.join(', '),
      category: part.category,
      stock: part.stock,
      image: part.image,
      description: part.description || '',
      warranty: part.warranty || '6 Months Genuine Warranty',
      isGenuine: part.isGenuine,
      isFeatured: !!part.isFeatured,
      isVisible: part.isVisible !== false,
    });
    setPartModalOpen(true);
  };

  const handleSavePart = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionLoading(true);
    try {
      const payload = {
        ...partFormData,
        vehicleModels: partFormData.vehicleModels
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
      };

      if (editingPart) {
        const res = await fetch(`/api/parts/${editingPart._id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        if (data.success) {
          showNotification('success', 'Part updated successfully.');
          setPartModalOpen(false);
          fetchData();
        } else {
          showNotification('error', data.error || 'Failed to update part.');
        }
      } else {
        const res = await fetch('/api/parts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        if (data.success) {
          showNotification('success', 'New part added to inventory.');
          setPartModalOpen(false);
          fetchData();
        } else {
          showNotification('error', data.error || 'Failed to create part.');
        }
      }
    } catch (err) {
      console.error(err);
      showNotification('error', 'Error saving part.');
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeletePart = (id: string, name: string) => {
    setConfirmDialog({
      isOpen: true,
      title: 'Delete Genuine Component',
      message: (
        <span>
          Are you sure you want to permanently delete{' '}
          <strong className="text-white font-bold">&quot;{name}&quot;</strong>? This will remove it from the catalog and online store immediately.
        </span>
      ),
      confirmLabel: 'Delete Component',
      cancelLabel: 'Cancel',
      type: 'danger',
      onConfirm: async () => {
        setActionLoading(true);
        try {
          const res = await fetch(`/api/parts/${id}`, { method: 'DELETE' });
          const data = await res.json();
          if (data.success) {
            showNotification('success', 'Component deleted from inventory.');
            setParts((prev) => prev.filter((p) => p._id !== id));
          } else {
            showNotification('error', data.error || 'Failed to delete component.');
          }
        } catch (err) {
          console.error(err);
          showNotification('error', 'Network error deleting component.');
        } finally {
          setActionLoading(false);
          setConfirmDialog((prev) => ({ ...prev, isOpen: false }));
        }
      },
    });
  };

  const handleToggleStock = async (part: PartItem) => {
    const newStock = part.stock > 0 ? 0 : 10;
    try {
      const res = await fetch(`/api/parts/${part._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stock: newStock }),
      });
      const data = await res.json();
      if (data.success) {
        setParts(
          parts.map((p) => (p._id === part._id ? { ...p, stock: newStock } : p))
        );
        showNotification(
          'success',
          `"${part.name}" is now marked as ${newStock > 0 ? 'In Stock' : 'Out of Stock'}.`
        );
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggleVisibility = async (part: PartItem) => {
    const newVisible = part.isVisible === false ? true : false;
    try {
      const res = await fetch(`/api/parts/${part._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isVisible: newVisible }),
      });
      const data = await res.json();
      if (data.success) {
        setParts(
          parts.map((p) =>
            p._id === part._id ? { ...p, isVisible: newVisible } : p
          )
        );
        showNotification(
          'success',
          `"${part.name}" is now ${newVisible ? 'Visible on public site' : 'Hidden from public site'}.`
        );
      }
    } catch (err) {
      console.error(err);
      showNotification('error', 'Failed to update visibility.');
    }
  };

  const handleToggleFeatured = async (part: PartItem) => {
    const newFeatured = !part.isFeatured;
    try {
      const res = await fetch(`/api/parts/${part._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isFeatured: newFeatured }),
      });
      const data = await res.json();
      if (data.success) {
        setParts(
          parts.map((p) =>
            p._id === part._id ? { ...p, isFeatured: newFeatured } : p
          )
        );
        showNotification(
          'success',
          `"${part.name}" ${newFeatured ? 'marked as Featured' : 'removed from Featured'}.`
        );
      }
    } catch (err) {
      console.error(err);
    }
  };

  // --- MODEL ACTIONS ---
  const handleOpenAddModel = () => {
    setEditingModel(null);
    setModelFormData({
      name: '',
      brand: 'Perodua',
      generationYears: '',
      description: '',
      image: '',
      accentColor: '#E51D24',
      isVisible: true,
    });
    setModelModalOpen(true);
  };

  const handleOpenEditModel = (model: VehicleModelItem) => {
    setEditingModel(model);
    setModelFormData({
      name: model.name,
      brand: model.brand,
      generationYears: model.generationYears,
      description: model.description || '',
      image: model.image || '',
      accentColor: model.accentColor || '#E51D24',
      isVisible: model.isVisible !== false,
    });
    setModelModalOpen(true);
  };

  const handleToggleModelVisibility = async (model: VehicleModelItem) => {
    const newVisible = model.isVisible === false ? true : false;
    try {
      const res = await fetch(`/api/models/${model._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isVisible: newVisible }),
      });
      const data = await res.json();
      if (data.success) {
        setModels(
          models.map((m) =>
            m._id === model._id ? { ...m, isVisible: newVisible } : m
          )
        );
        showNotification(
          'success',
          `"${model.name}" is now ${newVisible ? 'Visible on public website' : 'Hidden from public website'}.`
        );
      }
    } catch (err) {
      console.error(err);
      showNotification('error', 'Failed to update vehicle model visibility.');
    }
  };

  const handleSaveModel = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionLoading(true);
    try {
      if (editingModel) {
        const res = await fetch(`/api/models/${editingModel._id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(modelFormData),
        });
        const data = await res.json();
        if (data.success) {
          showNotification('success', 'Vehicle model updated.');
          setModelModalOpen(false);
          fetchData();
        } else {
          showNotification('error', data.error || 'Failed to update vehicle model.');
        }
      } else {
        const res = await fetch('/api/models', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(modelFormData),
        });
        const data = await res.json();
        if (data.success) {
          showNotification('success', 'New vehicle model registered.');
          setModelModalOpen(false);
          fetchData();
        } else {
          showNotification('error', data.error || 'Failed to create model.');
        }
      }
    } catch (err) {
      console.error(err);
      showNotification('error', 'Error saving vehicle model.');
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteModel = (id: string, name: string) => {
    setConfirmDialog({
      isOpen: true,
      title: 'Remove Vehicle Model',
      message: (
        <span>
          Are you sure you want to remove{' '}
          <strong className="text-white font-bold">&quot;{name}&quot;</strong> from the vehicle directory? Customers will no longer see this model in &quot;Shop by Model&quot;.
        </span>
      ),
      confirmLabel: 'Remove Model',
      cancelLabel: 'Cancel',
      type: 'danger',
      onConfirm: async () => {
        setActionLoading(true);
        try {
          const res = await fetch(`/api/models/${id}`, { method: 'DELETE' });
          const data = await res.json();
          if (data.success) {
            showNotification('success', 'Vehicle model removed.');
            setModels((prev) => prev.filter((m) => m._id !== id));
          } else {
            showNotification('error', data.error || 'Failed to remove model.');
          }
        } catch (err) {
          console.error(err);
        } finally {
          setActionLoading(false);
          setConfirmDialog((prev) => ({ ...prev, isOpen: false }));
        }
      },
    });
  };

  // --- INQUIRY ACTIONS ---
  const handleUpdateInquiryStatus = async (
    id: string,
    status: 'new' | 'contacted' | 'resolved'
  ) => {
    try {
      const res = await fetch(`/api/inquiries/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      const data = await res.json();
      if (data.success) {
        setInquiries(
          inquiries.map((inq) => (inq._id === id ? { ...inq, status } : inq))
        );
        showNotification('success', `Inquiry status set to "${status}".`);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteInquiry = (id: string) => {
    setConfirmDialog({
      isOpen: true,
      title: 'Delete Customer Inquiry',
      message: 'Are you sure you want to permanently delete this customer inquiry record?',
      confirmLabel: 'Delete Record',
      cancelLabel: 'Cancel',
      type: 'danger',
      onConfirm: async () => {
        setActionLoading(true);
        try {
          const res = await fetch(`/api/inquiries/${id}`, { method: 'DELETE' });
          const data = await res.json();
          if (data.success) {
            setInquiries((prev) => prev.filter((inq) => inq._id !== id));
            showNotification('success', 'Inquiry deleted.');
          }
        } catch (err) {
          console.error(err);
        } finally {
          setActionLoading(false);
          setConfirmDialog((prev) => ({ ...prev, isOpen: false }));
        }
      },
    });
  };

  // Filtered Parts
  const filteredParts = parts.filter((part) => {
    if (partsBrandFilter !== 'all' && part.brand.toLowerCase() !== partsBrandFilter.toLowerCase()) {
      return false;
    }
    if (partsCategoryFilter !== 'all' && part.category !== partsCategoryFilter) {
      return false;
    }
    if (partsSearch.trim()) {
      const q = partsSearch.toLowerCase();
      const matchName = part.name.toLowerCase().includes(q);
      const matchOEM = part.partNumber ? part.partNumber.toLowerCase().includes(q) : false;
      const matchVehicles = part.vehicleModels?.some((v) => v.toLowerCase().includes(q));
      if (!matchName && !matchOEM && !matchVehicles) return false;
    }
    return true;
  });

  // Filtered Inquiries
  const filteredInquiries = inquiries.filter((inq) => {
    if (inquiryStatusFilter !== 'all' && inq.status !== inquiryStatusFilter) return false;
    return true;
  });

  // Key stats
  const totalPartsCount = parts.length;
  const inStockCount = parts.filter((p) => p.stock > 0).length;
  const outOfStockCount = parts.filter((p) => p.stock <= 0).length;
  const newInquiriesCount = inquiries.filter((i) => i.status === 'new').length;
  // First load: nothing fetched yet, so show the loader instead of empty tables
  const isInitialDataLoading =
    loading && parts.length === 0 && models.length === 0 && inquiries.length === 0;

  // 1. Initial Loading Screen
  if (isAuthenticated === null) {
    return (
      <div className="min-h-screen bg-[#0E1116]">
        <PageLoader dark label="Loading portal" className="min-h-screen" />
      </div>
    );
  }

  // 2. Dedicated Admin Login Screen (if not authenticated)
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#0B0D11] bg-tech-grid flex items-center justify-center p-4 font-sans text-gray-100">
        <div className="w-full max-w-md bg-[#161B22] border border-gray-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
          {/* Ambient Top Glow */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-[#E51D24]/15 rounded-full blur-3xl pointer-events-none" />

          {/* Logo & Header */}
          <div className="text-center space-y-2 pb-6 border-b border-gray-800">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#E51D24] text-white font-black text-xl shadow-lg shadow-red-900/40 mb-1">
              JMS
            </div>
            <h1 className="text-xl font-bold text-white tracking-tight">
              Janatha Motors Control Center
            </h1>
            <p className="text-xs text-gray-400">
              Authorized Store Administration & Logistics Access
            </p>
          </div>

          {/* Error Message */}
          {loginError && (
            <div className="mt-4 p-3 rounded-xl bg-red-950/80 border border-red-800/80 text-red-300 text-xs font-semibold flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-red-400 flex-shrink-0" />
              <span>{loginError}</span>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleLogin} className="mt-6 space-y-4 text-xs">
            <div>
              <label className="block text-gray-300 font-bold mb-1.5 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-gray-400" />
                <span>Username</span>
              </label>
              <input
                type="text"
                required
                value={loginUsername}
                autoComplete="username"
                onChange={(e) => setLoginUsername(e.target.value)}
                placeholder="admin"
                className="w-full p-3 rounded-xl bg-gray-900 border border-gray-700 text-white focus:outline-none focus:border-[#E51D24] transition-colors"
              />
            </div>

            <div>
              <label className="block text-gray-300 font-bold mb-1.5 flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-gray-400" />
                <span>Password</span>
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={loginPassword}
                  autoComplete="current-password"
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full p-3 pr-10 rounded-xl bg-gray-900 border border-gray-700 text-white focus:outline-none focus:border-[#E51D24] transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-gray-400 hover:text-gray-200"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-gray-900/80 border border-gray-800 text-[11px] text-gray-400 flex items-center justify-between">
              <span className="font-mono">Default Credentials:</span>
              <span className="font-mono text-gray-200 bg-gray-800 px-2 py-0.5 rounded">
                admin / janatha2024
              </span>
            </div>

            <button
              type="submit"
              disabled={loginLoading}
              className="w-full py-3 px-4 rounded-xl bg-[#E51D24] hover:bg-[#C8141A] text-white font-bold text-xs transition-all shadow-lg shadow-red-900/40 flex items-center justify-center gap-2 disabled:opacity-50 active:scale-98"
            >
              {loginLoading ? (
                <>
                  <WheelSpinner size={18} className="text-white" />
                  <span>Verifying Credentials...</span>
                </>
              ) : (
                <>
                  <KeyRound className="w-4 h-4" />
                  <span>Enter Control Portal</span>
                </>
              )}
            </button>
            <RecaptchaNotice className="text-center !text-gray-500" />
          </form>

          {/* Footer Back Link */}
          <div className="mt-6 pt-4 border-t border-gray-800 text-center">
            <Link
              href="/"
              className="text-[11px] text-gray-400 hover:text-gray-200 transition-colors inline-flex items-center gap-1"
            >
              <span>← Return to Public Storefront</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // 3. Authenticated Admin Dashboard
  return (
    <div className="min-h-screen bg-[#0E1116] text-gray-100 flex flex-col font-sans">
      {/* Toast Notification */}
      {notification && (
        <div
          className={`fixed top-4 right-4 z-50 px-4 py-3 rounded-xl shadow-2xl border text-xs font-bold flex items-center gap-2 animate-slideDown ${
            notification.type === 'success'
              ? 'bg-emerald-950 border-emerald-700 text-emerald-300'
              : 'bg-red-950 border-red-700 text-red-300'
          }`}
        >
          {notification.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          ) : (
            <AlertCircle className="w-4 h-4 text-red-400" />
          )}
          <span>{notification.message}</span>
        </div>
      )}

      {/* Top Header Bar */}
      <header className="bg-[#161B22] border-b border-gray-800 px-4 sm:px-8 py-3.5 sticky top-0 z-30 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#E51D24] flex items-center justify-center text-white font-black text-sm shadow-md shadow-red-900/40">
            JMS
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-sm sm:text-base font-bold text-white tracking-tight">
                Janatha Motors Control Portal
              </h1>
              <span className="hidden sm:inline-block px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-gray-800 text-gray-300 border border-gray-700">
                v2.4
              </span>
            </div>
            <p className="text-[11px] text-gray-400 hidden sm:block">
              Store & Inventory Management Center
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Refresh Button */}
          <button
            onClick={fetchData}
            className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 text-gray-300 transition-colors"
            title="Refresh Data"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>

          {/* Link to Live Storefront */}
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-800 hover:bg-gray-700 text-gray-200 text-xs font-semibold border border-gray-700 transition-colors"
          >
            <span>Storefront</span>
            <ExternalLink className="w-3.5 h-3.5 text-gray-400" />
          </Link>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-950/80 hover:bg-red-900 border border-red-800 text-red-300 text-xs font-semibold transition-colors"
            title="Sign out of management portal"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </header>

      {/* Navigation Sub-Tabs */}
      <div className="bg-[#161B22] border-b border-gray-800 px-3 sm:px-8">
        <div className="flex items-center space-x-1 sm:space-x-2 overflow-x-auto py-2 no-scrollbar scroll-smooth">
          {[
            { id: 'overview', label: 'Dashboard Overview', icon: LayoutDashboard },
            { id: 'parts', label: `Parts Catalog (${totalPartsCount})`, icon: Package },
            { id: 'models', label: `Vehicle Models (${models.length})`, icon: Car },
            {
              id: 'inquiries',
              label: `Customer Inquiries ${newInquiriesCount > 0 ? `(${newInquiriesCount} New)` : ''}`,
              icon: MessageSquare,
              highlight: newInquiriesCount > 0,
            },
          ].map((tab) => {
            const IconComp = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-3 sm:px-3.5 py-2 rounded-lg text-xs font-bold tracking-wide transition-all whitespace-nowrap flex-shrink-0 ${
                  isActive
                    ? 'bg-[#E51D24] text-white shadow-sm shadow-red-900/30'
                    : tab.highlight
                    ? 'bg-red-950/70 text-red-300 border border-red-800/80 hover:bg-red-900/40'
                    : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800'
                }`}
              >
                <IconComp className="w-3.5 h-3.5 flex-shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-8">
        {isInitialDataLoading && (
          <PageLoader dark label="Loading portal data" className="min-h-[60vh]" />
        )}

        {/* ================= TAB 1: OVERVIEW ================= */}
        {!isInitialDataLoading && activeTab === 'overview' && (
          <div className="space-y-8 animate-fadeIn">
            {/* KPI Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              <div className="p-5 rounded-2xl bg-[#161B22] border border-gray-800 space-y-2">
                <div className="flex items-center justify-between text-gray-400 text-xs">
                  <span>Total Genuine Parts</span>
                  <Package className="w-4 h-4 text-[#E51D24]" />
                </div>
                <div className="text-3xl font-black text-white">{totalPartsCount}</div>
                <div className="text-[11px] text-gray-400 font-mono">
                  {inStockCount} In Stock • {outOfStockCount} On Request
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#161B22] border border-gray-800 space-y-2">
                <div className="flex items-center justify-between text-gray-400 text-xs">
                  <span>Vehicle Models Registered</span>
                  <Car className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="text-3xl font-black text-white">{models.length}</div>
                <div className="text-[11px] text-gray-400 font-mono">
                  Perodua & Proton Coverage
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#161B22] border border-gray-800 space-y-2">
                <div className="flex items-center justify-between text-gray-400 text-xs">
                  <span>Pending Customer Inquiries</span>
                  <MessageSquare className="w-4 h-4 text-amber-400" />
                </div>
                <div className="text-3xl font-black text-amber-400">{newInquiriesCount}</div>
                <div className="text-[11px] text-gray-400 font-mono">
                  {inquiries.length} total customer requests
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#161B22] border border-gray-800 space-y-2">
                <div className="flex items-center justify-between text-gray-400 text-xs">
                  <span>Quick Actions</span>
                  <Sliders className="w-4 h-4 text-blue-400" />
                </div>
                <div className="flex flex-col gap-1.5 pt-1">
                  <button
                    onClick={handleOpenAddPart}
                    className="w-full py-1.5 px-2.5 rounded-lg bg-[#E51D24] hover:bg-[#C8141A] text-white text-[11px] font-bold transition-all flex items-center justify-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add New Part</span>
                  </button>
                  <button
                    onClick={handleOpenAddModel}
                    className="w-full py-1.5 px-2.5 rounded-lg bg-gray-800 hover:bg-gray-700 text-gray-200 text-[11px] font-bold transition-all flex items-center justify-center gap-1 border border-gray-700"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Vehicle Model</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Recent Inquiries Quick Feed */}
            <div className="p-6 rounded-2xl bg-[#161B22] border border-gray-800 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-[#E51D24]" />
                    <span>Recent Customer Chassis & Part Inquiries</span>
                  </h3>
                  <p className="text-xs text-gray-400 mt-0.5">
                    Live requests submitted through store fitment forms
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab('inquiries')}
                  className="text-xs font-bold text-[#E51D24] hover:underline"
                >
                  View All ({inquiries.length}) →
                </button>
              </div>

              {inquiries.length === 0 ? (
                <div className="text-center py-8 text-gray-500 text-xs">
                  No inquiries received yet.
                </div>
              ) : (
                <div className="space-y-2.5">
                  {inquiries.slice(0, 4).map((inq) => (
                    <div
                      key={inq._id}
                      className="p-4 rounded-xl bg-gray-900/60 border border-gray-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <strong className="text-white font-bold">{inq.name}</strong>
                          <span className="text-gray-400 font-mono">📱 {inq.phone}</span>
                          <span className="text-gray-500 font-mono text-[10px]">
                            {formatLkDateTime(inq.createdAt)}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase ${
                              inq.status === 'new'
                                ? 'bg-amber-950 text-amber-300 border border-amber-800'
                                : inq.status === 'contacted'
                                ? 'bg-blue-950 text-blue-300 border border-blue-800'
                                : 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                            }`}
                          >
                            {inq.status}
                          </span>
                        </div>
                        <p className="text-gray-300">
                          Part: <strong className="text-white">{inq.partRequired}</strong> for{' '}
                          <span className="text-red-400">
                            {inq.vehicleMake} {inq.vehicleModel} {inq.year ? `(${inq.year})` : ''}
                          </span>
                          {inq.chassisNumber && (
                            <span className="ml-2 text-gray-400 font-mono text-[11px]">
                              Chassis: {inq.chassisNumber}
                            </span>
                          )}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <a
                          href={`https://wa.me/${inq.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                            `Hi ${inq.name}, this is Janatha Motors regarding your inquiry for ${inq.partRequired} (${inq.vehicleMake} ${inq.vehicleModel}). We have genuine stock available.`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1.5 rounded-lg bg-[#25D366] hover:bg-[#20bd5a] text-white text-[11px] font-bold flex items-center gap-1.5"
                        >
                          <WhatsAppIcon className="w-3 h-3" />
                          <span>WhatsApp Reply</span>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ================= TAB 2: PARTS & INVENTORY ================= */}
        {!isInitialDataLoading && activeTab === 'parts' && (
          <div className="space-y-6 animate-fadeIn">
            {/* Header & Controls */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                  Genuine Spare Parts Inventory
                </h2>
                <p className="text-xs text-gray-400">
                  Manage components, stock availability, part numbers, and featured status.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleOpenAddPart}
                  className="px-4 py-2 rounded-xl bg-[#E51D24] hover:bg-[#C8141A] text-white text-xs font-bold transition-all shadow-md shadow-red-900/30 flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add New Part</span>
                </button>
              </div>
            </div>

            {/* Filter Bar */}
            <div className="p-4 rounded-2xl bg-[#161B22] border border-gray-800 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                <input
                  type="text"
                  placeholder="Search name, part #, or model..."
                  value={partsSearch}
                  onChange={(e) => setPartsSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 rounded-lg bg-gray-900 border border-gray-700 text-xs text-white focus:outline-none focus:border-[#E51D24]"
                />
              </div>

              <div>
                <select
                  value={partsBrandFilter}
                  onChange={(e) => setPartsBrandFilter(e.target.value)}
                  className="w-full p-2 rounded-lg bg-gray-900 border border-gray-700 text-xs text-white focus:outline-none focus:border-[#E51D24]"
                >
                  <option value="all">All Vehicle Brands</option>
                  <option value="Perodua">Perodua Only</option>
                  <option value="Proton">Proton Only</option>
                  <option value="Toyota">Toyota</option>
                  <option value="Daihatsu">Daihatsu</option>
                </select>
              </div>

              <div>
                <select
                  value={partsCategoryFilter}
                  onChange={(e) => setPartsCategoryFilter(e.target.value)}
                  className="w-full p-2 rounded-lg bg-gray-900 border border-gray-700 text-xs text-white focus:outline-none focus:border-[#E51D24]"
                >
                  <option value="all">All Component Categories</option>
                  {categoriesList.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Parts Table */}
            <div className="rounded-2xl bg-[#161B22] border border-gray-800 overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-gray-900/80 text-gray-400 uppercase font-mono text-[10px] border-b border-gray-800">
                    <tr>
                      <th className="py-3.5 px-4">Component</th>
                      <th className="py-3.5 px-4">Brand / Models</th>
                      <th className="py-3.5 px-4">Category</th>
                      <th className="py-3.5 px-4 text-center">Visibility</th>
                      <th className="py-3.5 px-4 text-center">Availability Status</th>
                      <th className="py-3.5 px-4 text-center">Featured</th>
                      <th className="py-3.5 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-800">
                    {filteredParts.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="py-8 text-center text-gray-500">
                          No components found matching your search.
                        </td>
                      </tr>
                    ) : (
                      filteredParts.map((part) => (
                        <tr key={part._id} className="hover:bg-gray-900/40 transition-colors">
                          {/* Part Name & Part Number */}
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-3">
                              <img
                                src={part.image}
                                alt={part.name}
                                className="w-10 h-10 rounded-lg object-cover bg-gray-800 flex-shrink-0"
                              />
                              <div>
                                <div className="font-bold text-white line-clamp-1">
                                  {part.name}
                                </div>
                                <div className="text-[10px] font-mono text-[#E51D24]">
                                  {part.partNumber ? `Part #: ${part.partNumber}` : <span className="text-gray-500">No part #</span>}
                                </div>
                              </div>
                            </div>
                          </td>

                          {/* Brand & Vehicles */}
                          <td className="py-3 px-4">
                            <span
                              className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold ${
                                part.brand === 'Perodua'
                                  ? 'bg-red-950 text-red-300 border border-red-800'
                                  : 'bg-slate-800 text-slate-200 border border-slate-700'
                              }`}
                            >
                              {part.brand}
                            </span>
                            <div className="text-[10px] text-gray-400 mt-0.5 line-clamp-1">
                              {part.vehicleModels?.join(', ')}
                            </div>
                          </td>

                          {/* Category */}
                          <td className="py-3 px-4 text-gray-300">{part.category}</td>

                          {/* Visibility Quick Toggle */}
                          <td className="py-3 px-4 text-center">
                            <button
                              onClick={() => handleToggleVisibility(part)}
                              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold transition-all ${
                                part.isVisible !== false
                                  ? 'bg-blue-950 text-blue-300 border border-blue-800 hover:bg-blue-900'
                                  : 'bg-gray-800 text-gray-400 border border-gray-700 hover:bg-gray-750'
                              }`}
                              title="Click to toggle Visible / Hidden on public website"
                            >
                              {part.isVisible !== false ? (
                                <>
                                  <Eye className="w-3 h-3 text-blue-400" />
                                  <span>Visible</span>
                                </>
                              ) : (
                                <>
                                  <EyeOff className="w-3 h-3 text-gray-400" />
                                  <span>Hidden</span>
                                </>
                              )}
                            </button>
                          </td>

                          {/* In Stock / Out of Stock Quick Toggle */}
                          <td className="py-3 px-4 text-center">
                            <button
                              onClick={() => handleToggleStock(part)}
                              className={`px-2.5 py-1 rounded-full text-[10px] font-bold transition-all ${
                                part.stock > 0
                                  ? 'bg-emerald-950 text-emerald-300 border border-emerald-800 hover:bg-emerald-900'
                                  : 'bg-rose-950 text-rose-300 border border-rose-800 hover:bg-rose-900'
                              }`}
                              title="Click to toggle In Stock / Out of Stock"
                            >
                              {part.stock > 0 ? '● In Stock' : '○ Out of Stock'}
                            </button>
                          </td>

                          {/* Featured Toggle */}
                          <td className="py-3 px-4 text-center">
                            <button
                              onClick={() => handleToggleFeatured(part)}
                              className={`p-1.5 rounded-lg transition-colors ${
                                part.isFeatured
                                  ? 'text-amber-400 hover:text-amber-300 bg-amber-950/40'
                                  : 'text-gray-600 hover:text-gray-400'
                              }`}
                              title="Toggle Homepage Featured"
                            >
                              <Star className="w-4 h-4 fill-current" />
                            </button>
                          </td>

                          {/* Actions */}
                          <td className="py-3 px-4 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                onClick={() => handleOpenEditPart(part)}
                                className="p-1.5 rounded bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white transition-colors"
                                title="Edit Component"
                              >
                                <Edit2 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleDeletePart(part._id, part.name)}
                                className="p-1.5 rounded bg-red-950/60 hover:bg-red-900 text-red-400 hover:text-red-200 transition-colors"
                                title="Delete Component"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ================= TAB 3: VEHICLE MODELS ================= */}
        {!isInitialDataLoading && activeTab === 'models' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                  Perodua & Proton Vehicle Models
                </h2>
                <p className="text-xs text-gray-400">
                  Manage the models displayed across &quot;Shop by Model&quot; image carousel and directories.
                </p>
              </div>

              <button
                onClick={handleOpenAddModel}
                className="px-4 py-2 rounded-xl bg-[#E51D24] hover:bg-[#C8141A] text-white text-xs font-bold transition-all shadow-md shadow-red-900/30 flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Add Vehicle Model</span>
              </button>
            </div>

            {/* Models Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {models.map((model) => (
                <div
                  key={model._id}
                  className="rounded-2xl bg-[#161B22] border border-gray-800 overflow-hidden shadow-lg flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-44 bg-gray-900 overflow-hidden">
                      {model.image ? (
                        <img
                          src={model.image}
                          alt={model.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-600">
                          <Car className="w-12 h-12" />
                        </div>
                      )}
                      <span
                        className={`absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded text-[10px] font-bold uppercase ${
                          model.brand === 'Perodua'
                            ? 'bg-[#E51D24] text-white'
                            : 'bg-slate-900 text-white'
                        }`}
                      >
                        {model.brand}
                      </span>

                      {/* Visibility Quick Toggle Badge */}
                      <div className="absolute top-2.5 right-2.5">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleToggleModelVisibility(model);
                          }}
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold backdrop-blur-md shadow-md transition-all ${
                            model.isVisible !== false
                              ? 'bg-blue-950/95 text-blue-300 border border-blue-700 hover:bg-blue-900'
                              : 'bg-gray-900/95 text-gray-400 border border-gray-700 hover:bg-gray-800'
                          }`}
                          title="Click to toggle Model Visible / Hidden on public website"
                        >
                          {model.isVisible !== false ? (
                            <>
                              <Eye className="w-3 h-3 text-blue-400" />
                              <span>Visible</span>
                            </>
                          ) : (
                            <>
                              <EyeOff className="w-3 h-3 text-gray-400" />
                              <span>Hidden</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="p-5 space-y-2">
                      <div className="flex items-center justify-between">
                        <h3 className="text-base font-bold text-white">{model.name}</h3>
                        <span className="text-[10px] font-mono text-gray-400 bg-gray-800 px-2 py-0.5 rounded">
                          {model.generationYears}
                        </span>
                      </div>
                      <p className="text-xs text-gray-400 leading-relaxed">
                        {model.description || 'Genuine factory components available.'}
                      </p>
                    </div>
                  </div>

                  <div className="p-4 bg-gray-900/60 border-t border-gray-800 flex items-center justify-between">
                    <span className="text-[11px] text-gray-500 font-mono">
                      Slug: /{model.slug}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => handleToggleModelVisibility(model)}
                        className={`p-1.5 rounded transition-colors ${
                          model.isVisible !== false
                            ? 'bg-blue-950/60 hover:bg-blue-900 text-blue-400'
                            : 'bg-gray-800 hover:bg-gray-700 text-gray-400'
                        }`}
                        title={model.isVisible !== false ? 'Model is Visible' : 'Model is Hidden'}
                      >
                        {model.isVisible !== false ? (
                          <Eye className="w-3.5 h-3.5" />
                        ) : (
                          <EyeOff className="w-3.5 h-3.5" />
                        )}
                      </button>
                      <button
                        onClick={() => handleOpenEditModel(model)}
                        className="p-1.5 rounded bg-gray-800 hover:bg-gray-700 text-gray-300"
                        title="Edit Model"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteModel(model._id, model.name)}
                        className="p-1.5 rounded bg-red-950/60 hover:bg-red-900 text-red-400"
                        title="Delete Model"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= TAB 4: CUSTOMER INQUIRIES ================= */}
        {!isInitialDataLoading && activeTab === 'inquiries' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                  Customer Chassis & Part Inquiries ({inquiries.length})
                </h2>
                <p className="text-xs text-gray-400">
                  Review customer requests, update follow-up status, and directly respond via WhatsApp.
                </p>
              </div>

              {/* Status Filter */}
              <div className="flex items-center gap-2 bg-gray-900 p-1 rounded-xl border border-gray-800">
                {(['all', 'new', 'contacted', 'resolved'] as const).map((st) => (
                  <button
                    key={st}
                    onClick={() => setInquiryStatusFilter(st)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition-colors ${
                      inquiryStatusFilter === st
                        ? 'bg-[#E51D24] text-white'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    {st === 'all' ? 'All Inquiries' : st}
                  </button>
                ))}
              </div>
            </div>

            {filteredInquiries.length === 0 ? (
              <div className="p-12 rounded-2xl bg-[#161B22] border border-gray-800 text-center text-gray-500 text-xs">
                No inquiries found matching &quot;{inquiryStatusFilter}&quot;.
              </div>
            ) : (
              <div className="space-y-3">
                {filteredInquiries.map((inq) => (
                  <div
                    key={inq._id}
                    className="p-5 rounded-2xl bg-[#161B22] border border-gray-800 space-y-3 hover:border-gray-700 transition-colors"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-gray-800 text-xs">
                      <div className="flex items-center gap-2">
                        <strong className="text-sm font-bold text-white">{inq.name}</strong>
                        <span className="text-gray-400 font-mono">📱 {inq.phone}</span>
                        <span className="text-gray-500 font-mono text-[10px]">
                          {formatLkDateTime(inq.createdAt)}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase ${
                            inq.status === 'new'
                              ? 'bg-amber-950 text-amber-300 border border-amber-800'
                              : inq.status === 'contacted'
                              ? 'bg-blue-950 text-blue-300 border border-blue-800'
                              : 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                          }`}
                        >
                          {inq.status}
                        </span>
                      </div>

                      {/* Status select dropdown */}
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] text-gray-400">Status:</span>
                        <select
                          value={inq.status}
                          onChange={(e) =>
                            handleUpdateInquiryStatus(inq._id, e.target.value as any)
                          }
                          className={`p-1.5 rounded-lg text-[11px] font-bold bg-gray-900 border focus:outline-none ${
                            inq.status === 'new'
                              ? 'text-amber-300 border-amber-800'
                              : inq.status === 'contacted'
                              ? 'text-blue-300 border-blue-800'
                              : 'text-emerald-300 border-emerald-800'
                          }`}
                        >
                          <option value="new">● New (Pending)</option>
                          <option value="contacted">● Contacted</option>
                          <option value="resolved">● Resolved</option>
                        </select>

                        <button
                          onClick={() => handleDeleteInquiry(inq._id)}
                          className="p-1.5 rounded bg-gray-800 hover:bg-red-950 text-gray-400 hover:text-red-400 transition-colors"
                          title="Delete Inquiry"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                      <div>
                        <span className="text-gray-500 block text-[10px]">Requested Component</span>
                        <span className="text-white font-bold">{inq.partRequired}</span>
                      </div>
                      <div>
                        <span className="text-gray-500 block text-[10px]">Vehicle Fitment</span>
                        <span className="text-red-400 font-semibold">
                          {inq.vehicleMake} {inq.vehicleModel} {inq.year ? `(${inq.year})` : ''}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500 block text-[10px]">Chassis / Frame Number</span>
                        <span className="text-gray-300 font-mono">
                          {inq.chassisNumber || 'Not provided'}
                        </span>
                      </div>
                    </div>

                    {inq.message && (
                      <div className="p-2.5 rounded-lg bg-gray-900 text-gray-300 text-xs italic">
                        &quot;{inq.message}&quot;
                      </div>
                    )}

                    <div className="pt-1 flex items-center justify-end">
                      <a
                        href={`https://wa.me/${inq.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                          `Hi ${inq.name}, this is Janatha Motors regarding your inquiry for ${inq.partRequired} (${inq.vehicleMake} ${inq.vehicleModel}${inq.chassisNumber ? `, Chassis: ${inq.chassisNumber}` : ''}). We have checked our stock and have genuine parts available.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm"
                      >
                        <WhatsAppIcon className="w-3.5 h-3.5" />
                        <span>Direct WhatsApp Customer</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </main>

      {/* --- MODAL: ADD / EDIT PART --- */}
      {partModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-hidden">
          <div className="relative w-full max-w-xl bg-[#161B22] border border-gray-800 rounded-2xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden animate-scaleUp">
            {/* Sticky Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800 bg-[#161B22] shrink-0">
              <h3 className="text-base font-bold text-white">
                {editingPart ? 'Edit Genuine Component' : 'Add New Genuine Component'}
              </h3>
              <button
                onClick={() => setPartModalOpen(false)}
                className="text-gray-400 hover:text-white p-1 rounded-lg hover:bg-gray-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSavePart} className="flex flex-col flex-1 overflow-hidden min-h-0">
              {/* Scrollable Form Body */}
              <div className="p-6 space-y-4 text-xs overflow-y-auto flex-1">
                <div>
                  <label className="block text-gray-300 font-bold mb-1">
                    Component Name *
                  </label>
                  <input
                  type="text"
                  required
                  placeholder="e.g. Engine Valve Cover Gasket"
                  value={partFormData.name}
                  onChange={(e) =>
                    setPartFormData({ ...partFormData, name: e.target.value })
                  }
                  className="w-full p-2.5 rounded-lg bg-gray-900 border border-gray-700 text-white focus:outline-none focus:border-[#E51D24]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-300 font-bold mb-1">
                    Part Number <span className="text-gray-500 font-normal text-xs">(Optional)</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 11213-97202 (optional)"
                    value={partFormData.partNumber}
                    onChange={(e) =>
                      setPartFormData({ ...partFormData, partNumber: e.target.value })
                    }
                    className="w-full p-2.5 rounded-lg bg-gray-900 border border-gray-700 text-white font-mono focus:outline-none focus:border-[#E51D24]"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 font-bold mb-1">Brand *</label>
                  <select
                    value={partFormData.brand}
                    onChange={(e) =>
                      setPartFormData({ ...partFormData, brand: e.target.value as any })
                    }
                    className="w-full p-2.5 rounded-lg bg-gray-900 border border-gray-700 text-white focus:outline-none focus:border-[#E51D24]"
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
                  <label className="block text-gray-300 font-bold mb-1">Category *</label>
                  <select
                    value={partFormData.category}
                    onChange={(e) =>
                      setPartFormData({ ...partFormData, category: e.target.value })
                    }
                    className="w-full p-2.5 rounded-lg bg-gray-900 border border-gray-700 text-white focus:outline-none focus:border-[#E51D24]"
                  >
                    {categoriesList.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-gray-300 font-bold mb-1">
                    Stock Availability *
                  </label>
                  <select
                    value={partFormData.stock > 0 ? 'instock' : 'outofstock'}
                    onChange={(e) =>
                      setPartFormData({
                        ...partFormData,
                        stock: e.target.value === 'instock' ? 10 : 0,
                      })
                    }
                    className="w-full p-2.5 rounded-lg bg-gray-900 border border-gray-700 text-white focus:outline-none focus:border-[#E51D24]"
                  >
                    <option value="instock">In Stock (Available)</option>
                    <option value="outofstock">Out of Stock (On Request)</option>
                  </select>
                </div>
              </div>

              {/* COMPATIBLE VEHICLE MODELS MULTI-SELECT FROM DATABASE */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="block text-gray-300 font-bold">
                    Compatible Vehicle Models *{' '}
                    <span className="text-gray-400 font-normal text-[11px]">
                      ({partFormData.vehicleModels.split(',').map((s) => s.trim()).filter(Boolean).length} selected)
                    </span>
                  </label>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const matchingModels = models
                          .filter(
                            (m) =>
                              m.brand.toLowerCase() ===
                              partFormData.brand.toLowerCase()
                          )
                          .map((m) => m.name);
                        const toSelect =
                          matchingModels.length > 0
                            ? matchingModels
                            : models.map((m) => m.name);
                        setPartFormData({
                          ...partFormData,
                          vehicleModels: toSelect.join(', '),
                        });
                      }}
                      className="text-[11px] text-red-400 hover:text-red-300 hover:underline font-semibold"
                    >
                      Select All {partFormData.brand}
                    </button>
                    <span className="text-gray-600">•</span>
                    <button
                      type="button"
                      onClick={() =>
                        setPartFormData({ ...partFormData, vehicleModels: '' })
                      }
                      className="text-[11px] text-gray-400 hover:text-gray-300 hover:underline"
                    >
                      Clear
                    </button>
                  </div>
                </div>

                {/* Selected Badges (Removable) */}
                {partFormData.vehicleModels
                  .split(',')
                  .map((s) => s.trim())
                  .filter(Boolean).length > 0 && (
                  <div className="flex flex-wrap gap-1.5 p-2 bg-gray-950/70 rounded-lg border border-gray-800 max-h-24 overflow-y-auto">
                    {partFormData.vehicleModels
                      .split(',')
                      .map((s) => s.trim())
                      .filter(Boolean)
                      .map((m) => (
                        <span
                          key={m}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-bold bg-[#E51D24] text-white shadow-xs"
                        >
                          {m}
                          <button
                            type="button"
                            onClick={() => {
                              const remaining = partFormData.vehicleModels
                                .split(',')
                                .map((s) => s.trim())
                                .filter(
                                  (s) =>
                                    Boolean(s) &&
                                    s.toLowerCase() !== m.toLowerCase()
                                );
                              setPartFormData({
                                ...partFormData,
                                vehicleModels: remaining.join(', '),
                              });
                            }}
                            className="hover:bg-black/30 rounded p-0.5 transition-colors"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      ))}
                  </div>
                )}

                {/* Model Selection Pills Loaded from DB */}
                <div className="p-3 bg-gray-900/90 rounded-xl border border-gray-800 space-y-2">
                  <div className="text-[11px] text-gray-400 font-medium flex items-center justify-between">
                    <span>Click models loaded from Database:</span>
                    <span className="text-[10px] text-gray-500 font-mono">
                      {models.filter((m) => m.brand.toLowerCase() === partFormData.brand.toLowerCase()).length} DB Models
                    </span>
                  </div>
                  
                  {models.filter((m) => m.brand.toLowerCase() === partFormData.brand.toLowerCase()).length === 0 ? (
                    <div className="text-xs text-gray-500 italic py-2">
                      No {partFormData.brand} vehicle models in database yet. Add one below or in the Vehicle Models tab.
                    </div>
                  ) : (
                    <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto pr-1">
                      {models
                        .filter(
                          (m) =>
                            m.brand.toLowerCase() ===
                            partFormData.brand.toLowerCase()
                        )
                        .map((model) => {
                          const selectedList = partFormData.vehicleModels
                            .split(',')
                            .map((s) => s.trim())
                            .filter(Boolean);
                          const isSelected = selectedList.some(
                            (s) => s.toLowerCase() === model.name.toLowerCase()
                          );

                          return (
                            <button
                              key={model._id || model.name}
                              type="button"
                              onClick={() => {
                                let updated: string[];
                                if (isSelected) {
                                  updated = selectedList.filter(
                                    (s) =>
                                      s.toLowerCase() !==
                                      model.name.toLowerCase()
                                  );
                                } else {
                                  updated = [...selectedList, model.name];
                                }
                                setPartFormData({
                                  ...partFormData,
                                  vehicleModels: updated.join(', '),
                                });
                              }}
                              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all border ${
                                isSelected
                                  ? 'bg-[#E51D24] border-[#E51D24] text-white shadow-xs'
                                  : 'bg-gray-800/90 hover:bg-gray-750 border-gray-700 text-gray-300 hover:text-white'
                              }`}
                            >
                              {isSelected ? (
                                <Check className="w-3 h-3 text-white" />
                              ) : (
                                <span className="w-1.5 h-1.5 rounded-full bg-gray-600" />
                              )}
                              <span>{model.name}</span>
                            </button>
                          );
                        })}
                    </div>
                  )}
                </div>

                {/* Add Custom Model Option */}
                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="text"
                    placeholder="Add other custom model..."
                    value={customModelInput}
                    onChange={(e) => setCustomModelInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        if (customModelInput.trim()) {
                          const val = customModelInput.trim();
                          const list = partFormData.vehicleModels
                            .split(',')
                            .map((s) => s.trim())
                            .filter(Boolean);
                          if (
                            !list.some(
                              (s) => s.toLowerCase() === val.toLowerCase()
                            )
                          ) {
                            setPartFormData({
                              ...partFormData,
                              vehicleModels: [...list, val].join(', '),
                            });
                          }
                          setCustomModelInput('');
                        }
                      }
                    }}
                    className="flex-1 p-2 rounded-lg bg-gray-900 border border-gray-700 text-white text-xs focus:outline-none focus:border-[#E51D24]"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (customModelInput.trim()) {
                        const val = customModelInput.trim();
                        const list = partFormData.vehicleModels
                          .split(',')
                          .map((s) => s.trim())
                          .filter(Boolean);
                        if (
                          !list.some(
                            (s) => s.toLowerCase() === val.toLowerCase()
                          )
                        ) {
                          setPartFormData({
                            ...partFormData,
                            vehicleModels: [...list, val].join(', '),
                          });
                        }
                        setCustomModelInput('');
                      }
                    }}
                    className="px-3 py-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 text-white rounded-lg text-xs font-bold transition-colors"
                  >
                    + Add Model
                  </button>
                </div>

                {/* Hidden required check for HTML form validity */}
                <input
                  type="text"
                  required
                  value={partFormData.vehicleModels}
                  onChange={() => {}}
                  className="sr-only"
                  tabIndex={-1}
                />
              </div>

              <div className="space-y-2">
                <label className="block text-gray-300 font-bold mb-1">
                  Component Image *
                </label>

                {/* Live Preview if image exists */}
                {partFormData.image && (
                  <div className="relative w-full h-36 rounded-xl overflow-hidden bg-gray-950 border border-gray-700 flex items-center justify-center group p-2">
                    <img
                      src={partFormData.image}
                      alt={partFormData.name || 'Component Preview'}
                      className="w-full h-full object-contain"
                      onError={(e) => {
                        (e.target as HTMLElement).style.display = 'none';
                      }}
                    />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => setPartFormData({ ...partFormData, image: '' })}
                        className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-bold transition-colors flex items-center gap-1 shadow-lg"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Remove Image
                      </button>
                    </div>
                  </div>
                )}

                {/* File Upload Button */}
                <div className="flex items-center gap-2">
                  <label className="flex-1 flex items-center justify-center gap-2 p-2.5 rounded-lg bg-gray-800 hover:bg-gray-700 border border-dashed border-gray-600 hover:border-gray-500 text-white font-medium cursor-pointer transition-all">
                    {uploadingImage === 'part' ? (
                      <>
                        <WheelSpinner size={18} className="text-gray-200" />
                        <span className="text-gray-300">Uploading Image...</span>
                      </>
                    ) : (
                      <>
                        <Upload className="w-4 h-4 text-[#E51D24]" />
                        <span>Upload from Device</span>
                      </>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleFileUpload(e, 'part')}
                      disabled={uploadingImage === 'part'}
                    />
                  </label>
                </div>

                {/* Direct URL input fallback */}
                <div>
                  <div className="text-[11px] text-gray-400 mb-1">Or paste Image URL:</div>
                  <input
                    type="text"
                    required
                    placeholder="https://... or uploaded image path"
                    value={partFormData.image}
                    onChange={(e) =>
                      setPartFormData({ ...partFormData, image: e.target.value })
                    }
                    className="w-full p-2.5 rounded-lg bg-gray-900 border border-gray-700 text-white text-xs focus:outline-none focus:border-[#E51D24]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-300 font-bold mb-1">Description</label>
                <textarea
                  rows={2}
                  placeholder="Optional component description, fitting notes, or specifications..."
                  value={partFormData.description}
                  onChange={(e) =>
                    setPartFormData({ ...partFormData, description: e.target.value })
                  }
                  className="w-full p-2.5 rounded-lg bg-gray-900 border border-gray-700 text-white focus:outline-none focus:border-[#E51D24]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-1">
                <label className="flex items-center gap-2 text-gray-300 font-bold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={partFormData.isVisible}
                    onChange={(e) =>
                      setPartFormData({ ...partFormData, isVisible: e.target.checked })
                    }
                    className="w-4 h-4 rounded text-[#E51D24] bg-gray-900 border-gray-700"
                  />
                  <span>Visible on Public Website</span>
                </label>

                <label className="flex items-center gap-2 text-gray-300 font-bold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={partFormData.isFeatured}
                    onChange={(e) =>
                      setPartFormData({ ...partFormData, isFeatured: e.target.checked })
                    }
                    className="w-4 h-4 rounded text-[#E51D24] bg-gray-900 border-gray-700"
                  />
                  <span>Feature on Homepage</span>
                </label>
              </div>

              </div>

              {/* Sticky Footer */}
              <div className="px-6 py-3.5 flex items-center justify-end gap-2 border-t border-gray-800 bg-[#161B22] shrink-0 rounded-b-2xl">
                <button
                  type="button"
                  onClick={() => setPartModalOpen(false)}
                  className="px-4 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 text-gray-300 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={actionLoading}
                  className="px-5 py-2 rounded-lg bg-[#E51D24] hover:bg-[#C8141A] text-white font-bold transition-colors shadow-md inline-flex items-center gap-2 disabled:opacity-70"
                >
                  {actionLoading && <WheelSpinner size={16} className="text-white" />}
                  {actionLoading ? 'Saving...' : 'Save Component'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --- MODAL: ADD / EDIT VEHICLE MODEL --- */}
      {modelModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-hidden">
          <div className="relative w-full max-w-lg bg-[#161B22] border border-gray-800 rounded-2xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden animate-scaleUp">
            {/* Sticky Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800 bg-[#161B22] shrink-0">
              <h3 className="text-base font-bold text-white">
                {editingModel ? 'Edit Vehicle Model' : 'Add Vehicle Model'}
              </h3>
              <button
                onClick={() => setModelModalOpen(false)}
                className="text-gray-400 hover:text-white p-1 rounded-lg hover:bg-gray-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveModel} className="flex flex-col flex-1 overflow-hidden min-h-0">
              {/* Scrollable Form Body */}
              <div className="p-6 space-y-4 text-xs overflow-y-auto flex-1">
              <div>
                <label className="block text-gray-300 font-bold mb-1">
                  Model Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Axia, Saga, Bezza"
                  value={modelFormData.name}
                  onChange={(e) =>
                    setModelFormData({ ...modelFormData, name: e.target.value })
                  }
                  className="w-full p-2.5 rounded-lg bg-gray-900 border border-gray-700 text-white focus:outline-none focus:border-[#E51D24]"
                />
              </div>

              <div>
                <label className="block text-gray-300 font-bold mb-1">Brand *</label>
                <select
                  value={modelFormData.brand}
                  onChange={(e) =>
                    setModelFormData({ ...modelFormData, brand: e.target.value as any })
                  }
                  className="w-full p-2.5 rounded-lg bg-gray-900 border border-gray-700 text-white focus:outline-none focus:border-[#E51D24]"
                >
                  <option value="Perodua">Perodua</option>
                  <option value="Proton">Proton</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-300 font-bold mb-1">
                  Generation Years *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 2014 - 2023"
                  value={modelFormData.generationYears}
                  onChange={(e) =>
                    setModelFormData({
                      ...modelFormData,
                      generationYears: e.target.value,
                    })
                  }
                  className="w-full p-2.5 rounded-lg bg-gray-900 border border-gray-700 text-white focus:outline-none focus:border-[#E51D24]"
                />
              </div>

              <div>
                <label className="block text-gray-300 font-bold mb-1">
                  Engine / Spec Description
                </label>
                <input
                  type="text"
                  placeholder="e.g. 1.0L 1KR-VE Eco Engine"
                  value={modelFormData.description}
                  onChange={(e) =>
                    setModelFormData({
                      ...modelFormData,
                      description: e.target.value,
                    })
                  }
                  className="w-full p-2.5 rounded-lg bg-gray-900 border border-gray-700 text-white focus:outline-none focus:border-[#E51D24]"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-gray-300 font-bold mb-1">
                  Vehicle Model Image
                </label>

                {/* Live Preview if image exists */}
                {modelFormData.image && (
                  <div className="relative w-full h-36 rounded-xl overflow-hidden bg-gray-900 border border-gray-700 flex items-center justify-center group">
                    <img
                      src={modelFormData.image}
                      alt={modelFormData.name || 'Model Preview'}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => setModelFormData({ ...modelFormData, image: '' })}
                        className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-bold transition-colors flex items-center gap-1 shadow-lg"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Remove Image
                      </button>
                    </div>
                  </div>
                )}

                {/* File Upload Button */}
                <div className="flex items-center gap-2">
                  <label className="flex-1 flex items-center justify-center gap-2 p-2.5 rounded-lg bg-gray-800 hover:bg-gray-700 border border-dashed border-gray-600 hover:border-gray-500 text-white font-medium cursor-pointer transition-all">
                    {uploadingImage === 'model' ? (
                      <>
                        <WheelSpinner size={18} className="text-gray-200" />
                        <span className="text-gray-300">Uploading Image...</span>
                      </>
                    ) : (
                      <>
                        <Upload className="w-4 h-4 text-[#E51D24]" />
                        <span>Upload from Device</span>
                      </>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleFileUpload(e, 'model')}
                      disabled={uploadingImage === 'model'}
                    />
                  </label>
                </div>

                {/* Direct URL input fallback */}
                <div>
                  <div className="text-[11px] text-gray-400 mb-1">Or enter Image URL:</div>
                  <input
                    type="text"
                    placeholder="https://images.unsplash.com/... or uploaded image path"
                    value={modelFormData.image}
                    onChange={(e) =>
                      setModelFormData({ ...modelFormData, image: e.target.value })
                    }
                    className="w-full p-2.5 rounded-lg bg-gray-900 border border-gray-700 text-white text-xs focus:outline-none focus:border-[#E51D24]"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <label className="flex items-center gap-2 text-gray-300 font-bold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={modelFormData.isVisible}
                    onChange={(e) =>
                      setModelFormData({ ...modelFormData, isVisible: e.target.checked })
                    }
                    className="w-4 h-4 rounded text-[#E51D24] bg-gray-900 border-gray-700"
                  />
                  <span>Visible on Public Website (Live on Home & Shop by Model)</span>
                </label>
              </div>

              </div>

              {/* Sticky Footer */}
              <div className="px-6 py-3.5 flex items-center justify-end gap-2 border-t border-gray-800 bg-[#161B22] shrink-0 rounded-b-2xl">
                <button
                  type="button"
                  onClick={() => setModelModalOpen(false)}
                  className="px-4 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 text-gray-300 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={actionLoading}
                  className="px-5 py-2 rounded-lg bg-[#E51D24] hover:bg-[#C8141A] text-white font-bold transition-colors shadow-md inline-flex items-center gap-2 disabled:opacity-70"
                >
                  {actionLoading && <WheelSpinner size={16} className="text-white" />}
                  {actionLoading ? 'Saving...' : 'Save Model'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --- CUSTOM CONFIRM DIALOG --- */}
      <CustomConfirmDialog
        isOpen={confirmDialog.isOpen}
        title={confirmDialog.title}
        message={confirmDialog.message}
        confirmLabel={confirmDialog.confirmLabel}
        cancelLabel={confirmDialog.cancelLabel}
        type={confirmDialog.type}
        isLoading={actionLoading}
        onConfirm={confirmDialog.onConfirm}
        onClose={() => setConfirmDialog((prev) => ({ ...prev, isOpen: false }))}
      />
    </div>
  );
}
