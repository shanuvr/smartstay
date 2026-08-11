import React, { useState } from 'react';
import { 
  Search, 
  ChevronDown, 
  ChevronRight,
  Filter, 
  X, 
  Building2, 
  UserCircle, 
  Briefcase, 
  Mail, 
  Phone, 
  Calendar, 
  CreditCard, 
  MapPin, 
  ShieldCheck, 
  TrendingUp, 
  Landmark, 
  CheckCircle2, 
  AlertCircle, 
  Layers, 
  Eye, 
  SlidersHorizontal,
  Hotel
} from 'lucide-react';

const PartnerProperties = () => {
  // Master Partners Data with their linked Properties
  const [partners, setPartners] = useState([
    {
      id: 'PTN-5001',
      name: 'Hyatt Group India',
      email: 'partnerships@hyatt.in',
      phone: '+91 22 1234 5678',
      joined: '2024-01-15',
      location: 'Mumbai, Maharashtra',
      subscription: 'Enterprise',
      totalRevenue: '₹4.2 Cr',
      platformCommission: '₹63,00,000',
      status: 'Active',
      kycStatus: 'Verified',
      bankDetails: 'HDFC Bank ending in 8899',
      logo: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=100&h=100&fit=crop',
      properties: [
        {
          id: 'PROP-1001',
          name: 'Grand Hyatt Mumbai',
          type: 'Hotel',
          location: 'Santacruz East, Mumbai',
          roomsCount: 547,
          floorsCount: 8,
          status: 'Active',
          image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=200&h=150&fit=crop',
          fullAddress: 'Off Western Express Highway, Santacruz East, Mumbai, Maharashtra 400055',
          contactPerson: 'Rajesh Nair',
          mobile: '+91 98200 11223',
          email: 'mumbai.grand@hyatt.com',
        },
        {
          id: 'PROP-1006',
          name: 'Hyatt Regency Pune',
          type: 'Hotel',
          location: 'Viman Nagar, Pune',
          roomsCount: 222,
          floorsCount: 6,
          status: 'Active',
          image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=200&h=150&fit=crop',
          fullAddress: 'Weikfield IT Park, Nagar Road, Viman Nagar, Pune, Maharashtra 411014',
          contactPerson: 'Sunil Mehta',
          mobile: '+91 98230 44556',
          email: 'pune.regency@hyatt.com',
        }
      ]
    },
    {
      id: 'PTN-5002',
      name: 'Sharma Hospitality',
      email: 'admin@sharma-stays.com',
      phone: '+91 98765 12345',
      joined: '2025-03-20',
      location: 'Kochi, Kerala',
      subscription: 'Premium',
      totalRevenue: '₹85,00,000',
      platformCommission: '₹12,75,000',
      status: 'Active',
      kycStatus: 'Verified',
      bankDetails: 'SBI ending in 1122',
      logo: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=100&h=100&fit=crop',
      properties: [
        {
          id: 'PROP-1002',
          name: 'Kerala Backwater Resort',
          type: 'Resort',
          location: 'Alleppey, Kerala',
          roomsCount: 38,
          floorsCount: 3,
          status: 'Suspended',
          image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=200&h=150&fit=crop',
          fullAddress: 'Punnamada Lake, Finishing Point, Alleppey, Kerala 688013',
          contactPerson: 'Anand Sharma',
          mobile: '+91 98765 12345',
          email: 'info@keralabackwaterresort.com',
        },
        {
          id: 'PROP-1007',
          name: 'Munnar Tea Estate Stay',
          type: 'Resort',
          location: 'Munnar, Kerala',
          roomsCount: 24,
          floorsCount: 2,
          status: 'Active',
          image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=200&h=150&fit=crop',
          fullAddress: 'Chithirapuram Post, Munnar, Idukki District, Kerala 685565',
          contactPerson: 'Priya Sharma',
          mobile: '+91 98765 54321',
          email: 'bookings@munnarteastay.com',
        }
      ]
    },
    {
      id: 'PTN-5003',
      name: 'Himalayan Retreats',
      email: 'contact@himalayan-retreats.in',
      phone: '+91 99887 11223',
      joined: '2024-11-05',
      location: 'Shimla, Himachal Pradesh',
      subscription: 'Basic',
      totalRevenue: '₹22,00,000',
      platformCommission: '₹3,30,000',
      status: 'Active',
      kycStatus: 'Pending',
      bankDetails: 'ICICI Bank ending in 4455',
      logo: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=100&h=100&fit=crop',
      properties: [
        {
          id: 'PROP-1003',
          name: 'Mountain View Lodge',
          type: 'Lodge',
          location: 'Manali, Himachal Pradesh',
          roomsCount: 18,
          floorsCount: 3,
          status: 'Active',
          image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=200&h=150&fit=crop',
          fullAddress: 'Old Manali Village, Near Clubhouse, Manali, HP 175131',
          contactPerson: 'Vikram Thakur',
          mobile: '+91 99887 11223',
          email: 'stay@mountainviewlodge.in',
        }
      ]
    },
    {
      id: 'PTN-5004',
      name: 'Goa Stays Ltd',
      email: 'hello@goastays.com',
      phone: '+91 91234 98765',
      joined: '2026-01-10',
      location: 'Panaji, Goa',
      subscription: 'Premium',
      totalRevenue: '₹1.5 Cr',
      platformCommission: '₹22,50,000',
      status: 'Suspended',
      kycStatus: 'Verified',
      bankDetails: 'Axis Bank ending in 7766',
      logo: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=100&h=100&fit=crop',
      properties: [
        {
          id: 'PROP-1004',
          name: 'Goa Beachfront Villa',
          type: 'Villa',
          location: 'Candolim, Goa',
          roomsCount: 12,
          floorsCount: 2,
          status: 'Suspended',
          image: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=200&h=150&fit=crop',
          fullAddress: 'Beach Road, Next to Whispering Palms, Candolim, Goa 403515',
          contactPerson: 'David Dsouza',
          mobile: '+91 91234 98765',
          email: 'reservations@goabeachfront.com',
        },
        {
          id: 'PROP-1008',
          name: 'Palolem Beach Huts',
          type: 'Lodge',
          location: 'Palolem, South Goa',
          roomsCount: 16,
          floorsCount: 1,
          status: 'Suspended',
          image: 'https://images.unsplash.com/photo-1551882547-ff40c0d5857a?w=200&h=150&fit=crop',
          fullAddress: 'Main Beachfront, Palolem, Canacona, South Goa 403702',
          contactPerson: 'Maria Fernandes',
          mobile: '+91 91234 55555',
          email: 'palolem@goastays.com',
        }
      ]
    },
    {
      id: 'PTN-5005',
      name: 'QuickStays',
      email: 'biz@quickstays.in',
      phone: '+91 88776 55443',
      joined: '2025-08-30',
      location: 'New Delhi, Delhi',
      subscription: 'Enterprise',
      totalRevenue: '₹3.8 Cr',
      platformCommission: '₹57,00,000',
      status: 'Active',
      kycStatus: 'Verified',
      bankDetails: 'Kotak Bank ending in 3344',
      logo: 'https://images.unsplash.com/photo-1551882547-ff40c0d5857a?w=100&h=100&fit=crop',
      properties: [
        {
          id: 'PROP-1005',
          name: 'Delhi Airport Transit',
          type: 'Hotel',
          location: 'Aerocity, New Delhi',
          roomsCount: 120,
          floorsCount: 5,
          status: 'Active',
          image: 'https://images.unsplash.com/photo-1551882547-ff40c0d5857a?w=200&h=150&fit=crop',
          fullAddress: 'Asset Area 4, Hospitality District, Aerocity, Delhi 110037',
          contactPerson: 'Rohan Verma',
          mobile: '+91 88776 55443',
          email: 'delhi@quickstays.in',
        }
      ]
    },
  ]);

  // Tab State: 'partners' | 'properties'
  const [activeTab, setActiveTab] = useState('partners');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [subFilter, setSubFilter] = useState('All');
  const [expandedPartnerId, setExpandedPartnerId] = useState('PTN-5001');

  // Modals
  const [selectedPartner, setSelectedPartner] = useState(null);
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [isPartnerModalOpen, setIsPartnerModalOpen] = useState(false);
  const [isPropertyModalOpen, setIsPropertyModalOpen] = useState(false);

  // Flattened properties list for Properties View
  const allPropertiesList = partners.flatMap(partner => 
    partner.properties.map(prop => ({
      ...prop,
      partnerId: partner.id,
      partnerName: partner.name,
      partnerLogo: partner.logo,
      partnerStatus: partner.status,
    }))
  );

  // KPI Metrics
  const totalPartnersCount = partners.length;
  const activePartnersCount = partners.filter(p => p.status === 'Active').length;
  const totalPropertiesCount = allPropertiesList.length;
  const activePropertiesCount = allPropertiesList.filter(p => p.status === 'Active').length;
  const pendingKycCount = partners.filter(p => p.kycStatus === 'Pending').length;

  // Toggle Partner Status
  const handleTogglePartnerStatus = (partnerId, currentStatus, e) => {
    e?.stopPropagation();
    const newStatus = currentStatus === 'Active' ? 'Suspended' : 'Active';
    setPartners(prev => prev.map(p => p.id === partnerId ? { ...p, status: newStatus } : p));
  };

  // Toggle Property Status
  const handleTogglePropertyStatus = (partnerId, propId, currentStatus, e) => {
    e?.stopPropagation();
    const newStatus = currentStatus === 'Active' ? 'Suspended' : 'Active';
    setPartners(prev => prev.map(p => {
      if (p.id === partnerId) {
        return {
          ...p,
          properties: p.properties.map(pr => pr.id === propId ? { ...pr, status: newStatus } : pr)
        };
      }
      return p;
    }));
  };

  // Filtered Partners
  const filteredPartners = partners.filter(partner => {
    const q = searchQuery.toLowerCase();
    const matchesSearch = partner.name.toLowerCase().includes(q) ||
      partner.id.toLowerCase().includes(q) ||
      partner.location.toLowerCase().includes(q) ||
      partner.properties.some(p => p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q));

    const matchesStatus = statusFilter === 'All' || partner.status === statusFilter;
    const matchesSub = subFilter === 'All' || partner.subscription === subFilter;

    return matchesSearch && matchesStatus && matchesSub;
  });

  // Filtered Properties
  const filteredProperties = allPropertiesList.filter(prop => {
    const q = searchQuery.toLowerCase();
    const matchesSearch = prop.name.toLowerCase().includes(q) ||
      prop.id.toLowerCase().includes(q) ||
      prop.partnerName.toLowerCase().includes(q) ||
      prop.location.toLowerCase().includes(q);

    const matchesStatus = statusFilter === 'All' || prop.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getSubBadge = (plan) => {
    switch (plan) {
      case 'Enterprise':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-purple-50 text-purple-700 border border-purple-200">Enterprise</span>;
      case 'Premium':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200">Premium</span>;
      default:
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200">Basic</span>;
    }
  };

  return (
    <div className="animate-in fade-in duration-300">
      
      {/* Header & Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Partners & Properties</h1>
          <p className="text-sm text-slate-500 mt-1">Manage registered business partners, their hotel listings, subscriptions, and status.</p>
        </div>

        {/* View Switcher Tabs */}
        <div className="inline-flex bg-slate-200/80 p-1 rounded-xl shadow-xs self-start sm:self-auto">
          <button
            onClick={() => setActiveTab('partners')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'partners'
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <UserCircle size={15} />
            <span>Partners Directory ({totalPartnersCount})</span>
          </button>
          <button
            onClick={() => setActiveTab('properties')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'properties'
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Building2 size={15} />
            <span>All Properties ({totalPropertiesCount})</span>
          </button>
        </div>
      </div>

      {/* KPI Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <UserCircle size={22} />
          </div>
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Total Partners</p>
            <p className="text-xl font-bold text-slate-800 mt-0.5">{totalPartnersCount} <span className="text-xs font-semibold text-emerald-600">({activePartnersCount} Active)</span></p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
            <Building2 size={22} />
          </div>
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Total Properties</p>
            <p className="text-xl font-bold text-slate-800 mt-0.5">{totalPropertiesCount} <span className="text-xs font-semibold text-emerald-600">({activePropertiesCount} Active)</span></p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
            <ShieldCheck size={22} />
          </div>
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">KYC Verification</p>
            <p className="text-xl font-bold text-slate-800 mt-0.5">
              {pendingKycCount > 0 ? (
                <span className="text-amber-600">{pendingKycCount} Pending</span>
              ) : (
                <span className="text-emerald-600">100% Verified</span>
              )}
            </p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
            <CreditCard size={22} />
          </div>
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Subscriptions</p>
            <p className="text-xl font-bold text-slate-800 mt-0.5">2 Ent • 2 Prem • 1 Basic</p>
          </div>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs mb-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={activeTab === 'partners' ? 'Search by partner, property, or ID...' : 'Search by property, location, or partner...'}
            className="w-full bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 rounded-xl pl-10 pr-4 py-2.5 text-xs font-medium outline-none transition-colors focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto justify-end flex-wrap">
          {/* Status Filter */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-500">Status:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-slate-50 border border-slate-200 text-slate-700 text-xs font-semibold rounded-lg px-3 py-2 outline-none cursor-pointer focus:bg-white focus:border-blue-500"
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Suspended">Suspended</option>
            </select>
          </div>

          {/* Subscription Filter (Only on Partners View) */}
          {activeTab === 'partners' && (
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-500">Plan:</span>
              <select
                value={subFilter}
                onChange={(e) => setSubFilter(e.target.value)}
                className="bg-slate-50 border border-slate-200 text-slate-700 text-xs font-semibold rounded-lg px-3 py-2 outline-none cursor-pointer focus:bg-white focus:border-blue-500"
              >
                <option value="All">All Plans</option>
                <option value="Enterprise">Enterprise</option>
                <option value="Premium">Premium</option>
                <option value="Basic">Basic</option>
              </select>
            </div>
          )}
        </div>
      </div>

      {/* PARTNERS TAB VIEW */}
      {activeTab === 'partners' && (
        <div className="space-y-4">
          {filteredPartners.map((partner) => {
            const isExpanded = expandedPartnerId === partner.id;
            return (
              <div 
                key={partner.id} 
                className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden transition-all duration-200 hover:border-slate-300"
              >
                {/* Main Partner Header Row */}
                <div 
                  onClick={() => setExpandedPartnerId(isExpanded ? null : partner.id)}
                  className="p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 cursor-pointer hover:bg-slate-50/50 transition-colors select-none"
                >
                  <div className="flex items-center gap-3.5">
                    <img 
                      src={partner.logo} 
                      alt={partner.name} 
                      className="w-12 h-12 rounded-xl object-cover border border-slate-200 shrink-0" 
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-bold text-slate-900">{partner.name}</h3>
                        <span className="font-mono text-[10px] font-bold text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">
                          {partner.id}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-slate-500 font-medium mt-1">
                        <span className="flex items-center gap-1"><Mail size={12} className="text-slate-400" /> {partner.email}</span>
                        <span className="flex items-center gap-1"><MapPin size={12} className="text-slate-400" /> {partner.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Partner Metrics & Actions */}
                  <div className="flex items-center justify-between lg:justify-end gap-3 sm:gap-6 border-t lg:border-t-0 pt-3 lg:pt-0 border-slate-100">
                    <div className="text-left lg:text-right">
                      <p className="text-[10px] font-bold text-slate-400 uppercase">Plan & Properties</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        {getSubBadge(partner.subscription)}
                        <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
                          {partner.properties.length} Properties
                        </span>
                      </div>
                    </div>

                    <div className="text-left lg:text-right hidden sm:block">
                      <p className="text-[10px] font-bold text-slate-400 uppercase">Revenue / Comm.</p>
                      <p className="text-xs font-bold text-slate-800 mt-0.5">{partner.totalRevenue} <span className="text-[11px] font-medium text-slate-400">({partner.platformCommission})</span></p>
                    </div>

                    {/* Status Toggle */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={(e) => handleTogglePartnerStatus(partner.id, partner.status, e)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                          partner.status === 'Active'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                            : 'bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100'
                        }`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${partner.status === 'Active' ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                        {partner.status}
                      </button>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedPartner(partner);
                          setIsPartnerModalOpen(true);
                        }}
                        className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                        title="View Partner Profile"
                      >
                        <Eye size={16} />
                      </button>

                      <div className="p-1 text-slate-400">
                        <ChevronDown size={18} className={`transition-transform duration-200 ${isExpanded ? 'rotate-180 text-blue-600' : ''}`} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Expanded Properties List for this Partner */}
                {isExpanded && (
                  <div className="bg-slate-50/70 border-t border-slate-200 p-4 sm:p-6 animate-in fade-in duration-200">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                        <Building2 size={14} className="text-blue-600" />
                        Registered Properties ({partner.properties.length})
                      </h4>
                      <span className="text-[11px] text-slate-400 font-medium">
                        Click on any property to view full details
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {partner.properties.map((property) => (
                        <div 
                          key={property.id} 
                          onClick={() => {
                            setSelectedProperty({ ...property, partnerName: partner.name });
                            setIsPropertyModalOpen(true);
                          }}
                          className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-2xs hover:border-blue-300 hover:shadow-xs transition-all flex items-center justify-between gap-3 cursor-pointer group"
                        >
                          <div className="flex items-center gap-3">
                            <img 
                              src={property.image} 
                              alt={property.name} 
                              className="w-12 h-12 rounded-lg object-cover border border-slate-200 shrink-0" 
                            />
                            <div>
                              <div className="flex items-center gap-1.5">
                                <h5 className="text-xs font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{property.name}</h5>
                                <span className="text-[10px] font-bold text-slate-400 font-mono">({property.id})</span>
                              </div>
                              <p className="text-[11px] text-slate-500 font-medium mt-0.5 flex items-center gap-1">
                                <MapPin size={11} className="text-slate-400" /> {property.location}
                              </p>
                              <div className="flex items-center gap-2 mt-1">
                                <span className="text-[10px] font-bold text-slate-600 bg-slate-100 px-1.5 py-0.2 rounded">
                                  {property.type}
                                </span>
                                <span className="text-[10px] font-semibold text-slate-400">
                                  {property.roomsCount} Rooms • {property.floorsCount} Floors
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Action / Status inside card */}
                          <div className="flex items-center gap-2">
                            <button
                              onClick={(e) => handleTogglePropertyStatus(partner.id, property.id, property.status, e)}
                              className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold transition-colors cursor-pointer ${
                                property.status === 'Active'
                                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                                  : 'bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100'
                              }`}
                            >
                              {property.status}
                            </button>
                            <ChevronRight size={15} className="text-slate-300 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {filteredPartners.length === 0 && (
            <div className="bg-white p-12 text-center rounded-2xl border border-slate-200 text-slate-400 text-xs font-semibold">
              No partners match your current search or filter criteria.
            </div>
          )}
        </div>
      )}

      {/* PROPERTIES TAB VIEW */}
      {activeTab === 'properties' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[750px]">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  <th className="px-5 py-3.5">Property</th>
                  <th className="px-5 py-3.5">Partner / Owner</th>
                  <th className="px-5 py-3.5">Location</th>
                  <th className="px-5 py-3.5 text-center">Type</th>
                  <th className="px-5 py-3.5 text-center">Rooms / Floors</th>
                  <th className="px-5 py-3.5 text-center">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {filteredProperties.map((prop) => (
                  <tr 
                    key={prop.id} 
                    className="hover:bg-slate-50/70 transition-colors group cursor-pointer"
                    onClick={() => {
                      setSelectedProperty(prop);
                      setIsPropertyModalOpen(true);
                    }}
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <img 
                          src={prop.image} 
                          alt={prop.name} 
                          className="w-10 h-10 rounded-lg object-cover border border-slate-200 shrink-0" 
                        />
                        <div>
                          <p className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{prop.name}</p>
                          <p className="font-mono text-[10px] font-semibold text-slate-400">{prop.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <img 
                          src={prop.partnerLogo} 
                          alt={prop.partnerName} 
                          className="w-6 h-6 rounded-full object-cover border border-slate-200" 
                        />
                        <span className="font-semibold text-slate-700">{prop.partnerName}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-slate-600 font-medium">
                      {prop.location}
                    </td>
                    <td className="px-5 py-4 text-center">
                      <span className="bg-slate-100 text-slate-700 font-bold px-2 py-0.5 rounded text-[11px]">
                        {prop.type}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-center font-medium text-slate-600">
                      {prop.roomsCount} Rooms <span className="text-slate-400">({prop.floorsCount} Fl)</span>
                    </td>
                    <td className="px-5 py-4 text-center">
                      <button
                        onClick={(e) => handleTogglePropertyStatus(prop.partnerId, prop.id, prop.status, e)}
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold transition-colors cursor-pointer ${
                          prop.status === 'Active'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                            : 'bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100'
                        }`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${prop.status === 'Active' ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                        {prop.status}
                      </button>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedProperty(prop);
                          setIsPropertyModalOpen(true);
                        }}
                        className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                        title="View Details"
                      >
                        <Eye size={15} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* PARTNER DETAILS MODAL */}
      {isPartnerModalOpen && selectedPartner && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <img src={selectedPartner.logo} alt={selectedPartner.name} className="w-10 h-10 rounded-xl object-cover border border-slate-200" />
                <div>
                  <h3 className="text-base font-bold text-slate-900">{selectedPartner.name}</h3>
                  <p className="text-xs text-slate-400 font-mono">Partner ID: {selectedPartner.id}</p>
                </div>
              </div>
              <button 
                onClick={() => setIsPartnerModalOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-5 text-xs">
              {/* Status & Plan Row */}
              <div className="grid grid-cols-3 gap-3 p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Status</span>
                  <div className="mt-1">{selectedPartner.status === 'Active' ? <span className="font-bold text-emerald-600">Active Partner</span> : <span className="font-bold text-rose-600">Suspended</span>}</div>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Subscription</span>
                  <div className="mt-1">{getSubBadge(selectedPartner.subscription)}</div>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase">KYC Status</span>
                  <div className="mt-1 font-bold text-emerald-600 flex items-center gap-1"><ShieldCheck size={13} /> {selectedPartner.kycStatus}</div>
                </div>
              </div>

              {/* Contact Info */}
              <div className="border border-slate-200 rounded-xl p-4 space-y-2">
                <h4 className="font-bold text-slate-800 uppercase tracking-wider text-[11px]">Contact & Location</h4>
                <div className="grid grid-cols-2 gap-2 text-slate-600">
                  <div><strong>Email:</strong> {selectedPartner.email}</div>
                  <div><strong>Phone:</strong> {selectedPartner.phone}</div>
                  <div><strong>Location:</strong> {selectedPartner.location}</div>
                  <div><strong>Joined Date:</strong> {selectedPartner.joined}</div>
                </div>
              </div>

              {/* Financials */}
              <div className="border border-slate-200 rounded-xl p-4 space-y-2">
                <h4 className="font-bold text-slate-800 uppercase tracking-wider text-[11px]">Financials & Payouts</h4>
                <div className="grid grid-cols-2 gap-2 text-slate-600">
                  <div><strong>Total Platform Revenue:</strong> {selectedPartner.totalRevenue}</div>
                  <div><strong>Total Commission Paid:</strong> {selectedPartner.platformCommission}</div>
                  <div className="col-span-2"><strong>Bank Account:</strong> {selectedPartner.bankDetails}</div>
                </div>
              </div>

              {/* Properties List */}
              <div className="border border-slate-200 rounded-xl p-4 space-y-2">
                <h4 className="font-bold text-slate-800 uppercase tracking-wider text-[11px]">Assigned Properties ({selectedPartner.properties.length})</h4>
                <div className="space-y-2">
                  {selectedPartner.properties.map(p => (
                    <div key={p.id} className="flex items-center justify-between p-2.5 bg-slate-50 rounded-lg border border-slate-200">
                      <div>
                        <p className="font-bold text-slate-800">{p.name} <span className="font-normal text-slate-400">({p.id})</span></p>
                        <p className="text-[11px] text-slate-500">{p.location} • {p.roomsCount} Rooms</p>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${p.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                        {p.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-2">
              <button
                onClick={() => setIsPartnerModalOpen(false)}
                className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold rounded-xl text-xs transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PROPERTY DETAILS MODAL */}
      {isPropertyModalOpen && selectedProperty && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-xl overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95">
            <div className="relative h-48 w-full bg-slate-100">
              <img src={selectedProperty.image} alt={selectedProperty.name} className="w-full h-full object-cover" />
              <button 
                onClick={() => setIsPropertyModalOpen(false)}
                className="absolute top-3 right-3 p-1.5 bg-black/60 text-white hover:bg-black rounded-full transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
              <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-xs text-white px-3 py-1 rounded-lg text-xs font-bold">
                {selectedProperty.type} • {selectedProperty.roomsCount} Rooms • {selectedProperty.floorsCount} Floors
              </div>
            </div>

            <div className="p-6 overflow-y-auto space-y-4 text-xs">
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-slate-900">{selectedProperty.name}</h3>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${selectedProperty.status === 'Active' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-rose-50 text-rose-700 border border-rose-200'}`}>
                    {selectedProperty.status}
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-mono mt-0.5">Property ID: {selectedProperty.id}</p>
                <p className="text-xs text-slate-600 mt-1"><strong>Managed by Partner:</strong> {selectedProperty.partnerName}</p>
              </div>

              <div className="border border-slate-200 rounded-xl p-4 space-y-2">
                <h4 className="font-bold text-slate-800 uppercase tracking-wider text-[11px]">Location & Address</h4>
                <p className="text-slate-600 leading-relaxed">{selectedProperty.fullAddress || selectedProperty.location}</p>
              </div>

              <div className="border border-slate-200 rounded-xl p-4 space-y-2">
                <h4 className="font-bold text-slate-800 uppercase tracking-wider text-[11px]">On-Site Contact</h4>
                <div className="grid grid-cols-2 gap-2 text-slate-600">
                  <div><strong>Person:</strong> {selectedProperty.contactPerson || 'General Manager'}</div>
                  <div><strong>Mobile:</strong> {selectedProperty.mobile || '+91 98765 43210'}</div>
                  <div className="col-span-2"><strong>Email:</strong> {selectedProperty.email || 'info@property.com'}</div>
                </div>
              </div>
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-2">
              <button
                onClick={() => setIsPropertyModalOpen(false)}
                className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold rounded-xl text-xs transition-colors cursor-pointer"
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

export default PartnerProperties;
