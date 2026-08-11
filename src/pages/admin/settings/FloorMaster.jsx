import React, { useState } from 'react';
import { Layers, Plus, Trash2, Edit2, Check, Building2, Info } from 'lucide-react';

export const DEFAULT_FLOORS = [
  { id: 'f-ground', level: 0, name: 'Ground Floor', description: 'Reception, Lobby & Dining', active: true },
  { id: 'f-1', level: 1, name: '1st Floor', description: 'Standard & Deluxe Rooms', active: true },
  { id: 'f-2', level: 2, name: '2nd Floor', description: 'Premium & Executive Rooms', active: true },
  { id: 'f-3', level: 3, name: '3rd Floor', description: 'Suites & Family Rooms', active: true },
  { id: 'f-4', level: 4, name: '4th Floor', description: 'Penthouse & Terrace', active: true },
];

export const getMasterFloors = () => {
  const saved = localStorage.getItem('smartstay_master_floors');
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
  }
  return DEFAULT_FLOORS;
};

const FloorMaster = () => {
  const [floors, setFloors] = useState(() => getMasterFloors());
  const [totalFloorsInput, setTotalFloorsInput] = useState(4);
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [saveMessage, setSaveMessage] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    level: 1,
    description: '',
  });

  const saveToStorage = (updatedFloors) => {
    setFloors(updatedFloors);
    localStorage.setItem('smartstay_master_floors', JSON.stringify(updatedFloors));
    window.dispatchEvent(new Event('smartstay_floors_updated'));
    setSaveMessage('Floors updated successfully!');
    setTimeout(() => setSaveMessage(''), 3000);
  };

  const handleQuickGenerate = (count) => {
    const num = parseInt(count, 10);
    if (isNaN(num) || num < 1) return;

    const newFloors = [
      { id: 'f-ground', level: 0, name: 'Ground Floor', description: 'Lobby & Amenities', active: true },
    ];

    for (let i = 1; i <= num; i++) {
      let suffix = 'th';
      if (i === 1) suffix = 'st';
      else if (i === 2) suffix = 'nd';
      else if (i === 3) suffix = 'rd';

      newFloors.push({
        id: `f-${i}`,
        level: i,
        name: `${i}${suffix} Floor`,
        description: 'Guest Rooms',
        active: true,
      });
    }

    saveToStorage(newFloors);
  };

  const handleAddOrEdit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    if (editingId) {
      const updated = floors.map(f => f.id === editingId ? {
        ...f,
        name: formData.name.trim(),
        level: Number(formData.level),
        description: formData.description.trim(),
      } : f);
      saveToStorage(updated);
      setEditingId(null);
    } else {
      const newFloor = {
        id: `f-${Date.now()}`,
        name: formData.name.trim(),
        level: Number(formData.level),
        description: formData.description.trim() || 'Guest Rooms',
        active: true,
      };
      const updated = [...floors, newFloor].sort((a, b) => a.level - b.level);
      saveToStorage(updated);
    }

    setFormData({ name: '', level: floors.length, description: '' });
    setIsAdding(false);
  };

  const startEdit = (floor) => {
    setEditingId(floor.id);
    setFormData({
      name: floor.name,
      level: floor.level,
      description: floor.description || '',
    });
    setIsAdding(true);
  };

  const handleDelete = (id) => {
    if (floors.length <= 1) {
      alert('You must have at least one floor configured.');
      return;
    }
    const updated = floors.filter(f => f.id !== id);
    saveToStorage(updated);
  };

  const toggleActive = (id) => {
    const updated = floors.map(f => f.id === id ? { ...f, active: !f.active } : f);
    saveToStorage(updated);
  };

  return (
    <div className="flex-1 bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold text-slate-900">Floor Master</h1>
            <span className="bg-blue-50 text-blue-700 text-xs font-bold px-2.5 py-0.5 rounded-full border border-blue-100">
              {floors.length} Floors Total
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Define all physical floors in your property to assign rooms and manage floor-wise availability.
          </p>
        </div>

        <button
          onClick={() => {
            setEditingId(null);
            setFormData({ name: '', level: floors.length, description: '' });
            setIsAdding(!isAdding);
          }}
          className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl text-xs font-bold transition-all shadow-sm shadow-blue-600/20 cursor-pointer"
        >
          <Plus size={15} />
          {isAdding ? 'Close Form' : 'Add Custom Floor'}
        </button>
      </div>

      {saveMessage && (
        <div className="mt-4 p-3 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold rounded-xl flex items-center gap-2 animate-in fade-in">
          <Check size={16} />
          {saveMessage}
        </div>
      )}

      {/* Quick Setup Card */}
      <div className="mt-6 p-4 rounded-xl bg-slate-50 border border-slate-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="p-2 bg-blue-100 text-blue-600 rounded-lg shrink-0 mt-0.5 sm:mt-0">
            <Building2 size={18} />
          </div>
          <div>
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Quick Generator</h3>
            <p className="text-xs text-slate-500 mt-0.5">Quickly set your property's total floor count to auto-create standard floors.</p>
          </div>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <div className="flex items-center border border-slate-200 rounded-lg bg-white overflow-hidden shadow-xs">
            <span className="px-3 text-xs font-bold text-slate-500 bg-slate-50 border-r border-slate-200 py-2">
              Floors Above Ground:
            </span>
            <input
              type="number"
              min="1"
              max="30"
              value={totalFloorsInput}
              onChange={(e) => setTotalFloorsInput(e.target.value)}
              className="w-16 px-3 py-2 text-xs font-bold text-center text-slate-800 outline-none"
            />
          </div>
          <button
            onClick={() => handleQuickGenerate(totalFloorsInput)}
            className="px-3.5 py-2 bg-slate-900 hover:bg-black text-white text-xs font-bold rounded-lg transition-colors shadow-xs shrink-0 cursor-pointer"
          >
            Auto-Generate
          </button>
        </div>
      </div>

      {/* Add / Edit Floor Form */}
      {isAdding && (
        <form onSubmit={handleAddOrEdit} className="mt-6 p-5 border border-blue-100 bg-blue-50/40 rounded-2xl flex flex-col gap-4 animate-in fade-in slide-in-from-top-2">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-blue-900 uppercase tracking-wider">
              {editingId ? 'Edit Floor' : 'Create New Floor'}
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
            <div className="sm:col-span-3">
              <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Level Index</label>
              <input
                type="number"
                value={formData.level}
                onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                placeholder="0 for Ground, 1, 2..."
                className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs font-bold text-slate-800 focus:outline-none focus:border-blue-500"
                required
              />
              <span className="text-[10px] text-slate-400 mt-1 block">e.g. -1 for Basement, 0 for Ground</span>
            </div>

            <div className="sm:col-span-5">
              <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Floor Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Penthouse, 5th Floor, Basement 1"
                className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs font-bold text-slate-800 focus:outline-none focus:border-blue-500"
                required
              />
            </div>

            <div className="sm:col-span-4">
              <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Description / Notes</label>
              <input
                type="text"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="e.g. Executive Suites & Spa"
                className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs font-medium text-slate-800 focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => {
                setIsAdding(false);
                setEditingId(null);
              }}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg shadow-sm transition-colors cursor-pointer"
            >
              {editingId ? 'Save Changes' : 'Add Floor'}
            </button>
          </div>
        </form>
      )}

      {/* Floors List Table */}
      <div className="mt-6 border border-slate-200 rounded-xl overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              <th className="px-4 py-3 w-16 text-center">Level</th>
              <th className="px-4 py-3">Floor Name</th>
              <th className="px-4 py-3 hidden sm:table-cell">Notes / Category</th>
              <th className="px-4 py-3 text-center">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs">
            {floors.map((floor) => (
              <tr key={floor.id} className="hover:bg-slate-50/70 transition-colors group">
                <td className="px-4 py-3.5 text-center font-mono font-bold text-slate-500">
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-slate-100 text-slate-700 text-xs font-bold">
                    {floor.level}
                  </span>
                </td>
                <td className="px-4 py-3.5">
                  <div className="flex items-center gap-2">
                    <Layers size={15} className="text-blue-600 shrink-0" />
                    <span className="font-bold text-slate-800">{floor.name}</span>
                  </div>
                </td>
                <td className="px-4 py-3.5 text-slate-500 hidden sm:table-cell font-medium">
                  {floor.description || '—'}
                </td>
                <td className="px-4 py-3.5 text-center">
                  <button
                    type="button"
                    onClick={() => toggleActive(floor.id)}
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold transition-colors cursor-pointer ${
                      floor.active 
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                        : 'bg-slate-100 text-slate-400'
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${floor.active ? 'bg-emerald-500' : 'bg-slate-400'}`} />
                    {floor.active ? 'Active' : 'Inactive'}
                  </button>
                </td>
                <td className="px-4 py-3.5 text-right">
                  <div className="flex items-center justify-end gap-1.5">
                    <button
                      onClick={() => startEdit(floor)}
                      className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                      title="Edit Floor"
                    >
                      <Edit2 size={14} />
                    </button>
                    <button
                      onClick={() => handleDelete(floor.id)}
                      className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                      title="Delete Floor"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Info Tip */}
      <div className="mt-6 flex items-start gap-2.5 text-xs text-slate-500 bg-slate-50 p-4 rounded-xl border border-slate-200">
        <Info size={16} className="text-blue-600 shrink-0 mt-0.5" />
        <p>
          Floors configured here will automatically be available in the <strong>Create Room</strong>, <strong>Edit Room</strong>, and <strong>Rates & Availability</strong> sections when mapping room numbers and filtering calendar inventory.
        </p>
      </div>
    </div>
  );
};

export default FloorMaster;
