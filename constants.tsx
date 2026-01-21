
import { Pet, Conversation, User } from './types';

export const MOCK_USER: User = {
  id: 'u1',
  username: '爱宠人士豆妈',
  avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAuvx5eJOdhDliXMsPtTlrckS25kaivTP2n-Q4M5kgemNWJDdBbBDY8htbWchg_qzYgjOImAhKOhNWFs035kEK0PpBYYHuDeJOqij14WETMz9UflwQxDD_ijwPpkb66CmmSvbct9g4WA00GxxQ6jMObyhvNfV-eCbvO7KX8fPdATxPH8tr5ekN7Xth7WnWGbF_J0ppJGSt8Tvoyon890i9NXqm0rlmNeTeDhK7WmMqZHrnEbu23funEuKkTWIxiE1RqsOTVOAZvOEs',
  isVerified: true,
  stats: {
    favorites: 12,
    following: 48,
    footprints: 156
  }
};

export const MOCK_PETS: Pet[] = [
  {
    id: 'p1',
    name: '豆豆',
    breed: '金毛猎犬',
    age: '2岁',
    gender: '妹妹',
    weight: '15kg',
    distance: '1.2km',
    location: '上海，静安区',
    tags: ['性格温顺'],
    description: '豆豆是一只非常亲人且听话的狗狗，希望能找到一个温暖的家。',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCZcNK-JCxx1BKbEUnj8Cms_U5rXSfDrSsWVm68c4yHM0ATTL4qjR9LjZgajSZK1PsiKEGQEDscP6EU2lD9eEyNY4fNkWy_v4VCEA9ryiVlLsUkA6xpR7Do0584lQWUSJEC-oaRj6PnvtVYprGl7ducmbrNv0iYVstRbGrydUQVc8ccuxgdc3f6b9oM7pI6YTe_sIT5WcFAYUwlzG-7ZgaWS1mHxAfYK2AlOzuvmYQuEioQLEOvGOZKK1efRT5Uk_lb-1ZVY6a9e4Y',
    isVaccinated: true,
    isNeutered: true,
    hasChip: true,
    isDewormed: true
  },
  {
    id: 'p2',
    name: '花卷',
    breed: '暹罗猫',
    age: '1岁',
    gender: '妹妹',
    weight: '4kg',
    distance: '0.8km',
    location: '上海，徐汇区',
    tags: ['已驱虫'],
    description: '活泼好动，粘人。',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCr4RM5CP6ikt9cxna_3vFN5fnJ04BduphAmntpEb0DuWvYU1T1ee561_CIxt9Esj5H5WLsJM1vEE8VLc9dLvJhLgAtwY9fQ_SIPZdpKV2C18djPlMTevjPiec2p8xebSzEbJXFxB_24eNjQxUDb6K1wAMStIDhVtI7tjqD8IujJBE9oZ9jkH2QdFTBYPGdm-H_rYZl6UHyGmtA7w02qJ6yLABnpdxLLuMUMWmGwEhUyuCgeC5YFJCa188HMy-GcNEwiN914VikkVQ',
    isVaccinated: true,
    isNeutered: false,
    hasChip: false,
    isDewormed: true
  },
  {
    id: 'p3',
    name: '小黑',
    breed: '比格犬',
    age: '3岁',
    gender: '弟弟',
    weight: '12kg',
    distance: '3.1km',
    location: '上海，长宁区',
    tags: ['已接种'],
    description: '稳重可靠，警觉性高。',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDyfLO7P446vZYdMRFhAUVaL8n5ZtJYUw0VjUicEa_vVPHVJcqYu1KMiK5seh4jmXtbZwgPCzxH1kjD0POKpw0KlHtar-by7PX537fhS5-JOKwIQK7vmrCb7J8gPgFuYOQ0m-Lifu3LP9NYPWI7QGJt8eyVhSA3RGBvD88h-LA8lOt6VT_0bo-T3n6gt_WeHx0dnumvveXkAVRRQhwNvK2EX7G-baP88AuFWRWTRRk_0FEdbRkohDTBLPFfFfz3BOCSpKC89UV2NSA',
    isVaccinated: true,
    isNeutered: true,
    hasChip: true,
    isDewormed: true
  },
  {
    id: 'p4',
    name: '球球',
    breed: '垂耳兔',
    age: '6个月',
    gender: '妹妹',
    weight: '1.5kg',
    distance: '1.8km',
    location: '上海，普陀区',
    tags: ['性格温顺'],
    description: '超级软萌，爱吃草。',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuClLYLSYzWVcB7u8AmCP3YKJtifdzWTTXhz_exyRIJrZaiZqXMCLBVmbTd4gqEbhFjKUUKjWAIQQJFh6qaf8tWiRhFP54EM2xCYHH-6DBsYqwhxhp9RBwXvrbXGvzi-6yAOg79U1gM6ndb1d_aByuTRrp3qt55wm8JZDdz_IyxVv-4SdWdN87VqLEzu77Q4hHbg6uHcjTy_CT5Zss4v50vwDZiSWBwSU210XdYK_VN7rC-ZRx_oqMn3jdt9C9HdOVwRRZh1PTsBpAw',
    isVaccinated: true,
    isNeutered: false,
    hasChip: false,
    isDewormed: true
  }
];

export const MOCK_CONVERSATIONS: Conversation[] = [
  {
    id: 'c1',
    userId: 'r1',
    userName: '阳光流浪狗之家',
    userAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAEZzgCrAmAolt3_pQHjB4kdbMQvOWWwMYgC5-JvJZ8avPFTXlQpWyV-4D4UqUjxVxabmaUXpRNdDx2pQiGs9DCbBSPIBMi5wbxQJO960t1rQvtjw-wXCoRewi_t_fJ8pY9BAoL5oCLsyxXuBmGgeeM-dWaBRD9u45axM__aB07YFeVs4VUvo1uV_1f_y7DWfgVStpesdvV02LGHOjwbalgDlBCTlWlNiqrZscHHy3hXMEext4CkOZbVW8kjlKFI5Dy3E-4uSPVj8Y',
    lastMessage: '请问豆豆现在还能领养吗？',
    time: '下午 2:30',
    unreadCount: 1,
    isOnline: true
  },
  {
    id: 'c2',
    userId: 'r2',
    userName: '志愿者张小姐',
    userAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCGzkuJCEq66hqyw3ooTEsFk4twR02LbvwlohRk_92AUI5YiZV1kNon2beV3WgFZl7NE68tBMu9i8JSO5r3hdZAILroq7ZQcl0OapPWvne-NGADqxlSenctzmg3dQwi2xXkYzoQElB1tiF1MtzZu-byK_It1grLmgd5jmvVWxz47z6zr5iogsyevTcwrHWw3hplENzmxPGZTfwkXn0tU0CFnZjb-EeIx8K9H1L9DnxzzrXOg1LBTzN2NLpXA915b5PfN0mt1hlRSCI',
    lastMessage: '你好，已经收到你的领养申请了，请...',
    time: '昨天',
    unreadCount: 0,
    isOnline: false
  }
];
