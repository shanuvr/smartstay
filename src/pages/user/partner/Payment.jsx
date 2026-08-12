import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, CheckCircle2, ShieldCheck, ArrowRight, Wallet, Info, Loader2, AlertCircle } from 'lucide-react';
import api from '../../../api/axios';

const FloatingInput = ({ type = 'text', id, label, required = false, value, onChange }) => (
  <div className="relative">
    <input
      type={type}
      id={id}
      name={id}
      value={value}
      onChange={onChange}
      required={required}
      placeholder=" "
      className="block px-2.5 pb-2.5 pt-3 w-full text-xs sm:text-sm font-semibold text-slate-800 bg-transparent rounded-lg border border-slate-200 appearance-none focus:outline-none focus:ring-0 focus:border-[#2563eb] peer transition-colors shadow-sm"
    />
    <label
      htmlFor={id}
      className="absolute text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-400 duration-300 transform -translate-y-3.5 scale-75 top-1.5 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-focus:text-[#2563eb] peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-1.5 peer-focus:scale-75 peer-focus:-translate-y-3.5 left-1 cursor-text"
    >
      {label}
    </label>
  </div>
);

const Payment = () => {
  const navigate = useNavigate();
  const [payoutMethod, setPayoutMethod] = useState('bank');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastType, setToastType] = useState('success');
  const [toastMessage, setToastMessage] = useState('');
  const [toastSubMessage, setToastSubMessage] = useState('');

  const [bankData, setBankData] = useState({
    accountName: '',
    accountNumber: '',
    ifscCode: '',
    bankName: '',
    upiId: ''
  });

  const handleChange = (e) => {
    setBankData({ ...bankData, [e.target.name]: e.target.value });
  };

  const showNotification = (type, message, subMessage = '') => {
    setToastType(type);
    setToastMessage(message);
    setToastSubMessage(subMessage);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const businessOwnerId = localStorage.getItem('business_owner_id');
    if (!businessOwnerId) {
      showNotification('error', 'Missing Session Data', 'Please complete the previous registration steps first');
      return;
    }

    setIsSubmitting(true);
    
    try {
      let payload;
      
      if (payoutMethod === 'bank') {
        payload = {
          business_owner_id: parseInt(businessOwnerId, 10),
          payment_method: 'Bank Transfer',
          account_holder_name: bankData.accountName.trim(),
          bank_name: bankData.bankName.trim(),
          ifsc_code: bankData.ifscCode.trim(),
          account_number: bankData.accountNumber.trim(),
          upiid: bankData.upiId.trim()
        };
      } else {
        payload = {
          business_owner_id: parseInt(businessOwnerId, 10),
          payment_method: 'UPI',
          upiid: bankData.upiId.trim()
        };
      }

      const response = await api.post('/payout-details/', payload);

      if (response.data?.payout_details_id) {
        localStorage.setItem('payout_details_id', response.data.payout_details_id.toString());
      }
      if (response.data?.detail) {
        showNotification('success', 'Details Saved', response.data.detail);
      }

      setIsSubmitting(false);
      setIsSuccess(true);
    } catch (error) {
      setIsSubmitting(false);
      const errorMsg = error.response?.data?.detail || 'Failed to save payout details. Please try again.';
      showNotification('error', 'Save Failed', errorMsg);
    }
  };

  if (isSuccess) {
    return (
      <div className="p-6 sm:p-8 flex flex-col items-center justify-center h-full bg-white text-center">
        <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mb-6 shadow-sm">
          <CheckCircle2 className="w-12 h-12 text-emerald-600" />
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-3 tracking-tight">Registration Submitted Successfully!</h1>
        <p className="text-sm font-semibold text-slate-500 mb-4 max-w-md">
          Your property registration and billing details have been submitted for review.
        </p>
        <div className="bg-blue-50 border border-blue-200 rounded-xl px-6 py-4 mb-4 max-w-md">
          <p className="text-sm font-bold text-[#2563eb] mb-1">
            What happens next?
          </p>
          <p className="text-xs font-semibold text-blue-600/90">
            You will receive a confirmation email once the portal owner approves your property listing.
          </p>
        </div>
      </div>
    );
  }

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
            <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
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
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-1 tracking-tight">Commission Billing Setup</h1>
          <h2 className="text-[10px] sm:text-[11px] font-bold text-[#2563eb] uppercase tracking-wider mb-1">
            Step 5 of 5
          </h2>
          <p className="text-[11px] sm:text-xs font-semibold text-slate-400">
            Provide a payment method to automatically pay your 15% monthly commission invoices
          </p>
        </div>
        <div className="flex items-center gap-2 text-emerald-700 bg-emerald-50 px-3 py-2 rounded-xl border border-emerald-200">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span className="text-[10px] font-extrabold uppercase tracking-wider">₹0 Upfront Registration</span>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Payout Form */}
        <div className="flex-1 space-y-6">
          <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest mb-4 border-b border-slate-100 pb-2">
            Select Billing Method
          </h3>
          
          <div className="grid grid-cols-2 gap-3">
            <div 
              onClick={() => setPayoutMethod('bank')}
              className={`cursor-pointer p-4 rounded-xl border-2 flex items-center gap-3 transition-all duration-200 ${
                payoutMethod === 'bank' ? 'border-[#2563eb] bg-blue-50/50 shadow-sm' : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <Building2 className={`w-6 h-6 ${payoutMethod === 'bank' ? 'text-[#2563eb]' : 'text-slate-400'}`} />
              <div>
                <span className={`text-xs font-bold block ${payoutMethod === 'bank' ? 'text-[#2563eb]' : 'text-slate-700'}`}>Direct Bank Mandate</span>
                <span className="text-[10px] text-slate-400 font-semibold">Monthly NACH Auto-Debit</span>
              </div>
            </div>
            <div 
              onClick={() => setPayoutMethod('upi')}
              className={`cursor-pointer p-4 rounded-xl border-2 flex items-center gap-3 transition-all duration-200 ${
                payoutMethod === 'upi' ? 'border-[#2563eb] bg-blue-50/50 shadow-sm' : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <Wallet className={`w-6 h-6 ${payoutMethod === 'upi' ? 'text-[#2563eb]' : 'text-slate-400'}`} />
              <div>
                <span className={`text-xs font-bold block ${payoutMethod === 'upi' ? 'text-[#2563eb]' : 'text-slate-700'}`}>UPI AutoPay</span>
                <span className="text-[10px] text-slate-400 font-semibold">Monthly UPI Mandate</span>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            
            {payoutMethod === 'bank' && (
              <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
                <FloatingInput id="accountName" label="Account Holder Name" value={bankData.accountName} onChange={handleChange} required />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FloatingInput id="bankName" label="Bank Name" value={bankData.bankName} onChange={handleChange} required />
                  <FloatingInput id="ifscCode" label="IFSC Code" value={bankData.ifscCode} onChange={handleChange} required />
                </div>
                <FloatingInput id="accountNumber" label="Account Number" type="password" value={bankData.accountNumber} onChange={handleChange} required />
                <FloatingInput id="upiId" label="UPI VPA ID (Optional for Bank)" value={bankData.upiId} onChange={handleChange} />
              </div>
            )}

            {payoutMethod === 'upi' && (
              <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
                <FloatingInput id="upiId" label="Enter UPI VPA ID (e.g. name@okhdfcbank)" value={bankData.upiId} onChange={handleChange} required />
                <p className="text-[11px] font-semibold text-slate-400">Monthly commission invoices will be automatically debited from this UPI ID.</p>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#2563eb] hover:bg-blue-700 text-white text-sm font-bold px-8 py-3.5 rounded-xl transition-all shadow-md active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-70 mt-6"
            >
              {isSubmitting ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <span>Save Billing Details & Finish Listing</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Breakdown Card */}
        <div className="w-full lg:w-80 bg-slate-50 border border-slate-200 rounded-2xl p-6 h-fit shrink-0">
          <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest mb-4">
            Commission Model Summary
          </h3>
          
          <div className="space-y-3 mb-6 text-xs font-semibold text-slate-600">
            <div className="flex justify-between items-center py-2 border-b border-slate-200">
              <span>Registration Fee</span>
              <span className="font-extrabold text-emerald-600 uppercase">FREE (₹0)</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-slate-200">
              <span>Your Revenue</span>
              <span className="font-bold text-slate-900">Paid Directly to You</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-slate-200">
              <span>SmartStay Commission</span>
              <span className="font-bold text-slate-900">15% per booking</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span>Billing Cycle</span>
              <span className="font-bold text-slate-900">Monthly (End of Month)</span>
            </div>
          </div>

          <div className="bg-blue-50 text-[#2563eb] text-[11px] font-semibold p-3.5 rounded-xl flex gap-2 border border-blue-100">
            <Info className="w-4 h-4 shrink-0 mt-0.5" />
            <p>You receive guest payments directly. SmartStay will automatically invoice and debit your 15% commission at the end of every month.</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Payment;
