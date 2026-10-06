export interface PatientReview {
  id: string;
  text: string;
  author: string;
  service: string;
  rating: number;
  date: string;
  isNew?: boolean;
}

export const INITIAL_REVIEWS: PatientReview[] = [
  {
    id: 'rev-1',
    text: "I hadn't been to a dentist in years, but visiting OXY-DENTAL CLINIC changed everything. The staff was incredibly welcoming and gentle. Zero pain during my tooth extraction and restoration.",
    author: "Mrs Ngeh Mary",
    service: "Restoration & Care",
    rating: 5,
    date: "Verified Patient"
  },
  {
    id: 'rev-2',
    text: "The best dental clinic I have visited. Transparent pricing, modern equipment, and highly skilled doctors. My root canal treatment was perfectly executed and absolutely comfortable.",
    author: "Mr Boma Hope",
    service: "Root Canal Treatment",
    rating: 5,
    date: "Verified Patient"
  },
  {
    id: 'rev-3',
    text: "My children used to be terrified of dental checkups. Now they actually look forward to visiting the clinic. The staff is so gentle and explains everything with a warm smile.",
    author: "Mrs. Ngu Elizabeth",
    service: "Pediatric Care",
    rating: 5,
    date: "Verified Patient"
  },
  {
    id: 'rev-4',
    text: "I got my dentures designed here, and they look and feel amazingly natural. Exceptional skill and dedicated patient follow-up. I highly recommend them to everyone.",
    author: "Mrs. Ngela Honourine",
    service: "Custom Dentures",
    rating: 5,
    date: "Verified Patient"
  },
  {
    id: 'rev-5',
    text: "Extremely clean and warm environment. The scaling and polishing was so thorough, and the advice on daily oral care was very helpful. My teeth have never felt better.",
    author: "Mrs Rose Mbah",
    service: "Scaling & Polishing",
    rating: 5,
    date: "Verified Patient"
  },
  {
    id: 'rev-6',
    text: "Outstanding dental implant procedure. Their attention to sterile details and clinical excellence is world-class. The recovery was seamless, and the results are permanent and strong.",
    author: "Mr. Goufo Camille",
    service: "Dental Implants",
    rating: 5,
    date: "Verified Patient"
  },
  {
    id: 'rev-7',
    text: "OXY-DENTAL CLINIC restored my smile with precision bonding. I was highly impressed by the state-of-the-art facility and the professional hospitality of the entire medical team.",
    author: "Mr. Yoyo Emmanuel",
    service: "Cosmetic Bonding",
    rating: 5,
    date: "Verified Patient"
  }
];

const STORAGE_KEY = 'oxy_dental_patient_reviews_v1';

export function getStoredReviews(): PatientReview[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return INITIAL_REVIEWS;
    const parsed = JSON.parse(saved);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch (e) {
    // Fallback to initial reviews
  }
  return INITIAL_REVIEWS;
}

export function addStoredReview(review: Omit<PatientReview, 'id' | 'date'>): PatientReview[] {
  const current = getStoredReviews();
  const formattedDate = new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  const newEntry: PatientReview = {
    ...review,
    id: `rev-${Date.now()}`,
    date: `Posted ${formattedDate}`,
    isNew: true
  };

  const updated = [newEntry, ...current];
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event('oxy-reviews-updated'));
  } catch (e) {
    // ignore storage quota errors
  }

  // Also sync to backend asynchronously
  try {
    fetch('/api/reviews', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newEntry)
    }).catch(() => {});
  } catch (e) {}

  return updated;
}
