
export interface Bus {
  id: string;
  name: string;
  busNumber: string;
  from: string;
  to: string;
  departureTime: string;
  arrivalTime: string;
  price: number;
  type: 'AC' | 'Non-AC' | 'Sleeper' | 'Semi-Sleeper';
  seats: {
    total: number;
    available: number;
  };
  amenities: string[];
  rating: number;
}

export const buses: Bus[] = [
  {
    id: "bus-001",
    name: "Express Voyager",
    busNumber: "KA-01-F-5678",
    from: "Bangalore",
    to: "Chennai",
    departureTime: "08:00",
    arrivalTime: "14:00",
    price: 800,
    type: "AC",
    seats: {
      total: 40,
      available: 25
    },
    amenities: ["WiFi", "USB Charging", "Blanket", "Water Bottle"],
    rating: 4.5
  },
  {
    id: "bus-002",
    name: "Night Rider",
    busNumber: "TN-07-AJ-1122",
    from: "Chennai",
    to: "Hyderabad",
    departureTime: "22:00",
    arrivalTime: "06:00",
    price: 950,
    type: "Sleeper",
    seats: {
      total: 30,
      available: 12
    },
    amenities: ["WiFi", "USB Charging", "Blanket", "Pillow", "Snacks"],
    rating: 4.7
  },
  {
    id: "bus-003",
    name: "City Connect",
    busNumber: "AP-03-G-3344",
    from: "Hyderabad",
    to: "Vijayawada",
    departureTime: "10:30",
    arrivalTime: "16:30",
    price: 600,
    type: "Non-AC",
    seats: {
      total: 45,
      available: 30
    },
    amenities: ["Water Bottle"],
    rating: 3.8
  },
  {
    id: "bus-004",
    name: "Royal Cruiser",
    busNumber: "KL-05-H-7890",
    from: "Kochi",
    to: "Bangalore",
    departureTime: "18:00",
    arrivalTime: "06:00",
    price: 1200,
    type: "AC",
    seats: {
      total: 38,
      available: 20
    },
    amenities: ["WiFi", "USB Charging", "Blanket", "Pillow", "Entertainment", "Food"],
    rating: 4.8
  },
  {
    id: "bus-005",
    name: "Budget Express",
    busNumber: "MH-02-J-9876",
    from: "Mumbai",
    to: "Pune",
    departureTime: "07:30",
    arrivalTime: "10:30",
    price: 350,
    type: "Non-AC",
    seats: {
      total: 50,
      available: 35
    },
    amenities: ["Water Bottle"],
    rating: 3.5
  },
  {
    id: "bus-006",
    name: "Luxury Liner",
    busNumber: "TN-01-K-5544",
    from: "Chennai",
    to: "Coimbatore",
    departureTime: "21:00",
    arrivalTime: "05:00",
    price: 980,
    type: "Sleeper",
    seats: {
      total: 32,
      available: 8
    },
    amenities: ["WiFi", "USB Charging", "Blanket", "Pillow", "Entertainment"],
    rating: 4.6
  },
  {
    id: "bus-007",
    name: "Mountain Rider",
    busNumber: "KA-09-L-1234",
    from: "Bangalore",
    to: "Ooty",
    departureTime: "20:00",
    arrivalTime: "06:00",
    price: 850,
    type: "Semi-Sleeper",
    seats: {
      total: 36,
      available: 18
    },
    amenities: ["WiFi", "USB Charging", "Blanket"],
    rating: 4.2
  },
  {
    id: "bus-008",
    name: "Highway Express",
    busNumber: "DL-04-M-6789",
    from: "Delhi",
    to: "Jaipur",
    departureTime: "06:00",
    arrivalTime: "12:00",
    price: 550,
    type: "AC",
    seats: {
      total: 42,
      available: 28
    },
    amenities: ["WiFi", "USB Charging", "Water Bottle"],
    rating: 4.0
  }
];

export const cities = Array.from(new Set([
  ...buses.map(bus => bus.from),
  ...buses.map(bus => bus.to)
])).sort();
