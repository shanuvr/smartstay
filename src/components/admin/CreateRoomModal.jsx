import React, { useState, useEffect } from 'react';
import { X, UploadCloud } from 'lucide-react';
import api from '../../api/axios';

const bedTypeMap = {
  king: 'one_king_bed',
  queen: 'one_queen_bed',
  twin: 'two_single_beds',
  double: 'one_double_bed',
};

const roomViewMap = {
  city: 'City View',
  pool: 'Pool View',
  garden: 'Garden View',
  ocean: 'Ocean View',
};

const CreateRoomModal = ({ isOpen, onClose }) => {
  const [amenitiesList, setAmenitiesList] = useState([]);
  const [selectedAmenities, setSelectedAmenities] = useState({});
  const [roomTypes, setRoomTypes] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [roomImage, setRoomImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [formData, setFormData] = useState({
    room_name: '',
    room_type: '',
    room_size: '',
    room_view: '',
    max_adults: 2,
    max_children: 1,
    bed_type: 'king',
    base_rate: '',
    num_units: 5,
  });

  useEffect(() => {
    if (isOpen) {
      const fetchModalData = async () => {
        try {
          const [amenitiesRes, roomTypesRes] = await Promise.all([
            api.get('/room-amenities/'),
            api.get('/room-types/'),
          ]);
          setAmenitiesList(amenitiesRes.data);
          const initialSelected = {};
          amenitiesRes.data.forEach((amenity) => {
            initialSelected[amenity.id] = false;
          });
          setSelectedAmenities(initialSelected);
          if (Array.isArray(roomTypesRes.data)) {
            setRoomTypes(roomTypesRes.data);
          }
        } catch (error) {
          console.error('Failed to fetch modal data:', error);
        }
      };
      fetchModalData();
      setFormData({
        room_name: '',
        room_type: '',
        room_size: '',
        room_view: '',
        max_adults: 2,
        max_children: 1,
        bed_type: 'king',
        base_rate: '',
        num_units: 5,
      });
      setRoomImage(null);
      setImagePreview(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const toggleAmenity = (id) => setSelectedAmenities(prev => ({ ...prev, [id]: !prev[id] }));

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      setRoomImage(file);
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleCreateRoom = async () => {
    setIsLoading(true);
    try {
      const amenitiesArray = Object.entries(selectedAmenities)
        .filter(([, selected]) => selected)
        .map(([id]) => id);
      const amenities = amenitiesArray.join(',');

      const formPayload = new FormData();
      formPayload.append('property', 1);
      if (formData.room_type) {
        formPayload.append('roomtype', formData.room_type);
      }
      formPayload.append('room_name', formData.room_name);
      formPayload.append('room_size', formData.room_size);
      formPayload.append('room_view', roomViewMap[formData.room_view] || formData.room_view);
      formPayload.append('max_adults', formData.max_adults);
      formPayload.append('max_children', formData.max_children);
      formPayload.append('bed_type', bedTypeMap[formData.bed_type] || formData.bed_type);
      formPayload.append('base_rate', formData.base_rate);
      formPayload.append('units_available', formData.num_units);
      formPayload.append('amenities', amenities);
      if (roomImage) {
        formPayload.append('room_image', roomImage);
      }

      await api.post('/rooms/', formPayload, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      onClose();
    } catch (error) {
      console.error('Failed to create room:', error);
      alert('Failed to create room. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 shrink-0">
          <h2 className="text-lg font-bold text-slate-800">Create New Room</h2>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto flex-1 flex flex-col gap-5">
          
          {/* Basic Details */}
          <div>
            <h3 className="text-[11px] font-bold text-slate-800 mb-3 uppercase tracking-widest bg-slate-50 inline-block px-3 py-1 rounded-md">Basic Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="relative">
                <input type="text" id="room_name" value={formData.room_name} onChange={handleChange} className="block px-4 pb-2.5 pt-4 w-full text-sm text-slate-900 bg-white rounded-lg border border-slate-200 appearance-none focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 peer" placeholder=" " />
                <label htmlFor="room_name" className="absolute text-sm text-slate-500 duration-200 transform -translate-y-4 scale-[0.8] top-2 z-10 origin-[0] bg-white px-1 peer-focus:px-1 peer-focus:text-blue-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-[0.8] peer-focus:-translate-y-4 left-3 cursor-text">
                  Room Name
                </label>
              </div>
              <div className="relative">
                <select id="room_type" value={formData.room_type} onChange={handleChange} className="block px-4 pb-2.5 pt-4 w-full text-sm text-slate-900 bg-white rounded-lg border border-slate-200 appearance-none focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 peer">
                  <option value="">Select Room Type</option>
                  {roomTypes.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.roomtype}
                    </option>
                  ))}
                </select>
                <label htmlFor="room_type" className="absolute text-sm text-slate-500 duration-200 transform -translate-y-4 scale-[0.8] top-2 z-10 origin-[0] bg-white px-1 peer-focus:px-1 peer-focus:text-blue-600 left-3 cursor-pointer">
                  Room Type
                </label>
              </div>
              <div className="relative">
                <input type="number" id="room_size" value={formData.room_size} onChange={handleChange} className="block px-4 pb-2.5 pt-4 w-full text-sm text-slate-900 bg-white rounded-lg border border-slate-200 appearance-none focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 peer" placeholder=" " />
                <label htmlFor="room_size" className="absolute text-sm text-slate-500 duration-200 transform -translate-y-4 scale-[0.8] top-2 z-10 origin-[0] bg-white px-1 peer-focus:px-1 peer-focus:text-blue-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-[0.8] peer-focus:-translate-y-4 left-3 cursor-text">
                  Room Size (sq.m)
                </label>
              </div>
              <div className="relative">
                <select id="room_view" value={formData.room_view} onChange={handleChange} className="block px-4 pb-2.5 pt-4 w-full text-sm text-slate-900 bg-white rounded-lg border border-slate-200 appearance-none focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 peer">
                  <option value="" disabled hidden></option>
                  <option value="city">City View</option>
                  <option value="pool">Pool View</option>
                  <option value="garden">Garden View</option>
                  <option value="ocean">Ocean View</option>
                </select>
                <label htmlFor="room_view" className="absolute text-sm text-slate-500 duration-200 transform -translate-y-4 scale-[0.8] top-2 z-10 origin-[0] bg-white px-1 peer-focus:px-1 peer-focus:text-blue-600 left-3 cursor-pointer">
                  Room View
                </label>
              </div>
            </div>
          </div>

          {/* Occupancy & Beds */}
          <div>
            <h3 className="text-[11px] font-bold text-slate-800 mb-3 uppercase tracking-widest bg-slate-50 inline-block px-3 py-1 rounded-md">Occupancy & Beds</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative">
                <input type="number" id="max_adults" value={formData.max_adults} onChange={handleChange} className="block px-4 pb-2.5 pt-4 w-full text-sm text-slate-900 bg-white rounded-lg border border-slate-200 appearance-none focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 peer" placeholder=" " />
                <label htmlFor="max_adults" className="absolute text-sm text-slate-500 duration-200 transform -translate-y-4 scale-[0.8] top-2 z-10 origin-[0] bg-white px-1 peer-focus:px-1 peer-focus:text-blue-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-[0.8] peer-focus:-translate-y-4 left-3 cursor-text">
                  Max Adults
                </label>
              </div>
              <div className="relative">
                <input type="number" id="max_children" value={formData.max_children} onChange={handleChange} className="block px-4 pb-2.5 pt-4 w-full text-sm text-slate-900 bg-white rounded-lg border border-slate-200 appearance-none focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 peer" placeholder=" " />
                <label htmlFor="max_children" className="absolute text-sm text-slate-500 duration-200 transform -translate-y-4 scale-[0.8] top-2 z-10 origin-[0] bg-white px-1 peer-focus:px-1 peer-focus:text-blue-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-[0.8] peer-focus:-translate-y-4 left-3 cursor-text">
                  Max Children
                </label>
              </div>
              <div className="relative">
                <select id="bed_type" value={formData.bed_type} onChange={handleChange} className="block px-4 pb-2.5 pt-4 w-full text-sm text-slate-900 bg-white rounded-lg border border-slate-200 appearance-none focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 peer">
                  <option value="king">1 King Bed</option>
                  <option value="queen">1 Queen Bed</option>
                  <option value="twin">2 Single Beds</option>
                  <option value="double">1 Double Bed</option>
                </select>
                <label htmlFor="bed_type" className="absolute text-sm text-slate-500 duration-200 transform -translate-y-4 scale-[0.8] top-2 z-10 origin-[0] bg-white px-1 peer-focus:px-1 peer-focus:text-blue-600 left-3 cursor-pointer">
                  Bed Type
                </label>
              </div>
            </div>
          </div>

          {/* Pricing & Inventory */}
          <div>
            <h3 className="text-[11px] font-bold text-slate-800 mb-3 uppercase tracking-widest bg-slate-50 inline-block px-3 py-1 rounded-md">Pricing & Inventory</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="relative">
                <input type="number" id="base_rate" value={formData.base_rate} onChange={handleChange} className="block px-4 pb-2.5 pt-4 w-full text-sm text-slate-900 bg-white rounded-lg border border-slate-200 appearance-none focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 peer" placeholder=" " />
                <label htmlFor="base_rate" className="absolute text-sm text-slate-500 duration-200 transform -translate-y-4 scale-[0.8] top-2 z-10 origin-[0] bg-white px-1 peer-focus:px-1 peer-focus:text-blue-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-[0.8] peer-focus:-translate-y-4 left-3 cursor-text">
                  Base Rate (₹ per night)
                </label>
              </div>
              <div className="relative">
                <input type="number" id="num_units" value={formData.num_units} onChange={handleChange} className="block px-4 pb-2.5 pt-4 w-full text-sm text-slate-900 bg-white rounded-lg border border-slate-200 appearance-none focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 peer" placeholder=" " />
                <label htmlFor="num_units" className="absolute text-sm text-slate-500 duration-200 transform -translate-y-4 scale-[0.8] top-2 z-10 origin-[0] bg-white px-1 peer-focus:px-1 peer-focus:text-blue-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-[0.8] peer-focus:-translate-y-4 left-3 cursor-text">
                  Number of Units Available
                </label>
              </div>
            </div>
          </div>

          {/* Amenities & Photos */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div>
              <h3 className="text-[11px] font-bold text-slate-800 mb-3 uppercase tracking-widest bg-slate-50 inline-block px-3 py-1 rounded-md">Room Amenities</h3>
              <div className="space-y-3 pl-1">
                {amenitiesList.map((amenity) => (
                  <label key={amenity.id} className="flex items-center gap-2 cursor-pointer group">
                    <input type="checkbox" checked={selectedAmenities[amenity.id] || false} onChange={() => toggleAmenity(amenity.id)} className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500" />
                    <span className="text-sm font-medium text-slate-600 group-hover:text-slate-800 transition-colors">{amenity.amenity_name}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-[11px] font-bold text-slate-800 mb-3 uppercase tracking-widest bg-slate-50 inline-block px-3 py-1 rounded-md">Room Photo</h3>
              <label className="w-full h-[140px] border-2 border-dashed border-slate-300 hover:border-blue-500 rounded-xl flex flex-col items-center justify-center text-slate-400 hover:text-blue-500 transition-colors cursor-pointer bg-slate-50/50 hover:bg-blue-50/50 group overflow-hidden relative">
                <input type="file" accept="image/jpeg,image/png,image/jpg" onChange={handleImageChange} className="hidden" />
                {imagePreview ? (
                  <img src={imagePreview} alt="Room preview" className="w-full h-full object-cover" />
                ) : (
                  <>
                    <UploadCloud size={24} className="mb-2 group-hover:scale-110 transition-transform" />
                    <span className="text-sm font-bold text-slate-500 group-hover:text-blue-600">Upload thumbnail</span>
                    <span className="text-xs text-slate-400 mt-1 font-medium">JPG, PNG up to 2MB</span>
                  </>
                )}
              </label>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-slate-100 bg-white shrink-0">
          <button onClick={onClose} disabled={isLoading} className="px-5 py-2 text-sm font-bold text-slate-500 hover:text-slate-800 hover:bg-slate-50 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
            Cancel
          </button>
          <button onClick={handleCreateRoom} disabled={isLoading} className="px-5 py-2 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 rounded-lg transition-colors shadow-sm shadow-blue-600/20 disabled:opacity-50 disabled:cursor-not-allowed">
            {isLoading ? 'Creating...' : 'Create Room'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateRoomModal;
