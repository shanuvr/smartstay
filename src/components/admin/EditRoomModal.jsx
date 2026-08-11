import React, { useState, useEffect } from 'react';
import { X, UploadCloud, Layers } from 'lucide-react';
import api from '../../api/axios';
import { getMasterFloors } from '../../pages/admin/settings/FloorMaster';

const bedTypeMap = {
  king: 'one_king_bed',
  queen: 'one_queen_bed',
  twin: 'two_single_beds',
  double: 'one_double_bed',
};

const reverseBedTypeMap = {
  one_king_bed: 'king',
  one_queen_bed: 'queen',
  two_single_beds: 'twin',
  one_double_bed: 'double',
};

const roomViewMap = {
  city: 'City View',
  pool: 'Pool View',
  garden: 'Garden View',
  ocean: 'Ocean View',
};

const reverseRoomViewMap = {
  'City View': 'city',
  'Pool View': 'pool',
  'Garden View': 'garden',
  'Ocean View': 'ocean',
};

const EditRoomModal = ({ isOpen, onClose, room }) => {
  const [amenitiesList, setAmenitiesList] = useState([]);
  const [selectedAmenities, setSelectedAmenities] = useState({});
  const [roomTypes, setRoomTypes] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(false);
  const [roomImage, setRoomImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [existingImageUrl, setExistingImageUrl] = useState(null);

  // Floor & Room Assignment State
  const [masterFloors, setMasterFloors] = useState(() => getMasterFloors().filter(f => f.active).map(f => f.name));
  const [selectedFloor, setSelectedFloor] = useState('1st Floor');
  const [roomNumberInput, setRoomNumberInput] = useState('');
  const [roomUnits, setRoomUnits] = useState([]);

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

  const handleAddRoomUnit = () => {
    if (!roomNumberInput.trim()) return;
    const nums = roomNumberInput.split(',').map(n => n.trim()).filter(Boolean);
    const newUnits = nums.map((n, idx) => ({
      id: `u-${Date.now()}-${idx}`,
      floor: selectedFloor,
      number: n,
    }));
    setRoomUnits(prev => [...prev, ...newUnits]);
    setRoomNumberInput('');
  };

  const handleRemoveRoomUnit = (id) => {
    setRoomUnits(prev => prev.filter(u => u.id !== id));
  };

  useEffect(() => {
    if (isOpen && room && room.id) {
      const loadRoomData = async () => {
        setIsFetching(true);
        try {
          const [roomRes, amenitiesRes, roomTypesRes] = await Promise.all([
            api.get(`/rooms/${room.id}/`),
            api.get('/room-amenities/'),
            api.get('/room-types/'),
          ]);
          const detail = roomRes.data;

          if (Array.isArray(roomTypesRes.data)) {
            setRoomTypes(roomTypesRes.data);
          }

          const unitsCount = detail.units_available ?? 3;
          setFormData({
            room_name: detail.room_name || '',
            room_type: detail.roomtype ? (typeof detail.roomtype === 'object' ? detail.roomtype.id : detail.roomtype) : '',
            room_size: detail.room_size || '',
            room_view: reverseRoomViewMap[detail.room_view] || detail.room_view || '',
            max_adults: detail.max_adults ?? 2,
            max_children: detail.max_children ?? 1,
            bed_type: reverseBedTypeMap[detail.bed_type] || detail.bed_type || 'king',
            base_rate: detail.base_rate || '',
            num_units: unitsCount,
          });

          // Generate or assign realistic units based on count and room
          const mockUnits = [];
          for (let i = 0; i < unitsCount; i++) {
            const flIndex = i < 3 ? 1 : 2;
            mockUnits.push({
              id: `u-${room.id}-${i}`,
              floor: `${flIndex}st Floor`,
              number: `${flIndex}0${i + 1}`,
            });
          }
          setRoomUnits(mockUnits);

          setExistingImageUrl(detail.room_image || null);
          setImagePreview(detail.room_image || null);

          const allAmenities = Array.isArray(amenitiesRes.data) ? amenitiesRes.data : [];
          setAmenitiesList(allAmenities);

          const initialSelected = {};
          allAmenities.forEach((a) => { initialSelected[a.id] = false; });
          (detail.amenities || []).forEach((a) => { initialSelected[a.id] = true; });
          setSelectedAmenities(initialSelected);
        } catch (error) {
          console.error('Failed to load room data for edit:', error);
        } finally {
          setIsFetching(false);
        }
      };
      loadRoomData();
      setRoomImage(null);
    }
  }, [isOpen, room]);

  if (!isOpen || !room) return null;

  const toggleAmenity = (id) => setSelectedAmenities(prev => ({ ...prev, [id]: !prev[id] }));

  const handleChange = (e) => {
    const { id, value } = e.target;
    const fieldKey = id.replace('edit_', '');
    setFormData(prev => ({ ...prev, [fieldKey]: value }));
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

  const handleSave = async () => {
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
      formPayload.append('units_available', roomUnits.length || 1);
      formPayload.append('amenities', amenities);
      if (roomImage) {
        formPayload.append('room_image', roomImage);
      }

      await api.put(`/rooms/${room.id}/`, formPayload, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      onClose();
    } catch (error) {
      console.error('Failed to update room:', error);
      alert('Failed to update room. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in fade-in zoom-in duration-200">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 shrink-0">
          <div>
            <h2 className="text-lg font-bold text-slate-800">Edit Room</h2>
            <p className="text-xs text-slate-500 font-mono mt-0.5">ID: {room.id}</p>
          </div>
          <button onClick={onClose} disabled={isLoading} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
            <X size={20} />
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex-1 flex flex-col gap-5">
          {isFetching ? (
            <div className="py-16 text-center text-sm text-slate-400">Loading room details...</div>
          ) : (
            <>
              <div>
                <h3 className="text-[11px] font-bold text-slate-800 mb-3 uppercase tracking-widest bg-slate-50 inline-block px-3 py-1 rounded-md">Basic Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="relative">
                    <input type="text" id="edit_room_name" value={formData.room_name} onChange={handleChange} className="block px-4 pb-2.5 pt-4 w-full text-sm text-slate-900 bg-white rounded-lg border border-slate-200 appearance-none focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 peer" placeholder=" " />
                    <label htmlFor="edit_room_name" className="absolute text-sm text-slate-500 duration-200 transform -translate-y-4 scale-[0.8] top-2 z-10 origin-[0] bg-white px-1 peer-focus:px-1 peer-focus:text-blue-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-[0.8] peer-focus:-translate-y-4 left-3 cursor-text">
                      Room Name
                    </label>
                  </div>
                  <div className="relative">
                    <select id="edit_room_type" value={formData.room_type} onChange={handleChange} className="block px-4 pb-2.5 pt-4 w-full text-sm text-slate-900 bg-white rounded-lg border border-slate-200 appearance-none focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 peer">
                      <option value="">Select Room Type</option>
                      {roomTypes.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.roomtype}
                        </option>
                      ))}
                    </select>
                    <label htmlFor="edit_room_type" className="absolute text-sm text-slate-500 duration-200 transform -translate-y-4 scale-[0.8] top-2 z-10 origin-[0] bg-white px-1 peer-focus:px-1 peer-focus:text-blue-600 left-3 cursor-pointer">
                      Room Type
                    </label>
                  </div>
                  <div className="relative">
                    <input type="number" id="edit_room_size" value={formData.room_size} onChange={handleChange} className="block px-4 pb-2.5 pt-4 w-full text-sm text-slate-900 bg-white rounded-lg border border-slate-200 appearance-none focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 peer" placeholder=" " />
                    <label htmlFor="edit_room_size" className="absolute text-sm text-slate-500 duration-200 transform -translate-y-4 scale-[0.8] top-2 z-10 origin-[0] bg-white px-1 peer-focus:px-1 peer-focus:text-blue-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-[0.8] peer-focus:-translate-y-4 left-3 cursor-text">
                      Room Size (sq.m)
                    </label>
                  </div>
                  <div className="relative">
                    <select id="edit_room_view" value={formData.room_view} onChange={handleChange} className="block px-4 pb-2.5 pt-4 w-full text-sm text-slate-900 bg-white rounded-lg border border-slate-200 appearance-none focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 peer">
                      <option value="" disabled hidden></option>
                      <option value="city">City View</option>
                      <option value="pool">Pool View</option>
                      <option value="garden">Garden View</option>
                      <option value="ocean">Ocean View</option>
                    </select>
                    <label htmlFor="edit_room_view" className="absolute text-sm text-slate-500 duration-200 transform -translate-y-4 scale-[0.8] top-2 z-10 origin-[0] bg-white px-1 peer-focus:px-1 peer-focus:text-blue-600 left-3 cursor-pointer">
                      Room View
                    </label>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-[11px] font-bold text-slate-800 mb-3 uppercase tracking-widest bg-slate-50 inline-block px-3 py-1 rounded-md">Occupancy & Beds</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="relative">
                    <input type="number" id="edit_max_adults" value={formData.max_adults} onChange={handleChange} className="block px-4 pb-2.5 pt-4 w-full text-sm text-slate-900 bg-white rounded-lg border border-slate-200 appearance-none focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 peer" placeholder=" " />
                    <label htmlFor="edit_max_adults" className="absolute text-sm text-slate-500 duration-200 transform -translate-y-4 scale-[0.8] top-2 z-10 origin-[0] bg-white px-1 peer-focus:px-1 peer-focus:text-blue-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-[0.8] peer-focus:-translate-y-4 left-3 cursor-text">
                      Max Adults
                    </label>
                  </div>
                  <div className="relative">
                    <input type="number" id="edit_max_children" value={formData.max_children} onChange={handleChange} className="block px-4 pb-2.5 pt-4 w-full text-sm text-slate-900 bg-white rounded-lg border border-slate-200 appearance-none focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 peer" placeholder=" " />
                    <label htmlFor="edit_max_children" className="absolute text-sm text-slate-500 duration-200 transform -translate-y-4 scale-[0.8] top-2 z-10 origin-[0] bg-white px-1 peer-focus:px-1 peer-focus:text-blue-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-[0.8] peer-focus:-translate-y-4 left-3 cursor-text">
                      Max Children
                    </label>
                  </div>
                  <div className="relative">
                    <select id="edit_bed_type" value={formData.bed_type} onChange={handleChange} className="block px-4 pb-2.5 pt-4 w-full text-sm text-slate-900 bg-white rounded-lg border border-slate-200 appearance-none focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 peer">
                      <option value="king">1 King Bed</option>
                      <option value="queen">1 Queen Bed</option>
                      <option value="twin">2 Single Beds</option>
                      <option value="double">1 Double Bed</option>
                    </select>
                    <label htmlFor="edit_bed_type" className="absolute text-sm text-slate-500 duration-200 transform -translate-y-4 scale-[0.8] top-2 z-10 origin-[0] bg-white px-1 peer-focus:px-1 peer-focus:text-blue-600 left-3 cursor-pointer">
                      Bed Type
                    </label>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-[11px] font-bold text-slate-800 mb-3 uppercase tracking-widest bg-slate-50 inline-block px-3 py-1 rounded-md">Pricing & Inventory</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="relative">
                    <input type="number" id="edit_base_rate" value={formData.base_rate} onChange={handleChange} className="block px-4 pb-2.5 pt-4 w-full text-sm text-slate-900 bg-white rounded-lg border border-slate-200 appearance-none focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 peer" placeholder=" " />
                    <label htmlFor="edit_base_rate" className="absolute text-sm text-slate-500 duration-200 transform -translate-y-4 scale-[0.8] top-2 z-10 origin-[0] bg-white px-1 peer-focus:px-1 peer-focus:text-blue-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-[0.8] peer-focus:-translate-y-4 left-3 cursor-text">
                      Base Rate (₹ per night)
                    </label>
                  </div>
                  <div className="flex items-center justify-between px-4 py-2 bg-slate-50 rounded-lg border border-slate-200">
                    <span className="text-xs font-semibold text-slate-600">Total Configured Units:</span>
                    <span className="text-sm font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">{roomUnits.length} Units</span>
                  </div>
                </div>
              </div>

              {/* Floor & Specific Room Assignment */}
              <div className="border border-slate-200 rounded-xl p-4 bg-slate-50/50">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Assign Floors & Room Numbers</h3>
                    <p className="text-[11px] text-slate-500 mt-0.5">Map multiple rooms across different floors for this category</p>
                  </div>
                  <span className="text-xs font-semibold text-slate-500 bg-white px-2.5 py-1 rounded-md border border-slate-200">
                    {roomUnits.length} Room{roomUnits.length === 1 ? '' : 's'}
                  </span>
                </div>

                {/* Input Row */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 bg-white p-3 rounded-lg border border-slate-200">
                  <div className="sm:col-span-5">
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Select Floor</label>
                    <select 
                      value={selectedFloor} 
                      onChange={(e) => setSelectedFloor(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 text-xs font-semibold rounded-lg px-3 py-2 text-slate-700 focus:outline-none focus:border-blue-500 focus:bg-white"
                    >
                      {masterFloors.map(f => (
                        <option key={f} value={f}>{f}</option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-5">
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Room Number</label>
                    <input 
                      type="text" 
                      value={roomNumberInput} 
                      onChange={(e) => setRoomNumberInput(e.target.value)}
                      onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAddRoomUnit(); } }}
                      placeholder="e.g. 101 or 101, 102"
                      className="w-full bg-slate-50 border border-slate-200 text-xs rounded-lg px-3 py-2 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white"
                    />
                  </div>
                  <div className="sm:col-span-2 flex items-end">
                    <button
                      type="button"
                      onClick={handleAddRoomUnit}
                      className="w-full py-2 bg-blue-50 hover:bg-blue-100 text-blue-600 font-bold rounded-lg text-xs transition-colors border border-blue-200 cursor-pointer"
                    >
                      + Add
                    </button>
                  </div>
                </div>

                {/* List of Assigned Rooms grouped by floor */}
                <div className="mt-3 flex flex-col gap-2 max-h-40 overflow-y-auto custom-scrollbar pr-1">
                  {roomUnits.length === 0 ? (
                    <div className="text-center py-3 text-xs text-slate-400 bg-white rounded-lg border border-dashed border-slate-200">
                      No specific rooms added yet. Assign room numbers above.
                    </div>
                  ) : (
                    masterFloors.filter(floor => roomUnits.some(u => u.floor === floor)).map(floor => (
                      <div key={floor} className="bg-white p-2.5 rounded-lg border border-slate-200 flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded text-[11px] shrink-0">
                          {floor}
                        </span>
                        <div className="flex flex-wrap gap-1.5 justify-end">
                          {roomUnits.filter(u => u.floor === floor).map(u => (
                            <span key={u.id} className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-semibold px-2 py-0.5 rounded-md border border-blue-100">
                              {u.number}
                              <button
                                type="button"
                                onClick={() => handleRemoveRoomUnit(u.id)}
                                className="hover:text-red-500 transition-colors text-blue-400 cursor-pointer"
                                title="Remove room"
                              >
                                ×
                              </button>
                            </span>
                          ))}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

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
                      <img src={imagePreview} alt="Room preview" className="w-full h-full object-cover" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                    ) : (
                      <>
                        <UploadCloud size={24} className="mb-2 group-hover:scale-110 transition-transform" />
                        <span className="text-sm font-bold text-slate-500 group-hover:text-blue-600">{existingImageUrl ? 'Change thumbnail' : 'Upload thumbnail'}</span>
                        <span className="text-xs text-slate-400 mt-1 font-medium">JPG, PNG up to 2MB</span>
                      </>
                    )}
                  </label>
                </div>
              </div>
            </>
          )}
        </div>

        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-slate-100 bg-white shrink-0">
          <button onClick={onClose} disabled={isLoading || isFetching} className="px-5 py-2 text-sm font-bold text-slate-500 hover:text-slate-800 hover:bg-slate-50 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
            Cancel
          </button>
          <button onClick={handleSave} disabled={isLoading || isFetching} className="px-5 py-2 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 rounded-lg transition-colors shadow-sm shadow-blue-600/20 disabled:opacity-50 disabled:cursor-not-allowed">
            {isLoading ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditRoomModal;
