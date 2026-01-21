
export interface Pet {
  id: string;
  name: string;
  breed: string;
  age: string;
  gender: '妹妹' | '弟弟';
  weight: string;
  distance: string;
  location: string;
  tags: string[];
  description: string;
  image: string;
  isVaccinated: boolean;
  isNeutered: boolean;
  hasChip: boolean;
  isDewormed: boolean;
}

export interface User {
  id: string;
  username: string;
  avatar: string;
  isVerified: boolean;
  stats: {
    favorites: number;
    following: number;
    footprints: number;
  };
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
  isMe: boolean;
}

export interface Conversation {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  lastMessage: string;
  time: string;
  unreadCount: number;
  isOnline: boolean;
}

export enum PageType {
  SPLASH = 'splash',
  LOGIN = 'login',
  HOME = 'home',
  PET_DETAIL = 'pet_detail',
  ADOPTION_FORM = 'adoption_form',
  MESSAGE_CENTER = 'message_center',
  CHAT = 'chat',
  PROFILE = 'profile'
}
