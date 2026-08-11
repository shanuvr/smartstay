// Centralized Master Properties Store with Approval Flow & LocalStorage Sync

const DEFAULT_PROPERTIES = [
  {
    id: 'PROP-1001',
    name: 'Grand Hyatt Mumbai',
    location: 'Santacruz East, Mumbai',
    type: 'Hotel',
    roomsCount: 547,
    floorsCount: 8,
    status: 'Approved',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=450&fit=crop',
    price: '₹9,200',
    nightlyRate: 9200,
    rating: 4.8,
    reviews: '2,450 reviews',
    fullAddress: 'Off Western Express Highway, Santacruz East, Mumbai, Maharashtra 400055',
    contactPerson: 'Rajesh Nair (General Manager)',
    mobile: '+91 98200 11223',
    email: 'mumbai.grand@hyatt.com',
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
    amenities: ['WiFi', 'Pool', 'Spa', 'Bar', 'Gym', 'Restaurant']
  },
  {
    id: 'PROP-1002',
    name: 'Kerala Backwater Resort',
    location: 'Alleppey, Kerala',
    type: 'Resort',
    roomsCount: 38,
    floorsCount: 3,
    status: 'Pending Approval',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&h=450&fit=crop',
    price: '₹5,500',
    nightlyRate: 5500,
    rating: 4.6,
    reviews: '890 reviews',
    fullAddress: 'Punnamada Lake, Finishing Point, Alleppey, Kerala 688013',
    contactPerson: 'Anand Sharma (Owner/Manager)',
    mobile: '+91 98765 12345',
    email: 'info@keralabackwaterresort.com',
    ownerName: 'Sharma Hospitality Group',
    ownerEmail: 'admin@sharma-stays.com',
    ownerPhone: '+91 98765 12345',
    subscriptionPlan: 'Premium',
    kycStatus: 'Verified',
    totalRevenue: '₹48,50,000',
    platformCommission: '₹7,27,500 (15%)',
    avgDailyRate: '₹5,500 / night',
    bankAccount: 'SBI •••• 1122',
    payoutStatus: 'Pending Verification',
    amenities: ['Backwater View', 'Ayurvedic Spa', 'WiFi', 'Boat Rides']
  },
  {
    id: 'PROP-1003',
    name: 'Mountain View Lodge',
    location: 'Manali, Himachal Pradesh',
    type: 'Lodge',
    roomsCount: 18,
    floorsCount: 3,
    status: 'Approved',
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600&h=450&fit=crop',
    price: '₹3,200',
    nightlyRate: 3200,
    rating: 4.5,
    reviews: '420 reviews',
    fullAddress: 'Old Manali Village, Near Clubhouse, Manali, HP 175131',
    contactPerson: 'Vikram Thakur (Property Lead)',
    mobile: '+91 99887 11223',
    email: 'stay@mountainviewlodge.in',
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
    amenities: ['Mountain View', 'Campfire', 'WiFi', 'Trekking Guide']
  },
  {
    id: 'PROP-1004',
    name: 'Goa Beachfront Villa',
    location: 'Candolim, Goa',
    type: 'Villa',
    roomsCount: 12,
    floorsCount: 2,
    status: 'Pending Approval',
    image: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=600&h=450&fit=crop',
    price: '₹14,000',
    nightlyRate: 14000,
    rating: 4.9,
    reviews: '670 reviews',
    fullAddress: 'Beach Road, Next to Whispering Palms, Candolim, Goa 403515',
    contactPerson: 'David Dsouza (Villa Host)',
    mobile: '+91 91234 98765',
    email: 'reservations@goabeachfront.com',
    ownerName: 'Goa Stays Ltd',
    ownerEmail: 'hello@goastays.com',
    ownerPhone: '+91 91234 98765',
    subscriptionPlan: 'Premium',
    kycStatus: 'Verified',
    totalRevenue: '₹95,00,000',
    platformCommission: '₹14,25,000 (15%)',
    avgDailyRate: '₹14,000 / night',
    bankAccount: 'Axis Bank •••• 7766',
    payoutStatus: 'Pending Verification',
    amenities: ['Private Beach Access', 'Infinity Pool', 'Butler Service', 'WiFi']
  },
  {
    id: 'PROP-1005',
    name: 'Delhi Airport Transit',
    location: 'Aerocity, New Delhi',
    type: 'Hotel',
    roomsCount: 120,
    floorsCount: 5,
    status: 'Approved',
    image: 'https://images.unsplash.com/photo-1551882547-ff40c0d5857a?w=600&h=450&fit=crop',
    price: '₹4,800',
    nightlyRate: 4800,
    rating: 4.4,
    reviews: '1,830 reviews',
    fullAddress: 'Asset Area 4, Hospitality District, Aerocity, Delhi 110037',
    contactPerson: 'Rohan Verma (Operations)',
    mobile: '+91 88776 55443',
    email: 'delhi@quickstays.in',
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
    amenities: ['Airport Shuttle', '24/7 Front Desk', 'Soundproof Rooms', 'Free Breakfast']
  },
  {
    id: 'PROP-1006',
    name: 'Hyatt Regency Pune',
    location: 'Viman Nagar, Pune',
    type: 'Hotel',
    roomsCount: 222,
    floorsCount: 6,
    status: 'Approved',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&h=450&fit=crop',
    price: '₹7,600',
    nightlyRate: 7600,
    rating: 4.7,
    reviews: '1,560 reviews',
    fullAddress: 'Weikfield IT Park, Nagar Road, Viman Nagar, Pune, Maharashtra 411014',
    contactPerson: 'Sunil Mehta (Resident Manager)',
    mobile: '+91 98230 44556',
    email: 'pune.regency@hyatt.com',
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
    amenities: ['Luxury Spa', 'Conference Rooms', 'Valet Parking', 'Pool']
  },
  {
    id: 'PROP-1007',
    name: 'The Tamara Coorg',
    location: 'Madikeri, Karnataka',
    type: 'Resort',
    roomsCount: 56,
    floorsCount: 2,
    status: 'Pending Approval',
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&h=450&fit=crop',
    price: '₹16,500',
    nightlyRate: 16500,
    rating: 4.9,
    reviews: '920 reviews',
    fullAddress: 'Kabbinakad Estate, Napoklu Nad, Madikeri, Karnataka 571214',
    contactPerson: 'Shruti Hegde (Resort Host)',
    mobile: '+91 82722 34567',
    email: 'coorg@tamara.in',
    ownerName: 'Tamara Leisure Experiences',
    ownerEmail: 'partners@tamara.in',
    ownerPhone: '+91 80 4000 8000',
    subscriptionPlan: 'Enterprise',
    kycStatus: 'Verified',
    totalRevenue: '₹1.10 Cr',
    platformCommission: '₹19,80,000 (18%)',
    avgDailyRate: '₹16,500 / night',
    bankAccount: 'Canara Bank •••• 9900',
    payoutStatus: 'Pending Verification',
    amenities: ['Coffee Plantation Tour', 'Luxury Cottages', 'Forest Spa', 'Organic Dining']
  },
  {
    id: 'PROP-1008',
    name: 'Royal Heritage Haveli',
    location: 'Jaipur, Rajasthan',
    type: 'Hotel',
    roomsCount: 24,
    floorsCount: 2,
    status: 'Suspended',
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600&h=450&fit=crop',
    price: '₹11,000',
    nightlyRate: 11000,
    rating: 4.8,
    reviews: '1,120 reviews',
    fullAddress: 'Plot No. 116, Khatipura Road, Near Vaishali Nagar, Jaipur, Rajasthan 302012',
    contactPerson: 'Digvijay Singh (Haveli Owner)',
    mobile: '+91 94140 12345',
    email: 'contact@royalheritagehaveli.com',
    ownerName: 'Heritage Stays Rajasthan',
    ownerEmail: 'accounts@heritagestays.com',
    ownerPhone: '+91 141 2345678',
    subscriptionPlan: 'Premium',
    kycStatus: 'Verified',
    totalRevenue: '₹72,00,000',
    platformCommission: '₹10,80,000 (15%)',
    avgDailyRate: '₹11,000 / night',
    bankAccount: 'BOB •••• 5566',
    payoutStatus: 'On Hold (Suspended)',
    amenities: ['Marble Courtyards', 'Royal Dining', 'Swimming Pool', 'Heritage Decor']
  }
];

const STORAGE_KEY = 'smartstay_master_properties';

export const getMasterProperties = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (e) {
    console.warn('Error reading properties from storage:', e);
  }
  // Initialize default
  localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_PROPERTIES));
  return DEFAULT_PROPERTIES;
};

export const getApprovedProperties = () => {
  const all = getMasterProperties();
  return all.filter(p => p.status === 'Approved' || p.status === 'Active');
};

export const saveMasterProperties = (properties) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(properties));
    window.dispatchEvent(new CustomEvent('smartstay_properties_updated', { detail: properties }));
  } catch (e) {
    console.error('Error saving properties:', e);
  }
};

export const setPropertyApproval = (id, newStatus) => {
  const all = getMasterProperties();
  const updated = all.map(prop => {
    if (prop.id === id) {
      return { 
        ...prop, 
        status: newStatus,
        payoutStatus: newStatus === 'Approved' ? 'Active & Auto-settled' : newStatus === 'Suspended' ? 'On Hold (Suspended)' : 'Pending Verification'
      };
    }
    return prop;
  });
  saveMasterProperties(updated);
  return updated;
};
