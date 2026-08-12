import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, Home, Tent, Building, BedDouble, CheckCircle2, Users, Castle, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import api from '../../../api/axios';

const PROPERTY_TYPE_PK_MAP = {
  hotel: 1,
  apartment: 2,
  resort: 3,
  villas: 4,
  club_house: 5,
  hostel: 6
};

const PropertyType = () => {
  const [selectedType, setSelectedType] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastType, setToastType] = useState('success');
  const [toastMessage, setToastMessage] = useState('');
  const [toastSubMessage, setToastSubMessage] = useState('');
  const navigate = useNavigate();

  const propertyTypes = [
    {
      id: 'hotel',
      name: 'Hotel',
      description: 'Standard lodging with private rooms and services',
      icon: Building2
    },
    {
      id: 'resort',
      name: 'Resort',
      description: 'Large property with recreational facilities',
      icon: Tent
    },
    {
      id: 'homestay',
      name: 'Home Stay',
      description: 'A private home where guests stay with locals',
      icon: Home
    },
    {
      id: 'apartment',
      name: 'Apartment',
      description: 'Furnished residential unit rented as a whole',
      icon: Building
    },
    {
      id: 'hostel',
      name: 'Hostel',
      description: 'Budget-friendly shared accommodation',
      icon: BedDouble
    },
    {
      id: 'club_house',
      name: 'Club House',
      description: 'Private club with events, dining and recreational amenities',
      icon: Users
    },
    {
      id: 'villas',
      name: 'Villas',
      description: 'Luxury standalone homes with private gardens and pools',
      icon: Castle
    }
  ];

  const showNotification = (type, message, subMessage = '') => {
    setToastType(type);
    setToastMessage(message);
    setToastSubMessage(subMessage);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleContinue = async (e) => {
    e.preventDefault();
    if (!selectedType) return;

    const businessOwnerId = localStorage.getItem('business_owner_id');
    if (!businessOwnerId) {
      showNotification('error', 'Missing ID', 'Please complete the previous registration step');
      return;
    }

    const propertyTypePk = PROPERTY_TYPE_PK_MAP[selectedType];
    if (propertyTypePk === undefined) {
      showNotification('error', 'Invalid Selection', 'This property type is not currently supported');
      return;
    }

    setIsSaving(true);
    try {
      const payload = {
        property_type: propertyTypePk,
        business_owner_id: parseInt(businessOwnerId, 10)
      };

      const response = await api.post('/property-details-create/', payload);

      if (response.data?.id) {
        localStorage.setItem('partner_property_id', response.data.id);
      }
      localStorage.setItem('partner_property_type', selectedType);
      localStorage.setItem('partner_property_type_pk', propertyTypePk.toString());

      showNotification('success', 'Property Type Saved', 'Moving to next step...');

      setTimeout(() => {
        navigate('/list-your-place/package');
      }, 800);
    } catch (error) {
      const errorMsg = error.response?.data?.detail || 'Failed to save property type. Please try again.';
      showNotification('error', 'Save Failed', errorMsg);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="p-6 sm:p-8 flex flex-col justify-start overflow-y-auto h-full scrollbar-thin scrollbar-thumb-slate-200 bg-white relative">

      {/* Toast Notification */}
      {showToast && (
        <div className={`absolute top-4 right-4 px-4 py-3 rounded-xl shadow-lg flex items-center gap-3 animate-in fade-in slide-in-from-top-4 z-50 ${
          toastType === 'success'
            ? 'bg-emerald-50 border border-emerald-200 text-emerald-700'
            : 'bg-red-50 border border-red-200 text-red-700'
        }`}>
          {toastType === 'success' ? (
            <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />
          ) : (
            <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />
          )}
          <div className="flex flex-col">
            <span className="text-sm font-bold">{toastMessage}</span>
            {toastSubMessage && (
              <span className={`text-xs font-semibold ${
                toastType === 'success' ? 'text-emerald-600/80' : 'text-red-600/80'
              }`}>{toastSubMessage}</span>
            )}
          </div>
        </div>
      )}
      
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-1 tracking-tight">Property Type</h1>
        <h2 className="text-[10px] sm:text-[11px] font-bold text-[#2563eb] uppercase tracking-wider mb-1">
          Category of property
        </h2>
        <p className="text-[11px] sm:text-xs font-semibold text-slate-400">
          Select the category that best describes your property
        </p>
      </div>

      <form onSubmit={handleContinue} className="flex-1 flex flex-col">
        
        {/* Selection Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1 content-start">
          {propertyTypes.map((type) => {
            const isSelected = selectedType === type.id;
            const Icon = type.icon;
            
            return (
              <div
                key={type.id}
                onClick={() => setSelectedType(type.id)}
                className={`relative cursor-pointer flex items-start p-4 rounded-xl border-2 transition-all duration-200 ${
                  isSelected 
                    ? 'border-[#2563eb] bg-blue-50/50 shadow-md shadow-blue-900/5' 
                    : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <div className={`p-3 rounded-lg mr-4 shrink-0 transition-colors ${
                  isSelected ? 'bg-[#2563eb] text-white' : 'bg-slate-100 text-slate-500'
                }`}>
                  <Icon className="w-6 h-6" />
                </div>
                
                <div className="flex flex-col pr-6">
                  <span className={`text-sm font-bold mb-1 ${isSelected ? 'text-[#2563eb]' : 'text-slate-800'}`}>
                    {type.name}
                  </span>
                  <span className="text-[11px] font-semibold text-slate-500 leading-tight">
                    {type.description}
                  </span>
                </div>

                {isSelected && (
                  <div className="absolute top-4 right-4">
                    <CheckCircle2 className="w-5 h-5 text-[#2563eb]" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex justify-end pt-4 mt-6 border-t border-slate-100 shrink-0">
          <button
            type="submit"
            disabled={!selectedType || isSaving}
            className={`text-white text-xs font-bold px-6 py-2.5 rounded-lg transition-all shadow-sm active:scale-[0.98] flex items-center gap-2 ${
              selectedType && !isSaving
                ? 'bg-[#2563eb] hover:bg-blue-700'
                : 'bg-slate-300 cursor-not-allowed'
            }`}
          >
            {isSaving && <Loader2 className="w-4 h-4 animate-spin" />}
            {isSaving ? 'Saving...' : 'Continue'}
          </button>
        </div>
      </form>
      
    </div>
  );
};

export default PropertyType;
