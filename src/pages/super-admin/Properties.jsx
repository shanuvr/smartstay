import React, { useState, useEffect } from 'react';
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
  Clock,
  Ban,
  UserCircle,
  CreditCard,
  TrendingUp,
  ShieldCheck,
  Landmark,
  BadgePercent,
  Sparkles,
  Globe
} from 'lucide-react';
import { getMasterProperties, setPropertyApproval } from '../../utils/propertyMaster';

const SuperAdminProperties = () => {
  const [properties, setProperties] = useState(() => getMasterProperties());
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedState, setSelectedState] = useState('All States');
  const [selectedDistrict, setSelectedDistrict] = useState('All Districts');
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  useEffect(() => {
    const handleUpdate = () => {
      setProperties(getMasterProperties());
    };
    window.addEventListener('smartstay_properties_updated', handleUpdate);
    return () => window.removeEventListener('smartstay_properties_updated', handleUpdate);
  }, []);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const LOCATIONS = {
    'Kerala': ['Alleppey', 'Ernakulam', 'Wayanad', 'Kozhikode'],
    'Maharashtra': ['Mumbai', 'Pune'],
    'Goa': ['North Goa', 'South Goa', 'Candolim'],
    'Delhi': ['New Delhi', 'Aerocity'],
    'Rajasthan': ['Jaipur'],
    'Himachal Pradesh': ['Manali', 'Shimla'],
    'Karnataka': ['Madikeri', 'Bangalore']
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
    
    let matchesStatus = true;
    if (statusFilter === 'All') {
      // In "All", only show live/approved and suspended properties, NOT pending new ones
      matchesStatus = prop.status !== 'Pending Approval';
    } else if (statusFilter === 'Pending Approval') {
      // Show ONLY new/pending listings
      matchesStatus = prop.status === 'Pending Approval';
    } else if (statusFilter === 'Suspended') {
      matchesStatus = prop.status === 'Suspended';
    }
    
    const matchesState = selectedState === 'All States' || prop.location.includes(selectedState) || (prop.fullAddress && prop.fullAddress.includes(selectedState));
    const matchesDistrict = selectedDistrict === 'All Districts' || prop.location.includes(selectedDistrict);

    return matchesSearch && matchesStatus && matchesState && matchesDistrict;
  });

  // KPI calculations
  const totalCount = properties.length;
  const approvedCount = properties.filter(p => p.status === 'Approved' || p.status === 'Active').length;
  const pendingCount = properties.filter(p => p.status === 'Pending Approval').length;
  const totalRooms = properties.reduce((acc, p) => acc + (p.roomsCount || 0), 0);

  // Approve Property Action
  const handleApprove = (id, propertyName, e) => {
    if (e) e.stopPropagation();
    const updated = setPropertyApproval(id, 'Approved');
    setProperties(updated);
    if (selectedProperty && selectedProperty.id === id) {
      setSelectedProperty({ ...selectedProperty, status: 'Approved', payoutStatus: 'Active & Auto-settled' });
    }
    showToast(`✓ "${propertyName}" has been APPROVED! It is now live on the public Home page.`);
  };

  // Suspend / Reject Property Action
  const handleSuspend = (id, propertyName, e) => {
    if (e) e.stopPropagation();
    const updated = setPropertyApproval(id, 'Suspended');
    setProperties(updated);
    if (selectedProperty && selectedProperty.id === id) {
      setSelectedProperty({ ...selectedProperty, status: 'Suspended', payoutStatus: 'On Hold (Suspended)' });
    }
    showToast(`Listing for "${propertyName}" has been suspended.`);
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
        return <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-200">{plan || 'Standard'}</span>;
    }
  };

  const renderStatusBadge = (status) => {
    if (status === 'Approved' || status === 'Active') {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          Active
        </span>
      );
    }
    if (status === 'Pending Approval') {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold text-amber-700 bg-amber-50 border border-amber-200">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
          Pending
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold text-slate-500 bg-slate-100 border border-slate-200">
        <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
        Suspended
      </span>
    );
  };

  return (
    <div className="space-y-4 sm:space-y-6 max-w-[1400px] mx-auto pb-10">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-[150] bg-slate-900 text-white px-4 py-3 rounded-xl shadow-2xl border border-slate-700 flex items-center gap-3 animate-in fade-in slide-in-from-top-4 max-w-md">
          <div className="w-8 h-8 rounded-lg bg-emerald-500 text-white flex items-center justify-center shrink-0">
            <CheckCircle2 size={18} />
          </div>
          <p className="text-xs font-semibold text-slate-100">{toastMessage}</p>
        </div>
      )}

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-800 tracking-tight">Properties Management</h1>
          <p className="text-xs text-slate-500 font-medium mt-0.5">
            Review, approve, and manage partner listings across all states
          </p>
        </div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 border border-blue-200 rounded-lg text-blue-700 text-xs font-bold shadow-2xs">
          <Globe size={14} /> Only Approved listings appear on the public Home page
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {/* Total Properties / All */}
        <div 
          onClick={() => setStatusFilter('All')}
          className={`bg-white p-3.5 sm:p-4 rounded-2xl border transition-all cursor-pointer shadow-xs flex flex-col justify-between ${
            statusFilter === 'All' ? 'border-blue-500 ring-2 ring-blue-100' : 'border-slate-200/80 hover:border-slate-300'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] sm:text-xs font-bold text-slate-500">Live Properties</span>
            <div className="p-1.5 sm:p-2 bg-blue-50 text-blue-600 rounded-xl">
              <Building2 size={16} />
            </div>
          </div>
          <div className="mt-2 sm:mt-3">
            <h3 className="text-lg sm:text-2xl font-black text-slate-800">{approvedCount}</h3>
            <p className="text-[10px] text-slate-400 font-medium mt-0.5">Active on platform</p>
          </div>
        </div>

        {/* Pending Approval */}
        <div 
          onClick={() => setStatusFilter('Pending Approval')}
          className={`bg-white p-3.5 sm:p-4 rounded-2xl border transition-all cursor-pointer shadow-xs flex flex-col justify-between ${
            statusFilter === 'Pending Approval' ? 'border-amber-500 ring-2 ring-amber-100 bg-amber-50/20' : 'border-amber-200/80 hover:border-amber-300'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] sm:text-xs font-bold text-amber-700 flex items-center gap-1">
              <span>New Pending</span>
              {pendingCount > 0 && (
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
              )}
            </span>
            <div className="p-1.5 sm:p-2 bg-amber-50 text-amber-600 rounded-xl">
              <Clock size={16} />
            </div>
          </div>
          <div className="mt-2 sm:mt-3">
            <h3 className="text-lg sm:text-2xl font-black text-amber-600">{pendingCount}</h3>
            <p className="text-[10px] text-amber-600/80 font-medium mt-0.5">Awaiting approval</p>
          </div>
        </div>

        {/* Suspended */}
        <div 
          onClick={() => setStatusFilter('Suspended')}
          className={`bg-white p-3.5 sm:p-4 rounded-2xl border transition-all cursor-pointer shadow-xs flex flex-col justify-between ${
            statusFilter === 'Suspended' ? 'border-rose-500 ring-2 ring-rose-100' : 'border-slate-200/80 hover:border-slate-300'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] sm:text-xs font-bold text-slate-500">Suspended</span>
            <div className="p-1.5 sm:p-2 bg-rose-50 text-rose-600 rounded-xl">
              <Ban size={16} />
            </div>
          </div>
          <div className="mt-2 sm:mt-3">
            <h3 className="text-lg sm:text-2xl font-black text-slate-800">{properties.filter(p => p.status === 'Suspended').length}</h3>
            <p className="text-[10px] text-slate-400 font-medium mt-0.5">Hidden properties</p>
          </div>
        </div>

        {/* Total Rooms Capacity */}
        <div className="bg-white p-3.5 sm:p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] sm:text-xs font-bold text-slate-500">Total Rooms</span>
            <div className="p-1.5 sm:p-2 bg-purple-50 text-purple-600 rounded-xl">
              <Layers size={16} />
            </div>
          </div>
          <div className="mt-2 sm:mt-3">
            <h3 className="text-lg sm:text-2xl font-black text-slate-800">{totalRooms}</h3>
            <p className="text-[10px] text-slate-400 font-medium mt-0.5">Room capacity</p>
          </div>
        </div>
      </div>

      {/* Main Table Container */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
        
        {/* Controls / Filter Bar */}
        <div className="p-3 sm:p-4 border-b border-slate-200 flex flex-col xl:flex-row justify-between items-stretch xl:items-center gap-3">
          
          {/* Search Box */}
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
            {/* Filter by State & District side-by-side on mobile */}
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

            {/* Status Filter Tabs */}
            <div className="flex items-center gap-1.5 w-full sm:w-auto mt-1 sm:mt-0">
              <div className="inline-flex bg-slate-200/80 p-1 rounded-xl shadow-xs w-full sm:w-auto justify-between sm:justify-start">
                <button
                  onClick={() => setStatusFilter('All')}
                  className={`flex-1 sm:flex-none px-3.5 py-1 text-[11px] sm:text-xs font-bold rounded-lg transition-all cursor-pointer text-center ${
                    statusFilter === 'All'
                      ? 'bg-white text-blue-600 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setStatusFilter('Pending Approval')}
                  className={`flex-1 sm:flex-none px-3.5 py-1 text-[11px] sm:text-xs font-bold rounded-lg transition-all cursor-pointer text-center flex items-center justify-center gap-1.5 ${
                    statusFilter === 'Pending Approval'
                      ? 'bg-amber-500 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <span>Pending</span>
                  {pendingCount > 0 && (
                    <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-extrabold ${
                      statusFilter === 'Pending Approval' ? 'bg-white text-amber-600' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {pendingCount}
                    </span>
                  )}
                </button>
                <button
                  onClick={() => setStatusFilter('Suspended')}
                  className={`flex-1 sm:flex-none px-3.5 py-1 text-[11px] sm:text-xs font-bold rounded-lg transition-all cursor-pointer text-center ${
                    statusFilter === 'Suspended'
                      ? 'bg-white text-blue-600 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Suspended
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="w-full overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                <th className="w-[30%] px-3.5 sm:px-4 py-3">Property</th>
                <th className="w-[22%] px-3 sm:px-4 py-3">Location</th>
                <th className="w-[12%] px-2 sm:px-3 py-3 text-center">Type</th>
                <th className="w-[12%] px-2 sm:px-3 py-3 text-center">Inventory</th>
                <th className="w-[12%] px-2 sm:px-3 py-3 text-center">Status</th>
                <th className="w-[12%] px-3 sm:px-4 py-3 text-right">Actions</th>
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
                filteredProperties.map((property) => {
                  const isPending = property.status === 'Pending Approval';
                  return (
                    <tr 
                      key={property.id} 
                      onClick={() => openModal(property)}
                      className="hover:bg-slate-50/80 transition-colors group cursor-pointer"
                    >
                      <td className="px-3.5 sm:px-4 py-2.5 sm:py-3">
                        <div className="flex items-center gap-2.5">
                          <img 
                            src={property.image} 
                            alt={property.name} 
                            className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg object-cover border border-slate-200 shadow-2xs shrink-0" 
                          />
                          <div className="min-w-0">
                            <h3 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors text-xs sm:text-[13px] truncate">{property.name}</h3>
                            <p className="text-[10px] font-bold text-slate-400 font-mono mt-0.5">{property.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 sm:px-4 py-2.5 sm:py-3 text-slate-600 font-medium whitespace-nowrap">
                        <div className="flex items-center gap-1.5 truncate">
                          <MapPin size={13} className="text-slate-400 shrink-0" />
                          <span className="truncate">{property.location}</span>
                        </div>
                      </td>
                      <td className="px-2 sm:px-3 py-2.5 sm:py-3 text-center whitespace-nowrap">
                        <span className="bg-slate-100 text-slate-700 font-bold px-2 py-0.5 rounded text-[10px] sm:text-[11px]">
                          {property.type}
                        </span>
                      </td>
                      <td className="px-2 sm:px-3 py-2.5 sm:py-3 text-center font-medium text-slate-600 whitespace-nowrap text-xs">
                        {property.roomsCount} Rms <span className="text-slate-400">({property.floorsCount} Fl)</span>
                      </td>
                      <td className="px-2 sm:px-3 py-2.5 sm:py-3 text-center whitespace-nowrap">
                        {renderStatusBadge(property.status)}
                      </td>
                      <td className="px-3 sm:px-4 py-2.5 sm:py-3 text-right whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-end gap-1.5">
                          
                          {/* ONLY for new / pending properties: show the Approve button at the end */}
                          {isPending && (
                            <button 
                              onClick={(e) => handleApprove(property.id, property.name, e)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-[11px] transition-all shadow-xs active:scale-95 cursor-pointer"
                              title="Approve Listing"
                            >
                              <CheckCircle2 size={12} />
                              <span>Approve</span>
                            </button>
                          )}

                          {/* View Modal */}
                          <button 
                            onClick={() => openModal(property)}
                            className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                            title="View Property & Financial Details"
                          >
                            <Eye size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="p-3 sm:p-4 border-t border-slate-200 bg-slate-50/50 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs font-semibold text-slate-500">
          <div>Showing <span className="text-slate-800 font-bold">{filteredProperties.length}</span> of {properties.length} properties</div>
          <div className="text-[11px] text-slate-400">Live platform sync enabled</div>
        </div>

      </div>

      {/* Property Details Modal with Owner & Approval Flow */}
      {isModalOpen && selectedProperty && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in">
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
                  {renderStatusBadge(selectedProperty.status)}
                  <p className="text-[10px] text-slate-300 font-mono">{selectedProperty.id}</p>
                </div>
              </div>
            </div>

            {/* Approval Callout Banner inside Modal */}
            {(selectedProperty.status === 'Pending Approval' || selectedProperty.status === 'Suspended') ? (
              <div className="bg-amber-50 border-b border-amber-200 px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3 shrink-0">
                <div className="flex items-center gap-2 text-amber-800 text-xs font-semibold">
                  <Clock size={16} className="text-amber-600 shrink-0" />
                  <span>This property is currently <strong>not visible</strong> on the public Home page.</span>
                </div>
                <button
                  onClick={() => handleApprove(selectedProperty.id, selectedProperty.name)}
                  className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs transition-all shadow-sm active:scale-95 flex items-center gap-1.5 shrink-0 cursor-pointer"
                >
                  <CheckCircle2 size={14} />
                  <span>Approve & Publish</span>
                </button>
              </div>
            ) : (
              <div className="bg-emerald-50 border-b border-emerald-200 px-4 sm:px-6 py-2 flex items-center justify-between gap-3 shrink-0">
                <div className="flex items-center gap-2 text-emerald-800 text-xs font-semibold">
                  <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
                  <span>Listing is <strong>Approved & Live</strong> on the public Home page.</span>
                </div>
                <button
                  onClick={() => handleSuspend(selectedProperty.id, selectedProperty.name)}
                  className="text-xs font-bold text-rose-600 hover:text-rose-700 hover:underline cursor-pointer"
                >
                  Suspend Listing
                </button>
              </div>
            )}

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
            <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
              <div>
                {(selectedProperty.status === 'Pending Approval' || selectedProperty.status === 'Suspended') ? (
                  <button
                    onClick={() => handleApprove(selectedProperty.id, selectedProperty.name)}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs transition-all cursor-pointer shadow-sm flex items-center gap-1.5 active:scale-95"
                  >
                    <CheckCircle2 size={15} />
                    <span>Approve Listing</span>
                  </button>
                ) : (
                  <button
                    onClick={() => handleSuspend(selectedProperty.id, selectedProperty.name)}
                    className="px-4 py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-bold rounded-xl text-xs transition-colors cursor-pointer"
                  >
                    Suspend Listing
                  </button>
                )}
              </div>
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
