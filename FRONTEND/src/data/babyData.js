// Central configuration & mock data for Little Star's First Birthday
// Designed to integrate cleanly with a future FastAPI backend.

export const API_CONFIG = {
  baseUrl: import.meta.env.VITE_API_BASE_URL || '',
  endpoints: {
    rsvp: '/api/v1/rsvp',
    wishes: '/api/v1/wishes',
  },
};

export const BABY_PROFILE = {
  name: 'Veda Sahasra',
  shortName: 'Veda',
  tagline: 'A LITTLE MIRACLE IS TURNING ONE',
  heroHeading: 'Our Little Star is Turning ONE!',
  invitationSubtitle: 'One Year of Love, Laughter & Happiness',
  // Set to January 24, 2027 at 5:00 PM IST for a live ticking countdown
  birthdayDateISO: '2027-01-24T17:00:00+05:30',
  displayDate: 'Sunday, January 24, 2027',
  shortDate: 'January 24, 2027',
  eventTime: '5:00 PM – 9:00 PM',
  venueName: 'The Enchanted Garden Pavilion',
  venueAddress: '42 Blossom Avenue, Jubilee Hills, Hyderabad 500033',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Jubilee+Hills+Hyderabad',
  dressCode: 'Dreamy Pastels, Cream & Soft Gold',
  rsvpDeadline: 'January 15, 2027',
  contactName: 'Ananya & Karthik',
  contactPhone: '+91 98765 43210',
  contactEmail: 'celebrate@vedasahasra.com',
  parkingInfo:
    'Complimentary valet parking is available at the North Pavilion Gate. Stroller-friendly garden pathways are accessible throughout the venue.',
  heroPortrait:
    'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=900&q=85',
};

export const MILESTONES = [
  {
    id: 1,
    month: 1,
    title: 'Welcome to the World',
    date: 'January 2026',
    caption: 'Ten tiny fingers, ten tiny toes, and a love bigger than the sky.',
    story:
      'The very first day we held our little star. Everything felt quieter, softer, and infinitely brighter.',
    photo:
      'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&w=800&q=80',
    accent: '#F8DDE5',
  },
  {
    id: 2,
    month: 2,
    title: 'Little Expressions',
    date: 'February 2026',
    caption: 'Sleepy yawns, curious eyes, and the cutest tiny pouts.',
    story:
      'Every morning brought a brand-new expression—wide-eyed wonder at the ceiling fan and cozy snuggles with her plush teddy.',
    photo:
      'https://images.unsplash.com/photo-1519689373023-dd07c7988603?auto=format&fit=crop&w=800&q=80',
    accent: '#E9E0F5',
  },
  {
    id: 3,
    month: 3,
    title: 'First Smile',
    date: 'March 2026',
    caption: 'One bright, gummy smile that melted our hearts forever.',
    story:
      'That magical morning when she looked up and beamed her very first real smile—pure sunshine in a pastel blanket.',
    photo:
      'https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&w=800&q=80',
    accent: '#F6C9AE',
  },
  {
    id: 4,
    month: 4,
    title: 'Little Giggles',
    date: 'April 2026',
    caption: 'Belly laughs at peek-a-boo and fluttering butterfly toys.',
    story:
      'Her laughter became the sweetest soundtrack in our home, turning ordinary afternoons into celebrations.',
    photo:
      'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=800&q=80',
    accent: '#F8DDE5',
  },
  {
    id: 5,
    month: 5,
    title: 'Growing Every Day',
    date: 'May 2026',
    caption: 'Rolling over, reaching out, and discovering her own tiny feet.',
    story:
      'Tummy time turned into mini gymnastics as she learned to roll and reach for every twinkling star above her crib.',
    photo:
      'https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=800&q=80',
    accent: '#E9E0F5',
  },
  {
    id: 6,
    month: 6,
    title: 'Halfway to ONE',
    date: 'June 2026',
    caption: 'Six sweet months! Sitting up tall with her favorite teddy bear.',
    story:
      'We celebrated half a year of cuddles with pastel balloons, mashed avocado smiles, and a crown of daisies.',
    photo:
      'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=800&q=80',
    accent: '#F6C9AE',
  },
  {
    id: 7,
    month: 7,
    title: 'Little Explorer',
    date: 'July 2026',
    caption: 'Curious hands touching soft petals, wooden blocks, and crinkly books.',
    story:
      'Every corner of the living room became an enchanted forest waiting to be explored at her own curious pace.',
    photo:
      'https://images.unsplash.com/photo-1566004100631-35d015d6a491?auto=format&fit=crop&w=800&q=80',
    accent: '#F8DDE5',
  },
  {
    id: 8,
    month: 8,
    title: 'Endless Cuteness',
    date: 'August 2026',
    caption: 'Two tiny pearly teeth and endless cheeks made for kissing.',
    story:
      'Clapping hands to nursery rhymes and waving hello to every passing cloud from her stroller.',
    photo:
      'https://images.unsplash.com/photo-1476703993599-0035a21b17a9?auto=format&fit=crop&w=800&q=80',
    accent: '#E9E0F5',
  },
  {
    id: 9,
    month: 9,
    title: 'Tiny Adventures',
    date: 'September 2026',
    caption: 'Crawling fast, chasing bubbles, and giggling in the garden.',
    story:
      'Golden hour walks in the park where she discovered grass under her toes and soap bubbles floating in the breeze.',
    photo:
      'https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?auto=format&fit=crop&w=800&q=80',
    accent: '#F6C9AE',
  },
  {
    id: 10,
    month: 10,
    title: 'First Steps Towards Fun',
    date: 'October 2026',
    caption: 'Holding onto fingers and taking her bravest wobbly steps.',
    story:
      'With a determined sparkle in her eyes, she stood tall and took those unforgettable first little steps.',
    photo:
      'https://images.unsplash.com/photo-1504151932400-72d4384f04b3?auto=format&fit=crop&w=800&q=80',
    accent: '#F8DDE5',
  },
  {
    id: 11,
    month: 11,
    title: 'Almost ONE',
    date: 'November 2026',
    caption: 'Sweet babbling words, blowing kisses, and dancing to lullabies.',
    story:
      'Counting down the final weeks to her first birthday while she practiced waving bye-bye and saying "mama" and "dada".',
    photo:
      'https://images.unsplash.com/photo-1513883049090-d0b7439799bf?auto=format&fit=crop&w=800&q=80',
    accent: '#E9E0F5',
  },
  {
    id: 12,
    month: 12,
    title: 'My First Birthday!',
    date: 'January 2027',
    caption: 'A whole year of magic—ready for cake, balloons, and big wishes!',
    story:
      'Our little star shines brighter than ever. Come celebrate 365 days of wonder, joy, and unconditional love.',
    photo:
      'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=800&q=80',
    accent: '#D9B76E',
  },
];

export const GALLERY_CATEGORIES = ['All', 'Newborn', 'Smiles', 'Family', 'Memories'];

export const GALLERY_PHOTOS = [
  {
    id: 'g1',
    category: 'Newborn',
    caption: 'Wrapped in cloud-soft cashmere on day three',
    date: 'Jan 2026',
    aspect: 'tall',
    url: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'g2',
    category: 'Smiles',
    caption: 'Morning sunshine & gummy giggles',
    date: 'Mar 2026',
    aspect: 'square',
    url: 'https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'g3',
    category: 'Family',
    caption: 'Warmest hugs in mama & papa’s arms',
    date: 'Apr 2026',
    aspect: 'wide',
    url: 'https://images.unsplash.com/photo-1476703993599-0035a21b17a9?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'g4',
    category: 'Memories',
    caption: 'Half-birthday picnic with Mr. Teddy',
    date: 'Jun 2026',
    aspect: 'tall',
    url: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'g5',
    category: 'Smiles',
    caption: 'Pure joy after her afternoon nap',
    date: 'May 2026',
    aspect: 'square',
    url: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'g6',
    category: 'Newborn',
    caption: 'Tiny toes peeking out of pastel knits',
    date: 'Feb 2026',
    aspect: 'square',
    url: 'https://images.unsplash.com/photo-1519689373023-dd07c7988603?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'g7',
    category: 'Family',
    caption: 'Sunday strolls under golden leaves',
    date: 'Sep 2026',
    aspect: 'tall',
    url: 'https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'g8',
    category: 'Memories',
    caption: 'Ready for pastel balloons & birthday cake',
    date: 'Dec 2026',
    aspect: 'wide',
    url: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'g9',
    category: 'Smiles',
    caption: 'Peek-a-boo champion of the house',
    date: 'Aug 2026',
    aspect: 'square',
    url: 'https://images.unsplash.com/photo-1566004100631-35d015d6a491?auto=format&fit=crop&w=800&q=80',
  },
];

export const BALLOON_WISHES = [
  'May your life always sparkle with wonder, kindness, and endless giggles! 🌟',
  'Wishing our little star a lifetime of cozy teddy hugs and sweet adventures! 🧸',
  'Happy 1st Birthday, Veda! May every dream you dream bloom into magic. 🌸',
  'You are loved more than all the stars in the midnight sky! ✨',
  'May your tiny footsteps always lead you to joy, laughter, and sunshine! ☀️',
  'Here’s to your first trip around the sun and a million happy memories ahead! 🎈',
  'Stay curious, stay gentle, and keep shining your bright little light! 💫',
  'Sending you a sky full of pastel balloons and the sweetest birthday wishes! 🎀',
];

export const INITIAL_WISHES = [
  {
    id: 'w1',
    name: 'Grandma & Grandpa',
    relation: 'Family',
    message:
      'Happy 1st Birthday, our precious Veda! Watching you grow this year has been the greatest blessing of our lives.',
    createdAt: '2 days ago',
  },
  {
    id: 'w2',
    name: 'Aunt Meera',
    relation: 'Aunt',
    message:
      'To the sweetest little star with the brightest smile—may your first birthday be filled with cake, cuddles, and magic!',
    createdAt: '3 days ago',
  },
  {
    id: 'w3',
    name: 'Uncle Rohan & Priya',
    relation: 'Family Friends',
    message:
      'Cannot wait to celebrate our favorite tiny explorer! Wishing you endless laughter and teddy bear adventures.',
    createdAt: '5 days ago',
  },
  {
    id: 'w4',
    name: 'Nani & Nana',
    relation: 'Grandparents',
    message:
      'May the universe always wrap you in warmth, health, and boundless happiness, little princess.',
    createdAt: '1 week ago',
  },
];

export const EVENT_SCHEDULE = [
  {
    time: '5:00 PM',
    title: 'Welcome & Pastel Photo Booth',
    description: 'Arrive, sign the storybook guestbook, and capture polaroids with our giant plush teddy.',
  },
  {
    time: '5:45 PM',
    title: 'Bubble Garden & Puppet Show',
    description: 'Interactive acoustic melodies, floating soap bubbles, and a gentle storybook puppet show for little ones.',
  },
  {
    time: '6:30 PM',
    title: 'First Birthday Cake & Candle Wish',
    description: 'Gathering around the starlight cake table as Veda blows out her very first candle!',
  },
  {
    time: '7:15 PM',
    title: 'Garden Feast & Sweet Treats',
    description: 'Warm artisanal dinner, pastel macarons, and hot chocolate bar under the fairy lights.',
  },
  {
    time: '8:30 PM',
    title: 'Starlight Farewell & Favors',
    description: 'Mini teddy keepsake bags and warm hugs as we wrap up an unforgettable evening.',
  },
];

// Backend-ready helpers (graceful local fallback when VITE_API_BASE_URL is unset)
export async function submitRsvp(payload) {
  if (API_CONFIG.baseUrl) {
    const res = await fetch(`${API_CONFIG.baseUrl}${API_CONFIG.endpoints.rsvp}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error('Failed to submit RSVP');
    return res.json();
  }
  const existing = JSON.parse(localStorage.getItem('little_star_rsvps') || '[]');
  const record = { ...payload, id: crypto.randomUUID(), submittedAt: new Date().toISOString() };
  localStorage.setItem('little_star_rsvps', JSON.stringify([record, ...existing]));
  return record;
}

export async function submitBirthdayWish(payload) {
  if (API_CONFIG.baseUrl) {
    const res = await fetch(`${API_CONFIG.baseUrl}${API_CONFIG.endpoints.wishes}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error('Failed to post wish');
    return res.json();
  }
  return {
    id: `w-${Date.now()}`,
    ...payload,
    createdAt: 'Just now',
  };
}
