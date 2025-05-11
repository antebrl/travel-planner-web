import { Trip, Destination } from '../types';

// Mock Trip Data
export const trips: Trip[] = [
  {
    id: '1',
    name: 'Summer in Europe',
    description: 'Exploring the beautiful cities of Europe during summer',
    startDate: '2025-06-15',
    endDate: '2025-07-15',
    image: 'https://images.pexels.com/photos/164336/pexels-photo-164336.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    participants: ['John Doe', 'Jane Smith'],
    destinationIds: ['1', '2', '3']
  },
  {
    id: '2',
    name: 'Asian Adventure',
    description: 'Exploring the diverse cultures and landscapes of Asia',
    startDate: '2025-09-10',
    endDate: '2025-10-05',
    image: 'https://images.pexels.com/photos/1440476/pexels-photo-1440476.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    participants: ['Mike Johnson', 'Emily Davis'],
    destinationIds: ['4', '5']
  },
  {
    id: '3',
    name: 'Winter Wonderland',
    description: 'Enjoying winter activities in the snowy north',
    startDate: '2025-12-20',
    endDate: '2025-12-30',
    image: 'https://images.pexels.com/photos/3363111/pexels-photo-3363111.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    participants: ['Sarah Williams', 'David Brown'],
    destinationIds: ['6']
  },
  {
    id: '4',
    name: 'Caribbean Cruise',
    description: 'Relaxing on beautiful beaches and exploring tropical islands',
    startDate: '2025-04-05',
    endDate: '2025-04-15',
    image: 'https://images.pexels.com/photos/1450353/pexels-photo-1450353.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    participants: ['Robert Smith', 'Lisa Jones'],
    destinationIds: ['7', '8']
  },
  {
    id: '5',
    name: 'African Safari',
    description: 'Wildlife adventure through the savannah',
    startDate: '2025-08-10',
    endDate: '2025-08-25',
    image: 'https://images.pexels.com/photos/33045/lion-wild-africa-african.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    participants: ['Jennifer Wilson', 'Michael Clark'],
    destinationIds: ['9']
  }
];

// Mock Destination Data
export const destinations: Destination[] = [
  {
    id: '1',
    name: 'Paris',
    description: 'The City of Light with iconic landmarks and culinary delights',
    location: 'France',
    startDate: '2025-06-15',
    endDate: '2025-06-22',
    activities: ['Eiffel Tower visit', 'Louvre Museum tour', 'Seine River cruise'],
    images: [
      'https://images.pexels.com/photos/532826/pexels-photo-532826.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/161901/paris-sunset-france-monument-161901.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
    ],
    coordinates: {
      latitude: 48.8566,
      longitude: 2.3522
    }
  },
  {
    id: '2',
    name: 'Rome',
    description: 'Ancient history and delicious cuisine in the Eternal City',
    location: 'Italy',
    startDate: '2025-06-22',
    endDate: '2025-06-30',
    activities: ['Colosseum tour', 'Vatican City visit', 'Roman Forum exploration'],
    images: [
      'https://images.pexels.com/photos/1797158/pexels-photo-1797158.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/2676642/pexels-photo-2676642.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
    ],
    coordinates: {
      latitude: 41.9028,
      longitude: 12.4964
    }
  },
  {
    id: '3',
    name: 'Barcelona',
    description: 'Stunning architecture and vibrant street life on the Mediterranean coast',
    location: 'Spain',
    startDate: '2025-06-30',
    endDate: '2025-07-15',
    activities: ['Sagrada Familia visit', 'Park Güell tour', 'Beach relaxation'],
    images: [
      'https://images.pexels.com/photos/1388030/pexels-photo-1388030.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/819764/pexels-photo-819764.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
    ],
    coordinates: {
      latitude: 41.3851,
      longitude: 2.1734
    }
  },
  {
    id: '4',
    name: 'Tokyo',
    description: 'Ultra-modern meets traditional in Japan\'s bustling capital',
    location: 'Japan',
    startDate: '2025-09-10',
    endDate: '2025-09-20',
    activities: ['Shibuya Crossing experience', 'Meiji Shrine visit', 'Tokyo Tower view'],
    images: [
      'https://images.pexels.com/photos/2506923/pexels-photo-2506923.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/1134166/pexels-photo-1134166.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
    ],
    coordinates: {
      latitude: 35.6762,
      longitude: 139.6503
    }
  },
  {
    id: '5',
    name: 'Bangkok',
    description: 'Vibrant street life and ornate shrines in Thailand\'s capital',
    location: 'Thailand',
    startDate: '2025-09-20',
    endDate: '2025-10-05',
    activities: ['Grand Palace tour', 'Chatuchak Market shopping', 'Thai cooking class'],
    images: [
      'https://images.pexels.com/photos/1031800/pexels-photo-1031800.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/208005/pexels-photo-208005.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
    ],
    coordinates: {
      latitude: 13.7563,
      longitude: 100.5018
    }
  },
  {
    id: '6',
    name: 'Lapland',
    description: 'Winter wonderland with Northern Lights and reindeer sleigh rides',
    location: 'Finland',
    startDate: '2025-12-20',
    endDate: '2025-12-30',
    activities: ['Northern Lights viewing', 'Husky safari', 'Santa Claus Village visit'],
    images: [
      'https://images.pexels.com/photos/2832039/pexels-photo-2832039.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/929418/pexels-photo-929418.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
    ],
    coordinates: {
      latitude: 68.0917,
      longitude: 27.1170
    }
  },
  {
    id: '7',
    name: 'Jamaica',
    description: 'Reggae music, beautiful beaches, and laid-back vibes',
    location: 'Caribbean',
    startDate: '2025-04-05',
    endDate: '2025-04-10',
    activities: ['Beach relaxation', 'Dunn\'s River Falls climb', 'Bob Marley Museum visit'],
    images: [
      'https://images.pexels.com/photos/2442181/pexels-photo-2442181.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/1089194/pexels-photo-1089194.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
    ],
    coordinates: {
      latitude: 18.1096,
      longitude: -77.2975
    }
  },
  {
    id: '8',
    name: 'Bahamas',
    description: 'Crystal clear waters and pristine beaches',
    location: 'Caribbean',
    startDate: '2025-04-10',
    endDate: '2025-04-15',
    activities: ['Swimming with pigs at Pig Beach', 'Snorkeling', 'Nassau historic tour'],
    images: [
      'https://images.pexels.com/photos/533923/pexels-photo-533923.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/3754595/pexels-photo-3754595.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
    ],
    coordinates: {
      latitude: 25.0343,
      longitude: -77.3963
    }
  },
  {
    id: '9',
    name: 'Kenya',
    description: 'Epic wildlife safaris and stunning savannah landscapes',
    location: 'Africa',
    startDate: '2025-08-10',
    endDate: '2025-08-25',
    activities: ['Masai Mara safari', 'Hot air balloon ride', 'Local village visit'],
    images: [
      'https://images.pexels.com/photos/33045/lion-wild-africa-african.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/16130000/pexels-photo-16130000.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
    ],
    coordinates: {
      latitude: -1.2921,
      longitude: 36.8219
    }
  }
];