export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: "Male" | "Female" | "Other";
  phone: string;
  photo: string;
  mouthImages: string[];
  cancerDetected?: boolean;
  cancerPercentage?: number;
  location?: string;
  assignedHospital?: string;
  createdAt: Date;
}

export type UserRole = "admin" | "doctor";

export interface User {
  username: string;
  password: string;
  role: UserRole;
}
