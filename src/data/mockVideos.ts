import { Video, User, LiveStream } from '../types';

export const CURRENT_USER: User = {
  id: 'm1',
  name: 'Selam Leather',
  username: 'selam_leather',
  avatar: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/134086a8-13a2-4876-a6eb-0b7c72f21f58/merchant-profile-88e236b7-1773118591595.webp',
  isVerified: true,
  phone: '+251911000000',
  bio: 'Premium handmade leather goods from the heart of Ethiopia. \ud83c\uddea\ud83c\uddf9 \u2728',
  followers: '45.8K',
  following: '1.2K',
  likesCount: '2.4M'
};

export const MOCK_VIDEOS: Video[] = [
  {
    id: '1',
    url: 'https://assets.mixkit.co/videos/preview/mixkit-girl-in-neon-light-1282-large.mp4',
    thumbnail: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/134086a8-13a2-4876-a6eb-0b7c72f21f58/merchant-profile-88e236b7-1773118591595.webp',
    caption: 'Discover the best handmade leather bags in Addis! \ud83d\udc5c #EthiopianFashion #Handmade',
    category: 'Merchants',
    likes: 1240,
    shares: 85,
    ctaText: 'Buy Now',
    ctaLink: 'tel:+251911000000',
    hashtags: ['EthiopianFashion', 'Handmade'],
    user: CURRENT_USER,
    isLive: true
  },
  {
    id: '2',
    url: 'https://assets.mixkit.co/videos/preview/mixkit-meadow-with-river-at-sunset-41221-large.mp4',
    thumbnail: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/134086a8-13a2-4876-a6eb-0b7c72f21f58/tourism-thumb-438b45e6-1773118591884.webp',
    caption: 'Breathtaking sunset in the Simien Mountains. Plan your next trip with us! \ud83c\udfd4\ufe0f #VisitEthiopia #Tourism',
    category: 'Tourism',
    likes: 3500,
    shares: 420,
    ctaText: 'Contact Us',
    ctaLink: 'https://t.me/ethiotourism',
    hashtags: ['VisitEthiopia', 'Tourism'],
    user: {
      id: 't1',
      name: 'Ethiopia Travels',
      username: 'ethio_travels',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=travel',
      isVerified: true,
      telegram: 'ethiotourism',
      followers: '12K',
      following: '45',
      likesCount: '89K'
    }
  },
  {
    id: '3',
    url: 'https://assets.mixkit.co/videos/preview/mixkit-man-dancing-under-a-street-light-at-night-34440-large.mp4',
    thumbnail: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/134086a8-13a2-4876-a6eb-0b7c72f21f58/cafe-thumb-17f1f2e2-1773118597224.webp',
    caption: 'My new single "Addis Night" is out now! Check the link in bio. \ud83c\udfb5 #NewMusic #EthiopianArtist',
    category: 'Music',
    likes: 8900,
    shares: 1200,
    ctaText: 'Listen Now',
    ctaLink: 'https://youtube.com',
    hashtags: ['NewMusic', 'EthiopianArtist'],
    user: {
      id: 'a1',
      name: 'Abel Tesfaye',
      username: 'abel_official',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=artist',
      isVerified: true,
      followers: '1.5M',
      following: '230',
      likesCount: '12M'
    }
  },
  {
    id: '4',
    url: 'https://assets.mixkit.co/videos/preview/mixkit-coffee-beans-falling-into-a-wooden-bowl-24953-large.mp4',
    thumbnail: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/134086a8-13a2-4876-a6eb-0b7c72f21f58/cafe-thumb-17f1f2e2-1773118597224.webp',
    caption: 'The authentic taste of Ethiopian coffee. Visit our cafe in Bole! \u2615 #CoffeeLovers #Addis',
    category: 'Merchants',
    likes: 450,
    shares: 22,
    ctaText: 'Order Now',
    ctaLink: 'https://t.me/ethio_coffee',
    hashtags: ['CoffeeLovers', 'Addis'],
    user: {
      id: 'm2',
      name: 'Bole Coffee',
      username: 'bole_coffee',
      avatar: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/134086a8-13a2-4876-a6eb-0b7c72f21f58/cafe-thumb-17f1f2e2-1773118597224.webp',
      isVerified: false,
      followers: '3.4K',
      following: '120',
      likesCount: '15K'
    }
  }
];

export const MOCK_LIVE_STREAM: LiveStream = {
  id: 'live1',
  creator: CURRENT_USER,
  viewerCount: 1250,
  videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-girl-in-neon-light-1282-large.mp4',
  title: '\u1230\u120b\u121d \u120c\u1230\u122d \u1240\u1325\u1273 \u1235\u122d\u132a\u1275'
};