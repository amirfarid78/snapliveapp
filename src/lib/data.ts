import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

const getImage = (id: string) => PlaceHolderImages.find(img => img.id === id) as ImagePlaceholder;

export type User = {
  id: string;
  handle: string;
  avatar: ImagePlaceholder;
  bio: string;
  followers: number;
  following: number;
  likes: number;
};

export type Video = {
  id: string;
  user: User;
  description: string;
  likes: number;
  comments: number;
  shares: number;
  videoThumbnail: ImagePlaceholder;
  hashtags: string[];
};

export const users: User[] = [
  {
    id: '1',
    handle: '@codeWizard',
    avatar: getImage('user-1'),
    bio: 'Coding awesome stuff & sharing my journey! 💻✨ | Follow for tech tips & tricks.',
    followers: 125000,
    following: 250,
    likes: 1300000,
  },
  {
    id: '2',
    handle: '@travelVibes',
    avatar: getImage('user-2'),
    bio: 'Exploring the world one city at a time. 🌍✈️ | Next Stop: Tokyo!',
    followers: 250000,
    following: 500,
    likes: 5800000,
  },
  {
    id: '3',
    handle: '@foodieFusion',
    avatar: getImage('user-3'),
    bio: 'Cooking, eating, and repeating. 🍔🍕🍣 | DM for collabs!',
    followers: 500000,
    following: 120,
    likes: 10200000,
  },
];

export const videos: Video[] = [
  {
    id: '1',
    user: users[0],
    description: 'Just built this amazing animation with CSS only! Check out how smooth it is. #css #webdev #coding',
    likes: 12000,
    comments: 842,
    shares: 2500,
    videoThumbnail: getImage('video-1'),
    hashtags: ['css', 'webdev', 'coding'],
  },
  {
    id: '2',
    user: users[1],
    description: 'Sunrise in the mountains is something else. Truly breathtaking. #nature #travel #sunrise',
    likes: 25000,
    comments: 1200,
    shares: 5000,
    videoThumbnail: getImage('video-2'),
    hashtags: ['nature', 'travel', 'sunrise'],
  },
  {
    id: '3',
    user: users[2],
    description: 'The perfect cheese pull doesn\'t exi... 🧀 #food #cheese #pizza #foodlover',
    likes: 48000,
    comments: 3500,
    shares: 12000,
    videoThumbnail: getImage('video-3'),
    hashtags: ['food', 'cheese', 'pizza', 'foodlover'],
  },
  {
    id: '4',
    user: users[0],
    description: 'My new dance routine is finally ready! What do you guys think? #dance #hiphop #choreography',
    likes: 9800,
    comments: 630,
    shares: 1800,
    videoThumbnail: getImage('video-4'),
    hashtags: ['dance', 'hiphop', 'choreography'],
  },
  {
    id: '5',
    user: users[1],
    description: 'My cat is a fluffy little monster. But I love him. ❤️ #cat #cute #petsoftiktok',
    likes: 72000,
    comments: 5400,
    shares: 22000,
    videoThumbnail: getImage('video-5'),
    hashtags: ['cat', 'cute', 'petsoftiktok'],
  },
];

export const profileVideos = [
    getImage('video-6'),
    getImage('video-7'),
    getImage('video-8'),
    getImage('video-9'),
    getImage('video-10'),
    getImage('video-11'),
    getImage('video-1'),
    getImage('video-2'),
    getImage('video-3'),
]
