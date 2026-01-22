export type LicenseCategory = 'A' | 'B' | 'C' | 'D' | 'E';

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: 'driver' | 'admin';
  avatarUrl: string;
}

export interface DriverProfile extends User {
  licenseNumber: string;
  categories: LicenseCategory[];
  city: string; // e.g., Douala, Yaoundé
  yearsExperience: number;
  isVerified: boolean;
  specializations: string[];
  bio: string;
  status: 'available' | 'busy' | 'off';
}

export interface Post {
  id: string;
  authorId: string;
  content: string;
  imageUrl?: string;
  likes: number;
  comments: number;
  timestamp: string;
  type: 'general' | 'alert' | 'job';
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: string;
  read: boolean;
}

export interface ChatContact {
  driver: DriverProfile;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
}

export interface Notification {
  id: string;
  type: 'contact' | 'alert' | 'system';
  content: string;
  timestamp: string;
  read: boolean;
}