import { Patient, User } from "@/types/patient";

export const mockUsers: User[] = [
  { username: "admin", password: "admin123", role: "admin" },
  { username: "doctor", password: "doctor123", role: "doctor" },
];

export const mockPatients: Patient[] = [
  {
    id: "1",
    name: "Rajesh Kumar",
    age: 45,
    gender: "Male",
    phone: "+91 98765 43210",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop",
    mouthImages: [
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&h=300&fit=crop",
    ],
    location: "Mumbai, Maharashtra",
    createdAt: new Date("2024-01-15"),
  },
  {
    id: "2",
    name: "Priya Sharma",
    age: 38,
    gender: "Female",
    phone: "+91 98765 43211",
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop",
    mouthImages: [
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&h=300&fit=crop",
    ],
    location: "Delhi, NCR",
    createdAt: new Date("2024-01-16"),
  },
  {
    id: "3",
    name: "Amit Patel",
    age: 52,
    gender: "Male",
    phone: "+91 98765 43212",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop",
    mouthImages: [
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&h=300&fit=crop",
    ],
    location: "Ahmedabad, Gujarat",
    createdAt: new Date("2024-01-17"),
  },
  {
    id: "4",
    name: "Sunita Reddy",
    age: 41,
    gender: "Female",
    phone: "+91 98765 43213",
    photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=300&fit=crop",
    mouthImages: [
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&h=300&fit=crop",
    ],
    location: "Hyderabad, Telangana",
    createdAt: new Date("2024-01-18"),
  },
];

export const hospitals = [
  { name: "Tata Memorial Hospital", location: "Mumbai, Maharashtra" },
  { name: "AIIMS Delhi", location: "Delhi, NCR" },
  { name: "Gujarat Cancer Research Institute", location: "Ahmedabad, Gujarat" },
  { name: "Nizam's Institute of Medical Sciences", location: "Hyderabad, Telangana" },
  { name: "Cancer Institute (WIA)", location: "Chennai, Tamil Nadu" },
  { name: "Kidwai Memorial Institute", location: "Bangalore, Karnataka" },
];
