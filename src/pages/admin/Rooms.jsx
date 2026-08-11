import React, { useState, useMemo, useEffect } from 'react';
import CreateRoomModal from '../../components/admin/CreateRoomModal';
import EditRoomModal from '../../components/admin/EditRoomModal';
import DeleteConfirmationModal from '../../components/admin/DeleteConfirmationModal';
import api from '../../api/axios';
import {
  Search,
  Plus,
  ChevronRight,
  ChevronDown,
  HelpCircle,
  BedDouble,
  Users,
  Maximize2,
  MoreVertical,
  Edit,
  Trash,
  Layers,
} from 'lucide-react';

const ROOM_TYPE_STYLES = {
  'Standard Room': 'bg-blue-50 text-blue-600',
  'Deluxe Queen': 'bg-indigo-50 text-indigo-600',
  '1 Bedroom Deluxe': 'bg-sky-50 text-sky-600',
  '1 Bedroom Superior': 'bg-cyan-50 text-cyan-600',
  'Family Room': 'bg-blue-50 text-blue-600',
};

const formatINR = (n) => `₹${Number(n).toLocaleString('en-IN')}`;

const buildImageUrl = (path) => {
  if (!path) return null;
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  return `http://127.0.0.1:8000${path}`;
};

const mapApiRoomToRoom = (apiRoom) => {
  const occupancyParts = [];
  const adults = Number(apiRoom.max_adults || 0);
  const children = Number(apiRoom.max_children || 0);
  if (adults > 0) occupancyParts.push(`${adults} adult${adults === 1 ? '' : 's'}`);
  if (children > 0) occupancyParts.push(`${children} child${children === 1 ? '' : 'ren'}`);

  const roomTypeName = typeof apiRoom.roomtype === 'object' && apiRoom.roomtype !== null
    ? apiRoom.roomtype.roomtype
    : (apiRoom.roomtype || 'Standard Room');

  const count = Number(apiRoom.units_available || 0);

  // Generate static floor & room assignment distribution
  const roomUnits = [];
  const floorsMap = {};
  for (let i = 0; i < (count || 3); i++) {
    const floorNum = i < 3 ? '1st Floor' : (i < 6 ? '2nd Floor' : '3rd Floor');
    const prefix = floorNum.startsWith('1') ? 1 : (floorNum.startsWith('2') ? 2 : 3);
    const num = `${prefix}0${(i % 3) + 1}`;
    roomUnits.push({ floor: floorNum, number: num });
    if (!floorsMap[floorNum]) floorsMap[floorNum] = [];
    floorsMap[floorNum].push(num);
  }

  return {
    id: String(apiRoom.id),
    name: apiRoom.room_name,
    roomtype: roomTypeName,
    occupancy: occupancyParts.join(', ') || '—',
    size: `${Number(apiRoom.room_size || 0).toFixed(2)} m²`,
    rate: Number(apiRoom.base_rate || 0),
    count: count || roomUnits.length,
    roomUnits,
    floorsMap,
    status: 'Active',
    room_image: apiRoom.room_image,
    room_view: apiRoom.room_view,
    bed_type: apiRoom.bed_type,
    amenities: apiRoom.amenities || [],
  };
};

const Rooms = () => {
  const [roomsList, setRoomsList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [tab, setTab] = useState('Active');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState(null);
  
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [roomToDelete, setRoomToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchRooms = async () => {
    try {
      setIsLoading(true);
      const response = await api.get('/rooms/');
      const mapped = Array.isArray(response.data) ? response.data.map(mapApiRoomToRoom) : [];
      setRoomsList(mapped);
    } catch (error) {
      console.error('Failed to fetch rooms:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  const handleEdit = (room) => {
    setSelectedRoom(room);
    setIsEditModalOpen(true);
  };

  const handleDeleteClick = (room) => {
    setRoomToDelete(room);
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (isDeleting || !roomToDelete) return;
    try {
      setIsDeleting(true);
      await api.delete(`/rooms/${roomToDelete.id}/`);
      setRoomsList(prev => prev.filter(r => r.id !== roomToDelete.id));
      setIsDeleteModalOpen(false);
      setRoomToDelete(null);
    } catch (error) {
      console.error('Failed to delete room:', error);
      alert('Failed to delete room. Please try again.');
    } finally {
      setIsDeleting(false);
    }
  };

  const filtered = useMemo(() => {
    return roomsList.filter((r) => {
      const matchesTab = r.status === tab;
      const q = query.trim().toLowerCase();
      const matchesQuery = !q ||
        (r.name && r.name.toLowerCase().includes(q)) ||
        (r.roomtype && r.roomtype.toLowerCase().includes(q)) ||
        r.id.includes(q) ||
        (r.room_view && String(r.room_view).toLowerCase().includes(q));
      return matchesTab && matchesQuery;
    });
  }, [query, tab, roomsList]);

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-50 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 px-4 md:px-8 pt-6 md:pt-8 pb-5 flex flex-col gap-4 md:gap-5">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">Rooms</h1>
          <span className="inline-flex items-center justify-center min-w-[26px] h-[26px] px-2 rounded-full bg-blue-50 text-blue-600 text-xs font-semibold">
            {roomsList.length}
          </span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name or ID"
                className="w-full sm:w-64 bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 rounded-lg pl-9 pr-4 py-2.5 text-sm outline-none transition-colors focus:bg-white focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
              />
            </div>

            <div className="inline-flex bg-slate-100 rounded-lg p-1 text-sm font-medium w-fit">
              {['Active', 'Inactive'].map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`px-4 py-2 rounded-md transition-all ${
                    tab === t
                      ? 'bg-white text-blue-600 shadow-sm'
                      : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <button 
            onClick={() => setIsCreateModalOpen(true)}
            className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors shadow-sm shadow-blue-600/20"
          >
            <Plus size={17} strokeWidth={2.5} />
            Create room
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-4 md:px-8 py-4 md:py-8 w-full min-w-0 flex flex-col items-center">
        {/* Table layout (responsive) */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 w-fit max-w-full overflow-x-auto">
          <table className="w-auto text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/60">
                <th className="pl-3 sm:pl-6 pr-3 sm:pr-5 py-3 sm:py-4 w-10 sm:w-12">
                  <input type="checkbox" className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer" />
                </th>
                <th className="px-3 sm:px-5 py-3 sm:py-4 text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-slate-500">Room</th>
                <th className="px-3 sm:px-5 py-3 sm:py-4 text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-slate-500">Occupancy</th>
                <th className="px-3 sm:px-5 py-3 sm:py-4 text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-slate-500">Size</th>
                <th className="px-3 sm:px-5 py-3 sm:py-4 text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-slate-500">Rack rate</th>
                <th className="px-3 sm:px-5 py-3 sm:py-4 text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-slate-500 text-center">Units</th>
                <th className="px-3 sm:px-5 py-3 sm:py-4 text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-slate-500">Status</th>
                <th className="px-3 sm:px-5 py-3 sm:py-4 text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-slate-500 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {isLoading ? (
                <tr>
                  <td colSpan={8} className="py-16 text-center text-sm text-slate-400">
                    Loading rooms...
                  </td>
                </tr>
              ) : (
                filtered.map((room) => (
                  <tr key={room.id} className="group hover:bg-blue-50/40 transition-colors">
                    <td className="pl-3 sm:pl-6 pr-3 sm:pr-5 py-3 sm:py-4">
                      <input type="checkbox" className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer" />
                    </td>
                    <td className="px-3 sm:px-5 py-3 sm:py-4">
                      <div className="flex items-center gap-2 sm:gap-3">
                        {room.room_image ? (
                          <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg overflow-hidden shrink-0 border border-slate-200 bg-slate-100">
                            <img src={buildImageUrl(room.room_image)} alt={room.roomtype || room.name} className="w-full h-full object-cover" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                          </div>
                        ) : (
                          <div className={`w-7 h-7 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center shrink-0 ${ROOM_TYPE_STYLES[room.roomtype] || ROOM_TYPE_STYLES[room.name] || 'bg-blue-50 text-blue-600'}`}>
                            <BedDouble className="w-4 h-4 sm:w-[17px] sm:h-[17px]" />
                          </div>
                        )}
                        <div>
                          <p className="text-xs sm:text-sm font-semibold text-slate-800 leading-tight">{room.roomtype || room.name}</p>
                          <p className="text-[10px] sm:text-xs text-slate-500 font-medium leading-tight mt-0.5">{room.name}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 sm:px-5 py-3 sm:py-4">
                      <div className="flex items-center gap-1 sm:gap-1.5 text-xs sm:text-sm text-slate-600">
                        <Users size={14} className="text-slate-400 hidden sm:block" />
                        {room.occupancy}
                      </div>
                    </td>
                    <td className="px-3 sm:px-5 py-3 sm:py-4">
                      <div className="flex items-center gap-1 sm:gap-1.5 text-xs sm:text-sm text-slate-600">
                        <Maximize2 size={14} className="text-slate-400 hidden sm:block" />
                        {room.size}
                      </div>
                    </td>
                    <td className="px-3 sm:px-5 py-3 sm:py-4 text-xs sm:text-sm font-semibold text-blue-600">{formatINR(room.rate)}</td>
                    <td className="px-3 sm:px-5 py-3 sm:py-4 text-center">
                      <div className="inline-flex flex-col items-center group/units relative cursor-pointer">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold bg-blue-50 text-blue-700 border border-blue-100 hover:bg-blue-100 transition-colors shadow-xs">
                          <Layers size={13} className="text-blue-500" />
                          {room.count} {room.count === 1 ? 'Unit' : 'Units'}
                        </span>
                        
                        {/* Floor mapping breakdown tooltip/popover */}
                        {room.floorsMap && (
                          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover/units:flex flex-col gap-1.5 p-2.5 bg-slate-900 text-white rounded-xl shadow-xl z-30 min-w-[180px] pointer-events-none text-left">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-700 pb-1">
                              Floor Distribution
                            </span>
                            {Object.entries(room.floorsMap).map(([fl, nums]) => (
                              <div key={fl} className="flex items-center justify-between gap-2 text-xs">
                                <span className="font-semibold text-slate-300 text-[11px]">{fl}:</span>
                                <span className="font-mono text-blue-300 font-bold text-[11px]">{nums.join(', ')}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-3 sm:px-5 py-3 sm:py-4">
                      <span className="inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-semibold bg-emerald-50 text-emerald-600 whitespace-nowrap">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        {room.status}
                      </span>
                    </td>
                    <td className="px-3 sm:px-5 py-3 sm:py-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button 
                          onClick={() => handleEdit(room)}
                          className="text-slate-400 hover:text-blue-600 hover:bg-blue-50 p-1.5 rounded-md transition-colors" 
                          title="Edit"
                        >
                          <Edit size={16} />
                        </button>
                        <button 
                          onClick={() => handleDeleteClick(room)}
                          className="text-slate-400 hover:text-red-600 hover:bg-red-50 p-1.5 rounded-md transition-colors" 
                          title="Delete"
                        >
                          <Trash size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}

              {!isLoading && filtered.length === 0 && (
                <tr>
                  <td colSpan={8} className="py-16 text-center text-sm text-slate-400">
                    No rooms match your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* End of Table */}
      </div>

      {/* Help button */}
      <div className="fixed bottom-6 right-6">
        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-full text-sm font-semibold shadow-lg shadow-blue-600/25 transition-all hover:-translate-y-0.5">
          <HelpCircle size={17} />
          Need help
        </button>
      </div>

      <CreateRoomModal 
        isOpen={isCreateModalOpen} 
        onClose={() => {
          setIsCreateModalOpen(false);
          fetchRooms();
        }} 
      />
      
      <EditRoomModal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          fetchRooms();
        }}
        room={selectedRoom}
      />

      <DeleteConfirmationModal 
        isOpen={isDeleteModalOpen}
        onClose={() => !isDeleting && setIsDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
        itemName={roomToDelete?.name}
        isLoading={isDeleting}
      />
    </div>
  );
};

export default Rooms;