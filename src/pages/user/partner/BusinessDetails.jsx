import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import api from '../../../api/axios';

const BusinessDetails = () => {
  const [formData, setFormData] = useState({
    ownerName: '',
    mobileNumber: '',
    email: '',
    otp: '',
    ownerAddress: ''
  });
  
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastType, setToastType] = useState('success');
  const [toastMessage, setToastMessage] = useState('');
  const [toastSubMessage, setToastSubMessage] = useState('');
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);
  const [isSavingAddress, setIsSavingAddress] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const showNotification = (type, message, subMessage = '') => {
    setToastType(type);
    setToastMessage(message);
    setToastSubMessage(subMessage);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleSendOtp = async () => {
    if (!formData.ownerName || !formData.mobileNumber || !formData.email) {
      showNotification('error', 'Missing Fields', 'Please fill all fields before sending OTP');
      return;
    }

    setIsSendingOtp(true);
    try {
      const payload = {
        owner_name: formData.ownerName,
        mobile: formData.mobileNumber,
        email: formData.email
      };

      const response = await api.post('/property-owner-register-otp/', payload);

      localStorage.setItem('business_owner_id', response.data.business_owner_id);
      localStorage.setItem('business_owner_email', response.data.email);

      setOtpSent(true);
      showNotification('success', 'OTP Sent Successfully', `Code sent to ${formData.email}`);
    } catch (error) {
      const errorMsg = error.response?.data?.detail || 'Failed to send OTP. Please try again.';
      showNotification('error', 'OTP Send Failed', errorMsg);
    } finally {
      setIsSendingOtp(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (!formData.otp) {
      showNotification('error', 'Missing OTP', 'Please enter the OTP before verifying');
      return;
    }

    const storedEmail = localStorage.getItem('business_owner_email') || formData.email;
    if (!storedEmail) {
      showNotification('error', 'Email Missing', 'Please send OTP first before verifying');
      return;
    }

    setIsVerifyingOtp(true);
    try {
      const payload = {
        email: storedEmail,
        otp: formData.otp
      };

      const response = await api.post('/verifypropertyownerotp/', payload);

      if (response.data.email_verified) {
        localStorage.setItem('business_owner_email', response.data.email);
        localStorage.setItem('email_verified', 'true');
      }

      setOtpVerified(true);
      showNotification('success', 'OTP Verified Successfully', response.data.detail || 'Your email has been verified');
    } catch (error) {
      const errorMsg = error.response?.data?.detail || 'Invalid OTP. Please try again.';
      showNotification('error', 'OTP Verification Failed', errorMsg);
    } finally {
      setIsVerifyingOtp(false);
    }
  };

  const handleContinue = async (e) => {
    e.preventDefault();

    const businessOwnerId = localStorage.getItem('business_owner_id');
    if (!businessOwnerId) {
      showNotification('error', 'Missing ID', 'Please complete OTP verification first');
      return;
    }

    if (!formData.ownerAddress.trim()) {
      showNotification('error', 'Missing Address', 'Please enter your residential address');
      return;
    }

    setIsSavingAddress(true);
    try {
      const payload = {
        business_owner_id: parseInt(businessOwnerId, 10),
        residential_address: formData.ownerAddress.trim()
      };

      const response = await api.post('/business-owner-address-update/', payload);

      localStorage.setItem('residential_address', response.data.residential_address);

      showNotification('success', 'Address Saved', response.data.detail || 'Address updated successfully');

      setTimeout(() => {
        navigate('/list-your-place/type');
      }, 800);
    } catch (error) {
      const errorMsg = error.response?.data?.detail || 'Failed to save address. Please try again.';
      showNotification('error', 'Save Failed', errorMsg);
    } finally {
      setIsSavingAddress(false);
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
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-1 tracking-tight">Register</h1>
        <h2 className="text-[10px] sm:text-[11px] font-bold text-[#2563eb] uppercase tracking-wider mb-1">
          Your Business Details
        </h2>
        <p className="text-[11px] sm:text-xs font-semibold text-slate-400">
          Enter your primary contact and property information
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleContinue} className="space-y-4">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="relative">
            <input
              type="text"
              id="ownerName"
              name="ownerName"
              value={formData.ownerName}
              onChange={handleChange}
              required
              placeholder=" "
              className="block px-2.5 pb-2.5 pt-3 w-full text-xs sm:text-sm font-semibold text-slate-800 bg-transparent rounded-lg border border-slate-200 appearance-none focus:outline-none focus:ring-0 focus:border-[#2563eb] peer transition-colors shadow-sm"
            />
            <label
              htmlFor="ownerName"
              className="absolute text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-400 duration-300 transform -translate-y-3.5 scale-75 top-1.5 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-focus:text-[#2563eb] peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-1.5 peer-focus:scale-75 peer-focus:-translate-y-3.5 left-1 cursor-text"
            >
              Owner Name
            </label>
          </div>
          
          <div className="relative">
            <input
              type="tel"
              id="mobileNumber"
              name="mobileNumber"
              value={formData.mobileNumber}
              onChange={handleChange}
              required
              placeholder=" "
              className="block px-2.5 pb-2.5 pt-3 w-full text-xs sm:text-sm font-semibold text-slate-800 bg-transparent rounded-lg border border-slate-200 appearance-none focus:outline-none focus:ring-0 focus:border-[#2563eb] peer transition-colors shadow-sm"
            />
            <label
              htmlFor="mobileNumber"
              className="absolute text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-400 duration-300 transform -translate-y-3.5 scale-75 top-1.5 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-focus:text-[#2563eb] peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-1.5 peer-focus:scale-75 peer-focus:-translate-y-3.5 left-1 cursor-text"
            >
              Mobile Number
            </label>
          </div>
        </div>

        <div className="flex gap-2">
          <div className="relative flex-grow">
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder=" "
              className="block px-2.5 pb-2.5 pt-3 w-full text-xs sm:text-sm font-semibold text-slate-800 bg-transparent rounded-lg border border-slate-200 appearance-none focus:outline-none focus:ring-0 focus:border-[#2563eb] peer transition-colors shadow-sm"
            />
            <label
              htmlFor="email"
              className="absolute text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-400 duration-300 transform -translate-y-3.5 scale-75 top-1.5 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-focus:text-[#2563eb] peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-1.5 peer-focus:scale-75 peer-focus:-translate-y-3.5 left-1 cursor-text"
            >
              Email Address
            </label>
          </div>
          <button
            type="button"
            onClick={handleSendOtp}
            disabled={isSendingOtp}
            className="shrink-0 bg-[#0F172A] hover:bg-slate-800 disabled:bg-slate-400 disabled:cursor-not-allowed text-white text-xs font-bold px-4 py-2.5 rounded-lg transition-all shadow-sm active:scale-[0.98] flex items-center gap-2"
          >
            {isSendingOtp && <Loader2 className="w-4 h-4 animate-spin" />}
            {isSendingOtp ? 'Sending...' : 'Send OTP'}
          </button>
        </div>

        <div className="flex gap-2 animate-in fade-in slide-in-from-top-2">
          <div className="relative flex-grow">
            <input
              type="text"
              id="otp"
              name="otp"
              value={formData.otp}
              onChange={handleChange}
              required
              disabled={!otpSent || otpVerified}
              placeholder=" "
              className={`block px-2.5 pb-2.5 pt-3 w-full text-xs sm:text-sm font-semibold rounded-lg border appearance-none focus:outline-none focus:ring-0 focus:border-[#2563eb] peer transition-colors shadow-sm ${
                !otpSent || otpVerified
                  ? 'bg-slate-50 border-slate-100 text-slate-400 cursor-not-allowed'
                  : 'text-slate-800 bg-transparent border-slate-200'
              }`}
            />
            <label
              htmlFor="otp"
              className={`absolute text-[10px] sm:text-xs font-bold uppercase tracking-wider duration-300 transform -translate-y-3.5 scale-75 top-1.5 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-focus:text-[#2563eb] peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-1.5 peer-focus:scale-75 peer-focus:-translate-y-3.5 left-1 cursor-text ${
                !otpSent || otpVerified ? 'text-slate-400' : 'text-slate-400'
              }`}
            >
              {otpVerified ? 'OTP Verified' : 'Verify OTP'}
            </label>
          </div>
          <button
            type="button"
            onClick={handleVerifyOtp}
            disabled={!otpSent || isVerifyingOtp || otpVerified}
            className={`shrink-0 text-white text-xs font-bold px-4 py-2.5 rounded-lg transition-all shadow-sm active:scale-[0.98] flex items-center gap-2 ${
              otpVerified
                ? 'bg-emerald-600 cursor-default'
                : 'bg-[#0F172A] hover:bg-slate-800 disabled:bg-slate-400 disabled:cursor-not-allowed'
            }`}
          >
            {isVerifyingOtp && <Loader2 className="w-4 h-4 animate-spin" />}
            {otpVerified ? (
              <>
                <CheckCircle className="w-4 h-4" />
                Verified
              </>
            ) : isVerifyingOtp ? (
              'Verifying...'
            ) : (
              'Verify OTP'
            )}
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 pt-1">
          <div className="relative">
            <input
              type="text"
              id="ownerAddress"
              name="ownerAddress"
              value={formData.ownerAddress}
              onChange={handleChange}
              required
              disabled={!otpVerified}
              placeholder=" "
              className={`block px-2.5 pb-2.5 pt-3 w-full text-xs sm:text-sm font-semibold rounded-lg border appearance-none focus:outline-none focus:ring-0 focus:border-[#2563eb] peer transition-colors shadow-sm ${
                !otpVerified
                  ? 'bg-slate-50 border-slate-100 text-slate-400 cursor-not-allowed'
                  : 'text-slate-800 bg-transparent border-slate-200'
              }`}
            />
            <label
              htmlFor="ownerAddress"
              className="absolute text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-400 duration-300 transform -translate-y-3.5 scale-75 top-1.5 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-focus:text-[#2563eb] peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-1.5 peer-focus:scale-75 peer-focus:-translate-y-3.5 left-1 cursor-text"
            >
              Owner's Residential Address
            </label>
            {!otpVerified && (
              <p className="text-[10px] text-slate-400 font-semibold mt-1.5 flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5" />
                Verify OTP first to enable this field
              </p>
            )}
          </div>
        </div>

        <div className="flex justify-end pt-4 mt-2 shrink-0">
          <button
            type="submit"
            disabled={!otpVerified || isSavingAddress}
            className={`text-white text-xs font-bold px-6 py-2.5 rounded-lg transition-all shadow-sm active:scale-[0.98] flex items-center gap-2 ${
              otpVerified && !isSavingAddress
                ? 'bg-[#2563eb] hover:bg-blue-700'
                : 'bg-slate-300 cursor-not-allowed'
            }`}
          >
            {isSavingAddress && <Loader2 className="w-4 h-4 animate-spin" />}
            {isSavingAddress ? 'Saving...' : 'Continue'}
          </button>
        </div>

      </form>
    </div>
  );
};

export default BusinessDetails;
