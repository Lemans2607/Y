import { DriverProfile, Post, Message } from './types';

export const MOCK_DRIVERS: DriverProfile[] = [
  {
    id: '1',
    firstName: 'Jean',
    lastName: 'Abena',
    email: 'jean.abena@email.cm',
    role: 'driver',
    avatarUrl: 'https://picsum.photos/seed/jean/200/200',
    licenseNumber: 'LT-2020-8392',
    categories: ['B', 'D'],
    city: 'Douala',
    yearsExperience: 8,
    isVerified: true,
    specializations: ['Transport Urbain', 'Taxi'],
    bio: 'Chauffeur de taxi expérimenté à Douala. Conduite prudente et véhicule climatisé.',
    status: 'available'
  },
  {
    id: '2',
    firstName: 'Samuel',
    lastName: 'Eto',
    email: 'samuel.eto@email.cm',
    role: 'driver',
    avatarUrl: 'https://picsum.photos/seed/samuel/200/200',
    licenseNumber: 'CE-2018-1122',
    categories: ['C', 'E'],
    city: 'Yaoundé',
    yearsExperience: 12,
    isVerified: true,
    specializations: ['Poids Lourds', 'International'],
    bio: 'Transport de marchandises Douala-Ndjamena. Spécialiste camion remorque.',
    status: 'busy'
  },
  {
    id: '3',
    firstName: 'Marie',
    lastName: 'Nguene',
    email: 'marie.n@email.cm',
    role: 'driver',
    avatarUrl: 'https://picsum.photos/seed/marie/200/200',
    licenseNumber: 'OU-2022-3344',
    categories: ['B'],
    city: 'Bafoussam',
    yearsExperience: 3,
    isVerified: false,
    specializations: ['Transport Privé', 'VTC'],
    bio: 'Disponible pour courses privées et événements dans la région de l’Ouest.',
    status: 'available'
  },
  {
    id: '4',
    firstName: 'Ibrahim',
    lastName: 'Bello',
    email: 'ibrahim.b@email.cm',
    role: 'driver',
    avatarUrl: 'https://picsum.photos/seed/ibrahim/200/200',
    licenseNumber: 'NO-2015-5566',
    categories: ['D'],
    city: 'Garoua',
    yearsExperience: 15,
    isVerified: true,
    specializations: ['Transport en Commun', 'Bus'],
    bio: 'Chauffeur de bus interurbain. Ligne Garoua-Ngaoundéré.',
    status: 'off'
  }
];

export const MOCK_POSTS: Post[] = [
  {
    id: '101',
    authorId: '2',
    content: '⚠️ Attention travaux sur l’axe lourd Douala-Yaoundé au niveau d’Edéa. Ralentissement important.',
    type: 'alert',
    likes: 45,
    comments: 12,
    timestamp: 'Il y a 2h'
  },
  {
    id: '102',
    authorId: '1',
    content: 'Bonjour les collègues ! Je cherche un remplaçant pour mon taxi ce weekend sur Douala. Permis B requis.',
    type: 'job',
    likes: 8,
    comments: 5,
    timestamp: 'Il y a 5h'
  },
  {
    id: '103',
    authorId: '4',
    content: 'Nouveau contrôle technique validé ! Prêt pour la route.',
    imageUrl: 'https://picsum.photos/seed/truck/600/300',
    type: 'general',
    likes: 24,
    comments: 2,
    timestamp: 'Hier'
  }
];

export const MOCK_MESSAGES: Message[] = [
  {
    id: 'm1',
    senderId: '2',
    receiverId: 'currentUser',
    content: 'Salut, tu es disponible pour un trajet vers Kribi ?',
    timestamp: '10:30',
    read: false
  },
  {
    id: 'm2',
    senderId: 'currentUser',
    receiverId: '2',
    content: 'Bonjour Samuel, oui je suis dispo à partir de demain.',
    timestamp: '10:35',
    read: true
  }
];