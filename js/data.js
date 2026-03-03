/**
 * data.js – Data Management Module
 * Handles localStorage read/write and seed profiles.
 */

const STORAGE_KEY = 'pawmatch_profiles_v2';

/** In-memory profiles array – source of truth for all modules */
let profiles = [];

/** Load profiles from localStorage into the profiles array */
function loadProfiles() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    profiles = raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error('[PawMatch] Failed to load profiles:', e);
    profiles = [];
  }
}

/** Persist the current profiles array to localStorage */
function saveProfiles() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profiles));
  } catch (e) {
    console.error('[PawMatch] Failed to save profiles:', e);
    showToast('Storage error – try a smaller photo.', 'error');
  }
}

/** Generate a unique ID for new profiles */
function genId() {
  return 'pm_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7);
}

/**
 * Check if a profile with the same dog name + owner already exists.
 * @param {string} dogName
 * @param {string} ownerName
 * @param {string|null} excludeId – ID to skip when editing
 */
function isDuplicate(dogName, ownerName, excludeId) {
  return profiles.some(p =>
    p.id !== excludeId &&
    p.dogName.toLowerCase() === dogName.toLowerCase() &&
    p.ownerName.toLowerCase() === ownerName.toLowerCase()
  );
}

/** Seed profiles shown on first visit */
const SEED_PROFILES = [
  {
    id: 's1', ownerName: 'Priya Sharma', phone: '9876543210',
    address: 'Lajpat Nagar, New Delhi', dogName: 'Bruno', breed: 'Labrador Retriever',
    age: 3, gender: 'male', size: 'large',
    description: "Bruno is a golden-hearted lab who loves fetching tennis balls and splashing in puddles. He's great with kids and other dogs. Looking for a playmate for weekend park sessions!",
    photo: null, createdAt: Date.now() - 86400000 * 5,
  },
  {
    id: 's2', ownerName: 'Arjun Mehta', phone: '9123456780',
    address: 'Koramangala, Bangalore', dogName: 'Bella', breed: 'Beagle',
    age: 1.5, gender: 'female', size: 'small',
    description: "Bella is a curious and playful beagle puppy who loves sniffing everything on her walks. She's super friendly and ready to make new furry friends!",
    photo: null, createdAt: Date.now() - 86400000 * 3,
  },
  {
    id: 's3', ownerName: 'Sunita Patel', phone: '9988776655',
    address: 'Bandra West, Mumbai', dogName: 'Max', breed: 'German Shepherd',
    age: 4, gender: 'male', size: 'large',
    description: 'Max is a loyal and intelligent shepherd who loves structured play and learning new tricks. Evening walks on the promenade are his favourite!',
    photo: null, createdAt: Date.now() - 86400000,
  },
  {
    id: 's4', ownerName: 'Kavya Nair', phone: '9845671230',
    address: 'Jubilee Hills, Hyderabad', dogName: 'Cookie', breed: 'Pomeranian',
    age: 2, gender: 'female', size: 'small',
    description: 'Cookie is a fluffy little diva who loves cuddles and short play sessions. Best suited for calm playdates with small dogs. Total heart-stealer!',
    photo: null, createdAt: Date.now() - 86400000 * 2,
  },
  {
    id: 's5', ownerName: 'Rohit Gupta', phone: '9701234568',
    address: 'Salt Lake, Kolkata', dogName: 'Rocky', breed: 'Rottweiler',
    age: 5, gender: 'male', size: 'large',
    description: "Rocky looks intimidating but is a gentle giant at heart. He's socialized well and loves playing with other large dogs at the park.",
    photo: null, createdAt: Date.now() - 86400000 * 4,
  },
  {
    id: 's6', ownerName: 'Deepa Krishnan', phone: '9600112233',
    address: 'Anna Nagar, Chennai', dogName: 'Mia', breed: 'Golden Retriever',
    age: 2.5, gender: 'female', size: 'medium',
    description: 'Mia is sunshine personified — friendly, gentle, and always tail-wagging. She loves swimming and making new friends. Weekend playdate companions welcome!',
    photo: null, createdAt: Date.now(),
  },
];
