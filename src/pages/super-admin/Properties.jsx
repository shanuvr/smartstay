import React, { useState } from 'react';
import { 
  Search, 
  ChevronLeft, 
  ChevronRight,
  ChevronDown,
  Filter,
  X,
  Building2,
  MapPin,
  Phone,
  Mail,
  Eye,
  Hotel,
  Layers,
  CheckCircle2,
  AlertCircle,
  UserCircle,
  CreditCard,
  TrendingUp,
  ShieldCheck,
  Landmark,
  BadgePercent
} from 'lucide-react';

const SuperAdminProperties = () => {
  // Enhanced Property listings data with Owner & Financial metrics
  const [properties, setProperties] = useState([
    {
      id: 'PROP-1001',
      name: 'Grand Hyatt Mumbai',
      location: 'Santacruz East, Mumbai',
      type: 'Hotel',
      roomsCount: 547,
      floorsCount: 8,
      status: 'Active',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=200&h=150&fit=crop',
      fullAddress: 'Off Western Express Highway, Santacruz East, Mumbai, Maharashtra 400055',
      contactPerson: 'Rajesh Nair (General Manager)',
      mobile: '+91 98200 11223',
      email: 'mumbai.grand@hyatt.com',
      rating: 4.8,
      // Owner & Money Info
      ownerName: 'Hyatt Group India Pvt Ltd',
      ownerEmail: 'partnerships@hyatt.in',
      ownerPhone: '+91 22 1234 5678',
      subscriptionPlan: 'Enterprise',
      kycStatus: 'Verified',
      totalRevenue: '₹2.85 Cr',
      platformCommission: '₹42,75,000 (15%)',
      avgDailyRate: '₹9,200 / night',
      bankAccount: 'HDFC Bank •••• 8899',
      payoutStatus: 'Active & Auto-settled',
    },
    {
      id: 'PROP-1002',
      name: 'Kerala Backwater Resort',
      location: 'Alleppey, Kerala',
      type: 'Resort',
      roomsCount: 38,
      floorsCount: 3,
      status: 'Suspended',
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=200&h=150&fit=crop',
      fullAddress: 'Punnamada Lake, Finishing Point, Alleppey, Kerala 688013',
      contactPerson: 'Anand Sharma (Owner/Manager)',
      mobile: '+91 98765 12345',
      email: 'info@keralabackwaterresort.com',
      rating: 4.6,
      // Owner & Money Info
      ownerName: 'Sharma Hospitality Group',
      ownerEmail: 'admin@sharma-stays.com',
      ownerPhone: '+91 98765 12345',
      subscriptionPlan: 'Premium',
      kycStatus: 'Verified',
      totalRevenue: '₹48,50,000',
      platformCommission: '₹7,27,500 (15%)',
      avgDailyRate: '₹5,500 / night',
      bankAccount: 'SBI •••• 1122',
      payoutStatus: 'On Hold (Suspended)',
    },
    {
      id: 'PROP-1003',
      name: 'Mountain View Lodge',
      location: 'Manali, Himachal Pradesh',
      type: 'Lodge',
      roomsCount: 18,
      floorsCount: 3,
      status: 'Active',
      image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=200&h=150&fit=crop',
      fullAddress: 'Old Manali Village, Near Clubhouse, Manali, HP 175131',
      contactPerson: 'Vikram Thakur (Property Lead)',
      mobile: '+91 99887 11223',
      email: 'stay@mountainviewlodge.in',
      rating: 4.5,
      // Owner & Money Info
      ownerName: 'Himalayan Retreats LLP',
      ownerEmail: 'contact@himalayan-retreats.in',
      ownerPhone: '+91 99887 11223',
      subscriptionPlan: 'Basic',
      kycStatus: 'Pending',
      totalRevenue: '₹22,00,000',
      platformCommission: '₹3,30,000 (15%)',
      avgDailyRate: '₹3,200 / night',
      bankAccount: 'ICICI Bank •••• 4455',
      payoutStatus: 'Active & Auto-settled',
    },
    {
      id: 'PROP-1004',
      name: 'Goa Beachfront Villa',
      location: 'Candolim, Goa',
      type: 'Villa',
      roomsCount: 12,
      floorsCount: 2,
      status: 'Suspended',
      image: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=200&h=150&fit=crop',
      fullAddress: 'Beach Road, Next to Whispering Palms, Candolim, Goa 403515',
      contactPerson: 'David Dsouza (Villa Host)',
      mobile: '+91 91234 98765',
      email: 'reservations@goabeachfront.com',
      rating: 4.9,
      // Owner & Money Info
      ownerName: 'Goa Stays Ltd',
      ownerEmail: 'hello@goastays.com',
      ownerPhone: '+91 91234 98765',
      subscriptionPlan: 'Premium',
      kycStatus: 'Verified',
      totalRevenue: '₹95,00,000',
      platformCommission: '₹14,25,000 (15%)',
      avgDailyRate: '₹14,000 / night',
      bankAccount: 'Axis Bank •••• 7766',
      payoutStatus: 'On Hold (Suspended)',
    },
    {
      id: 'PROP-1005',
      name: 'Delhi Airport Transit',
      location: 'Aerocity, New Delhi',
      type: 'Hotel',
      roomsCount: 120,
      floorsCount: 5,
      status: 'Active',
      image: 'https://images.unsplash.com/photo-1551882547-ff40c0d5857a?w=200&h=150&fit=crop',
      fullAddress: 'Asset Area 4, Hospitality District, Aerocity, Delhi 110037',
      contactPerson: 'Rohan Verma (Operations)',
      mobile: '+91 88776 55443',
      email: 'delhi@quickstays.in',
      rating: 4.4,
      // Owner & Money Info
      ownerName: 'QuickStays Network India',
      ownerEmail: 'biz@quickstays.in',
      ownerPhone: '+91 88776 55443',
      subscriptionPlan: 'Enterprise',
      kycStatus: 'Verified',
      totalRevenue: '₹1.95 Cr',
      platformCommission: '₹29,25,000 (15%)',
      avgDailyRate: '₹4,800 / night',
      bankAccount: 'Kotak Bank •••• 3344',
      payoutStatus: 'Active & Auto-settled',
    },
    {
      id: 'PROP-1006',
      name: 'Hyatt Regency Pune',
      location: 'Viman Nagar, Pune',
      type: 'Hotel',
      roomsCount: 222,
      floorsCount: 6,
      status: 'Active',
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=200&h=150&fit=crop',
      fullAddress: 'Weikfield IT Park, Nagar Road, Viman Nagar, Pune, Maharashtra 411014',
      contactPerson: 'Sunil Mehta (Resident Manager)',
      mobile: '+91 98230 44556',
      email: 'pune.regency@hyatt.com',
      rating: 4.7,
      // Owner & Money Info
      ownerName: 'Hyatt Group India Pvt Ltd',
      ownerEmail: 'partnerships@hyatt.in',
      ownerPhone: '+91 22 1234 5678',
      subscriptionPlan: 'Enterprise',
      kycStatus: 'Verified',
      totalRevenue: '₹1.35 Cr',
      platformCommission: '₹20,25,000 (15%)',
      avgDailyRate: '₹7,600 / night',
      bankAccount: 'HDFC Bank •••• 8899',
      payoutStatus: 'Active & Auto-settled',
    },
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedState, setSelectedState] = useState('All States');
  const [selectedDistrict, setSelectedDistrict] = useState('All Districts');
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const LOCATIONS = {
    'Kerala': ['Alleppey', 'Ernakulam', 'Wayanad', 'Kozhikode'],
    'Maharashtra': ['Mumbai', 'Pune'],
    'Goa': ['North Goa', 'South Goa'],
    'Delhi': ['New Delhi'],
    'Rajasthan': ['Jaipur'],
    'Himachal Pradesh': ['Manali', 'Shimla']
  };

  const STATES = ['All States', ...Object.keys(LOCATIONS)];
  
  const availableDistricts = selectedState === 'All States' 
    ? ['All Districts', ...Object.values(LOCATIONS).flat()]
    : ['All Districts', ...LOCATIONS[selectedState]];

  // Filtered properties
  const filteredProperties = properties.filter(prop => {
    const q = searchQuery.toLowerCase();
    const matchesSearch = prop.name.toLowerCase().includes(q) || 
                          prop.id.toLowerCase().includes(q) ||
                          prop.location.toLowerCase().includes(q) ||
                          prop.type.toLowerCase().includes(q) ||
                          prop.ownerName.toLowerCase().includes(q);
    const matchesStatus = statusFilter === 'All' || prop.status === statusFilter;
    
    // We do basic string matching for state and district against location string
    const matchesState = selectedState === 'All States' || prop.location.includes(selectedState) || prop.fullAddress.includes(selectedState);
    const matchesDistrict = selectedDistrict === 'All Districts' || prop.location.includes(selectedDistrict);

    return matchesSearch && matchesStatus && matchesState && matchesDistrict;
  });

  // KPI calculations
  const totalCount = properties.length;
  const activeCount = properties.filter(p => p.status === 'Active').length;
  const suspendedCount = properties.filter(p => p.status === 'Suspended').length;
  const totalRooms = properties.reduce((acc, p) => acc + p.roomsCount, 0);

  // Toggle Property Status
  const handleToggleStatus = (id, currentStatus, e) => {
    e.stopPropagation();
    const newStatus = currentStatus === 'Active' ? 'Suspended' : 'Active';
    setProperties(properties.map(p => p.id === id ? { ...p, status: newStatus } : p));
  };

  const openModal = (property) => {
    setSelectedProperty(property);
    setIsModalOpen(true);
  };

  const getSubBadge = (plan) => {
    switch (plan) {
      case 'Enterprise':
        return <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-purple-50 text-purple-700 border border-purple-200">Enterprise</span>;
      case 'Premium':
        return <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200">Premium</span>;
      default:
        return <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-200">Basic</span>;
    }
  };

  return (
    <div className="animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Properties</h1>
          <p className="text-sm text-slate-500 mt-1">Manage and monitor all hotel and property listings across the platform.</p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
        {/* Total Properties */}
        <div className="bg-white p-3.5 sm:p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between transition-all hover:shadow-sm">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-[10px] sm:text-[11px] font-bold text-slate-400 uppercase tracking-wider truncate">Total Properties</span>
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
              <Building2 size={18} />
            </div>
          </div>
          <p className="text-xl sm:text-2xl font-bold text-slate-800 tracking-tight">{totalCount}</p>
        </div>

        {/* Active Listings */}
        <div className="bg-white p-3.5 sm:p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between transition-all hover:shadow-sm">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-[10px] sm:text-[11px] font-bold text-slate-400 uppercase tracking-wider truncate">Active Listings</span>
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <CheckCircle2 size={18} />
            </div>
          </div>
          <p className="text-xl sm:text-2xl font-bold text-emerald-600 tracking-tight">{activeCount}</p>
        </div>

        {/* Suspended */}
        <div className="bg-white p-3.5 sm:p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between transition-all hover:shadow-sm">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-[10px] sm:text-[11px] font-bold text-slate-400 uppercase tracking-wider truncate">Suspended</span>
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
              <AlertCircle size={18} />
            </div>
          </div>
          <p className="text-xl sm:text-2xl font-bold text-rose-600 tracking-tight">{suspendedCount}</p>
        </div>

        {/* Total Inventory */}
        <div className="bg-white p-3.5 sm:p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between transition-all hover:shadow-sm">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-[10px] sm:text-[11px] font-bold text-slate-400 uppercase tracking-wider truncate">Total Inventory</span>
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
              <Layers size={18} />
            </div>
          </div>
          <div>
            <p className="text-xl sm:text-2xl font-bold text-slate-800 tracking-tight">{totalRooms} <span className="text-xs sm:text-sm font-semibold text-slate-500">Rooms</span></p>
          </div>
        </div>
      </div>

      {/* Main Table Card */}
      <div className="bg-white rounded-2xl shadow-xs border border-slate-200 overflow-hidden">
        
        {/* Search & Filter Bar */}
        <div className="p-3.5 sm:p-4 border-b border-slate-200 flex flex-col xl:flex-row items-stretch xl:items-center justify-between gap-3 sm:gap-4 bg-slate-50/50">
          <div className="relative w-full xl:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search property, ID, location, or owner..." 
              className="w-full bg-white border border-slate-200 text-slate-800 placeholder-slate-400 rounded-xl pl-10 pr-4 py-2 text-xs font-medium outline-none transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-100 shadow-2xs"
            />
          </div>
          
          <div className="flex items-center gap-2 sm:gap-3 w-full xl:w-auto justify-start sm:justify-end flex-wrap">
            {/* Filter by State & District side-by-side */}
            <div className="grid grid-cols-2 gap-2 w-full sm:w-auto">
              {/* State */}
              <div className="relative flex items-center w-full">
                <MapPin className="absolute left-2.5 sm:left-3 text-slate-400 pointer-events-none" size={13} />
                <select
                  value={selectedState}
                  onChange={(e) => {
                    setSelectedState(e.target.value);
                    setSelectedDistrict('All Districts');
                  }}
                  className="w-full sm:w-36 bg-white border border-slate-200 text-slate-700 text-[11px] sm:text-xs font-semibold rounded-xl pl-6 sm:pl-8 pr-6 sm:pr-8 py-2 outline-none cursor-pointer focus:border-blue-500 focus:ring-2 focus:ring-blue-100 shadow-2xs appearance-none truncate"
                >
                  {STATES.map((state) => (
                    <option key={state} value={state}>
                      {state}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-2 text-slate-400 pointer-events-none" size={13} />
              </div>

              {/* District */}
              <div className="relative flex items-center w-full">
                <MapPin className="absolute left-2.5 sm:left-3 text-slate-400 pointer-events-none" size={13} />
                <select
                  value={selectedDistrict}
                  onChange={(e) => setSelectedDistrict(e.target.value)}
                  className="w-full sm:w-36 bg-white border border-slate-200 text-slate-700 text-[11px] sm:text-xs font-semibold rounded-xl pl-6 sm:pl-8 pr-6 sm:pr-8 py-2 outline-none cursor-pointer focus:border-blue-500 focus:ring-2 focus:ring-blue-100 shadow-2xs appearance-none truncate"
                >
                  {availableDistricts.map((district) => (
                    <option key={district} value={district}>
                      {district}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-2 text-slate-400 pointer-events-none" size={13} />
              </div>
            </div>

            {/* Status Filter */}
            <div className="flex items-center gap-1.5 w-full sm:w-auto mt-1 sm:mt-0">
              <div className="inline-flex bg-slate-200/80 p-1 rounded-xl shadow-xs w-full sm:w-auto justify-between sm:justify-start">
                {['All', 'Active', 'Suspended'].map((status) => (
                  <button
                    key={status}
                    onClick={() => setStatusFilter(status)}
                    className={`flex-1 sm:flex-none px-3 py-1 text-[11px] sm:text-xs font-bold rounded-lg transition-all cursor-pointer text-center ${
                      statusFilter === status 
                        ? 'bg-white text-blue-600 shadow-xs' 
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="w-full overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse min-w-[650px]">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                <th className="px-4 sm:px-6 py-3.5">Property</th>
                <th className="px-4 sm:px-6 py-3.5">Location</th>
                <th className="px-4 sm:px-6 py-3.5 text-center">Type</th>
                <th className="px-4 sm:px-6 py-3.5 text-center">Inventory</th>
                <th className="px-4 sm:px-6 py-3.5 text-center">Status</th>
                <th className="px-4 sm:px-6 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredProperties.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center text-slate-400">
                    <Building2 className="mx-auto h-10 w-10 text-slate-300 mb-2" />
                    <p className="text-xs font-semibold">No properties found matching your search.</p>
                  </td>
                </tr>
              ) : (
                filteredProperties.map((property) => (
                  <tr 
                    key={property.id} 
                    onClick={() => openModal(property)}
                    className="hover:bg-slate-50/80 transition-colors group cursor-pointer"
                  >
                    <td className="px-4 sm:px-6 py-3.5 sm:py-4">
                      <div className="flex items-center gap-3">
                        <img 
                          src={property.image} 
                          alt={property.name} 
                          className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl object-cover border border-slate-200 shadow-2xs shrink-0" 
                        />
                        <div>
                          <h3 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors text-xs sm:text-sm">{property.name}</h3>
                          <p className="text-[10px] font-bold text-slate-400 font-mono mt-0.5">{property.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 sm:px-6 py-3.5 sm:py-4 text-slate-600 font-medium whitespace-nowrap">
                      <div className="flex items-center gap-1.5">
                        <MapPin size={13} className="text-slate-400 shrink-0" />
                        <span>{property.location}</span>
                      </div>
                    </td>
                    <td className="px-4 sm:px-6 py-3.5 sm:py-4 text-center whitespace-nowrap">
                      <span className="bg-slate-100 text-slate-700 font-bold px-2.5 py-1 rounded-md text-[10px] sm:text-[11px]">
                        {property.type}
                      </span>
                    </td>
                    <td className="px-4 sm:px-6 py-3.5 sm:py-4 text-center font-medium text-slate-600 whitespace-nowrap">
                      {property.roomsCount} Rooms <span className="text-slate-400">({property.floorsCount} Fl)</span>
                    </td>
                    <td className="px-4 sm:px-6 py-3.5 sm:py-4 text-center whitespace-nowrap">
                      <button 
                        onClick={(e) => handleToggleStatus(property.id, property.status, e)}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold transition-colors cursor-pointer ${
                          property.status === 'Active'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                            : 'bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100'
                        }`}
                        title="Click to toggle status"
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${property.status === 'Active' ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                        {property.status}
                      </button>
                    </td>
                    <td className="px-4 sm:px-6 py-3.5 sm:py-4 text-right whitespace-nowrap">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          openModal(property);
                        }}
                        className="p-1.5 sm:p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                        title="View Details"
                      >
                        <Eye size={16} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="p-3 sm:p-4 border-t border-slate-200 bg-slate-50/50 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs font-semibold text-slate-500">
          <div>Showing <span className="text-slate-800 font-bold">{filteredProperties.length}</span> of {properties.length} properties</div>
          <div className="text-[11px] text-slate-400">Platform Properties Directory</div>
        </div>

      </div>

      {/* Property Details Modal with Owner & Money Details */}
      {isModalOpen && selectedProperty && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 bg-slate-900/50 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[92vh] animate-in zoom-in-95">
            
            {/* Modal Hero Header */}
            <div className="relative h-40 sm:h-48 w-full bg-slate-900 shrink-0">
              <img src={selectedProperty.image} alt={selectedProperty.name} className="w-full h-full object-cover opacity-85" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
              
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-3 right-3 p-1.5 bg-black/60 text-white hover:bg-black rounded-full transition-colors cursor-pointer z-10"
              >
                <X size={16} />
              </button>

              <div className="absolute bottom-3 sm:bottom-4 left-4 sm:left-6 right-4 sm:right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div className="min-w-0">
                  <span className="bg-blue-600 text-white text-[9px] sm:text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                    {selectedProperty.type}
                  </span>
                  <h3 className="text-base sm:text-xl font-bold text-white mt-1 drop-shadow-sm truncate">{selectedProperty.name}</h3>
                  <p className="text-[11px] sm:text-xs text-slate-300 flex items-center gap-1 mt-0.5 line-clamp-1">
                    <MapPin size={12} className="text-blue-400 shrink-0" /> {selectedProperty.fullAddress}
                  </p>
                </div>
                <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-2 shrink-0">
                  <span className={`px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-bold shadow-sm ${selectedProperty.status === 'Active' ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white'}`}>
                    {selectedProperty.status}
                  </span>
                  <p className="text-[10px] text-slate-300 font-mono">{selectedProperty.id}</p>
                </div>
              </div>
            </div>

            {/* Modal Body with Money & Owner Details */}
            <div className="p-4 sm:p-6 overflow-y-auto space-y-4 text-xs custom-scrollbar">
              
              {/* SECTION 1: FINANCIALS & MONEY DETAILS */}
              <div className="bg-gradient-to-br from-slate-50 to-blue-50/30 rounded-xl p-4 border border-blue-100/80">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                    <CreditCard size={14} className="text-blue-600" />
                    Financial & Revenue Overview
                  </h4>
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    {selectedProperty.payoutStatus}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="bg-white p-3 rounded-lg border border-slate-200/80 shadow-2xs">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Total Revenue</span>
                    <p className="text-sm font-bold text-slate-800 mt-0.5">{selectedProperty.totalRevenue}</p>
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-slate-200/80 shadow-2xs">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Platform Comm.</span>
                    <p className="text-sm font-bold text-blue-600 mt-0.5">{selectedProperty.platformCommission}</p>
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-slate-200/80 shadow-2xs">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Avg Nightly Rate</span>
                    <p className="text-sm font-bold text-slate-800 mt-0.5">{selectedProperty.avgDailyRate}</p>
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-slate-200/80 shadow-2xs">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Payout Account</span>
                    <p className="text-xs font-bold text-slate-700 mt-1 flex items-center gap-1">
                      <Landmark size={12} className="text-slate-400" />
                      {selectedProperty.bankAccount}
                    </p>
                  </div>
                </div>
              </div>

              {/* SECTION 2: OWNER & BUSINESS DETAILS */}
              <div className="border border-slate-200 rounded-xl p-4 space-y-3 bg-white">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                    <UserCircle size={14} className="text-blue-600" />
                    Property Owner & Business Profile
                  </h4>
                  <div className="flex items-center gap-2">
                    {getSubBadge(selectedProperty.subscriptionPlan)}
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      <ShieldCheck size={12} /> KYC {selectedProperty.kycStatus}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-slate-600">
                  <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Owner / Company</p>
                    <p className="font-bold text-slate-800 text-xs mt-0.5">{selectedProperty.ownerName}</p>
                  </div>
                  <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Owner Email</p>
                    <p className="font-semibold text-slate-800 text-xs mt-0.5 flex items-center gap-1">
                      <Mail size={12} className="text-slate-400" /> {selectedProperty.ownerEmail}
                    </p>
                  </div>
                  <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Owner Phone</p>
                    <p className="font-semibold text-slate-800 text-xs mt-0.5 flex items-center gap-1">
                      <Phone size={12} className="text-slate-400" /> {selectedProperty.ownerPhone}
                    </p>
                  </div>
                  <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Inventory Capacity</p>
                    <p className="font-semibold text-slate-800 text-xs mt-0.5">
                      {selectedProperty.roomsCount} Total Rooms across {selectedProperty.floorsCount} Floors
                    </p>
                  </div>
                </div>
              </div>

              {/* SECTION 3: ON-SITE CONTACT & PROPERTY SPECS */}
              <div className="border border-slate-200 rounded-xl p-4 space-y-2 bg-white">
                <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                  <Building2 size={14} className="text-blue-600" />
                  On-Site Front Desk & Management
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-600 pt-1">
                  <div><strong>Key Contact:</strong> {selectedProperty.contactPerson}</div>
                  <div><strong>Direct Line:</strong> {selectedProperty.mobile}</div>
                  <div className="col-span-1 sm:col-span-2"><strong>Desk Email:</strong> {selectedProperty.email}</div>
                </div>
              </div>

            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-end">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-5 py-2 bg-slate-800 hover:bg-slate-900 text-white font-bold rounded-xl text-xs transition-colors cursor-pointer shadow-xs"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default SuperAdminProperties;
