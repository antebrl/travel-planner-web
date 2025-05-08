import { Trip, Destination } from "@/types";

export const mockDestinations: Destination[] = [
  {
    id: "d1",
    name: "Paris",
    description: "The City of Light, known for the Eiffel Tower and world-class cuisine.",
    images: [
      "https://images.pexels.com/photos/532826/pexels-photo-532826.jpeg",
      "https://images.pexels.com/photos/699466/pexels-photo-699466.jpeg",
      "https://images.pexels.com/photos/338515/pexels-photo-338515.jpeg"
    ],
    activities: ["Visit the Eiffel Tower", "Explore the Louvre", "Stroll along the Seine", "Visit Notre-Dame Cathedral"],
    dateRange: { startDate: "2025-06-15", endDate: "2025-06-20" },
    location: { latitude: 48.8566, longitude: 2.3522 }
  },
  {
    id: "d2",
    name: "Kyoto",
    description: "Ancient city of temples, gardens, imperial palaces, and traditional wooden houses.",
    images: [
      "https://images.pexels.com/photos/402028/pexels-photo-402028.jpeg",
      "https://images.pexels.com/photos/5169056/pexels-photo-5169056.jpeg",
      "https://images.pexels.com/photos/3380770/pexels-photo-3380770.jpeg"
    ],
    activities: ["Visit Fushimi Inari Shrine", "Explore Arashiyama Bamboo Grove", "Tour Kinkaku-ji (Golden Pavilion)", "Stroll in Gion District"],
    dateRange: { startDate: "2025-09-10", endDate: "2025-09-15" },
    location: { latitude: 35.0116, longitude: 135.7681 }
  },
  {
    id: "d3",
    name: "New York City",
    description: "The Big Apple, a global center for art, fashion, finance, and culture.",
    images: [
      "https://images.pexels.com/photos/802024/pexels-photo-802024.jpeg",
      "https://images.pexels.com/photos/2260800/pexels-photo-2260800.jpeg",
      "https://images.pexels.com/photos/1486222/pexels-photo-1486222.jpeg"
    ],
    activities: ["Visit Times Square", "Explore Central Park", "Tour the Metropolitan Museum of Art", "View the city from Empire State Building"],
    dateRange: { startDate: "2025-04-05", endDate: "2025-04-10" },
    location: { latitude: 40.7128, longitude: -74.0060 }
  },
  {
    id: "d4",
    name: "Santorini",
    description: "Stunning Greek island known for its white-washed buildings and blue domes.",
    images: [
      "https://images.pexels.com/photos/1010657/pexels-photo-1010657.jpeg",
      "https://images.pexels.com/photos/3601425/pexels-photo-3601425.jpeg",
      "https://images.pexels.com/photos/1028225/pexels-photo-1028225.jpeg"
    ],
    activities: ["Watch the sunset in Oia", "Visit the Red Beach", "Explore Ancient Thera", "Wine tasting tour"],
    dateRange: { startDate: "2025-07-20", endDate: "2025-07-25" },
    location: { latitude: 36.3932, longitude: 25.4615 }
  },
  {
    id: "d5",
    name: "Bali",
    description: "Indonesian island known for its forested volcanic mountains, beaches, and coral reefs.",
    images: [
      "https://images.pexels.com/photos/2166553/pexels-photo-2166553.jpeg",
      "https://images.pexels.com/photos/3225531/pexels-photo-3225531.jpeg",
      "https://images.pexels.com/photos/2474689/pexels-photo-2474689.jpeg"
    ],
    activities: ["Visit Ubud Monkey Forest", "Explore Tanah Lot Temple", "Relax at Kuta Beach", "Tour the Tegallalang Rice Terraces"],
    dateRange: { startDate: "2025-11-01", endDate: "2025-11-10" },
    location: { latitude: -8.4095, longitude: 115.1889 }
  },
  {
    id: "d6",
    name: "Barcelona",
    description: "Vibrant Spanish city famous for Gaudí architecture and a vibrant cultural scene.",
    images: [
      "https://images.pexels.com/photos/819764/pexels-photo-819764.jpeg",
      "https://images.pexels.com/photos/1388030/pexels-photo-1388030.jpeg",
      "https://images.pexels.com/photos/1886547/pexels-photo-1886547.jpeg"
    ],
    activities: ["Visit La Sagrada Familia", "Explore Park Güell", "Stroll down La Rambla", "Relax at Barceloneta Beach"],
    dateRange: { startDate: "2025-05-15", endDate: "2025-05-20" },
    location: { latitude: 41.3851, longitude: 2.1734 }
  }
];

export const mockTrips: Trip[] = [
  {
    id: "t1",
    name: "European Adventure",
    description: "A journey through the cultural capitals of Europe",
    image: "https://images.pexels.com/photos/753695/pexels-photo-753695.jpeg",
    dateRange: { startDate: "2025-06-10", endDate: "2025-06-25" },
    destinationIds: ["d1", "d6"],
    participants: ["Alice", "Bob", "Charlie"],
    budget: 5000
  },
  {
    id: "t2",
    name: "Asian Exploration",
    description: "Discovering the diverse cultures and landscapes of Asia",
    image: "https://images.pexels.com/photos/1659438/pexels-photo-1659438.jpeg",
    dateRange: { startDate: "2025-09-05", endDate: "2025-09-20" },
    destinationIds: ["d2", "d5"],
    participants: ["David", "Emma"],
    budget: 6000
  },
  {
    id: "t3",
    name: "Summer Holiday",
    description: "Relaxing beach getaway under the Mediterranean sun",
    image: "https://images.pexels.com/photos/1430677/pexels-photo-1430677.jpeg",
    dateRange: { startDate: "2025-07-15", endDate: "2025-07-30" },
    destinationIds: ["d4"],
    participants: ["Frank", "Grace", "Hannah"],
    budget: 4000
  },
  {
    id: "t4",
    name: "Spring in the City",
    description: "Urban exploration in the world's most iconic metropolis",
    image: "https://images.pexels.com/photos/450597/pexels-photo-450597.jpeg",
    dateRange: { startDate: "2025-04-01", endDate: "2025-04-15" },
    destinationIds: ["d3"],
    participants: ["Ian", "Julia"],
    budget: 3500
  }
];