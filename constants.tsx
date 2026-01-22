import React from 'react';
import { 
  Home, 
  Users, 
  MessageSquare, 
  User, 
  MapPin, 
  Award, 
  AlertTriangle, 
  Briefcase, 
  Image as ImageIcon,
  Send,
  LogOut,
  Search,
  CheckCircle,
  Menu,
  X,
  FileText,
  ArrowLeft,
  Bell,
  Map,
  Loader,
  ChevronDown,
  Video,
  Heart,
  Truck,
  Car,
  Bus,
  Bike,
  HardHat,
  Zap,
  Package,
  Ambulance,
  Navigation
} from 'lucide-react';

export const CITIES = ['Douala', 'Yaoundé', 'Bafoussam', 'Garoua', 'Maroua', 'Bamenda', 'Kribi', 'Buéa', 'Ngaoundéré', 'Bertoua'];
export const LICENSE_TYPES = ['A', 'B', 'C', 'D', 'E'];

export const SPECIALIZATIONS_LIST = [
  'Transport Urbain (Taxi)',
  'Transport Interurbain (Bus)',
  'Poids Lourds (Camion)',
  'Transport de Marchandises',
  'VTC / Privé',
  'Moto-taxi',
  'Engins de Chantier',
  'Ambulance / Urgence',
  'Livraison Express'
];

export const SPECIALIZATION_ICONS: Record<string, React.ElementType> = {
  'Transport Urbain (Taxi)': Car,
  'Transport Interurbain (Bus)': Bus,
  'Poids Lourds (Camion)': Truck,
  'Transport de Marchandises': Truck,
  'VTC / Privé': Car,
  'Moto-taxi': Bike,
  'Engins de Chantier': HardHat,
  'Ambulance / Urgence': Ambulance,
  'Livraison Express': Package
};

// Fallback icon helper
export const getSpecIcon = (spec: string) => {
  // Simple keyword matching if exact match fails
  if (SPECIALIZATION_ICONS[spec]) return SPECIALIZATION_ICONS[spec];
  if (spec.toLowerCase().includes('taxi')) return Car;
  if (spec.toLowerCase().includes('bus')) return Bus;
  if (spec.toLowerCase().includes('camion')) return Truck;
  if (spec.toLowerCase().includes('moto')) return Bike;
  return Navigation;
};

export const ICONS = {
  Home, Users, MessageSquare, User, MapPin, Award, AlertTriangle, Briefcase, ImageIcon, Send, LogOut, Search, CheckCircle, Menu, X, FileText, ArrowLeft, Bell, Map, Loader, ChevronDown, Video, Heart, Truck, Car, Bus, Bike, HardHat, Zap, Package, Ambulance, Navigation
};

export const COLORS = {
  primary: 'blue-600',
  secondary: 'orange-500',
  success: 'green-500',
  bg: 'gray-50'
};