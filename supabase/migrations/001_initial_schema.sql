-- ================================================
-- 宠缘 PetConnect 数据库迁移脚本
-- 请在 Supabase SQL Editor 中执行此脚本
-- ================================================

-- 1. 创建 profiles 表 (用户资料)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username TEXT NOT NULL,
  avatar TEXT,
  phone TEXT,
  city TEXT,
  is_verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. 创建 pets 表 (宠物信息)
CREATE TABLE IF NOT EXISTS public.pets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  breed TEXT NOT NULL,
  age TEXT NOT NULL,
  gender TEXT CHECK (gender IN ('妹妹', '弟弟')),
  weight TEXT,
  location TEXT,
  latitude DOUBLE PRECISION,
  longitude DOUBLE PRECISION,
  tags TEXT[] DEFAULT '{}',
  description TEXT,
  image TEXT,
  is_vaccinated BOOLEAN DEFAULT FALSE,
  is_neutered BOOLEAN DEFAULT FALSE,
  has_chip BOOLEAN DEFAULT FALSE,
  is_dewormed BOOLEAN DEFAULT FALSE,
  owner_id UUID REFERENCES public.profiles(id),
  status TEXT DEFAULT 'available' CHECK (status IN ('available', 'pending', 'adopted')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. 创建 adoption_applications 表 (领养申请)
CREATE TABLE IF NOT EXISTS public.adoption_applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  pet_id UUID REFERENCES public.pets(id) NOT NULL,
  applicant_id UUID REFERENCES public.profiles(id) NOT NULL,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  city TEXT,
  residence_type TEXT,
  has_garden BOOLEAN,
  experience TEXT,
  motivation TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. 创建 conversations 表 (会话)
CREATE TABLE IF NOT EXISTS public.conversations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user1_id UUID REFERENCES public.profiles(id) NOT NULL,
  user2_id UUID REFERENCES public.profiles(id) NOT NULL,
  pet_id UUID REFERENCES public.pets(id),
  last_message TEXT,
  last_message_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. 创建 messages 表 (消息)
CREATE TABLE IF NOT EXISTS public.messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id UUID REFERENCES public.conversations(id) ON DELETE CASCADE NOT NULL,
  sender_id UUID REFERENCES public.profiles(id) NOT NULL,
  text TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. 创建 favorites 表 (收藏)
CREATE TABLE IF NOT EXISTS public.favorites (
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  pet_id UUID REFERENCES public.pets(id) ON DELETE CASCADE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (user_id, pet_id)
);

-- ================================================
-- 创建索引
-- ================================================

CREATE INDEX IF NOT EXISTS idx_pets_status ON public.pets(status);
CREATE INDEX IF NOT EXISTS idx_pets_owner ON public.pets(owner_id);
CREATE INDEX IF NOT EXISTS idx_applications_pet ON public.adoption_applications(pet_id);
CREATE INDEX IF NOT EXISTS idx_applications_applicant ON public.adoption_applications(applicant_id);
CREATE INDEX IF NOT EXISTS idx_conversations_users ON public.conversations(user1_id, user2_id);
CREATE INDEX IF NOT EXISTS idx_messages_conversation ON public.messages(conversation_id);

-- ================================================
-- 启用 Row Level Security (RLS)
-- ================================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.adoption_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.favorites ENABLE ROW LEVEL SECURITY;

-- ================================================
-- RLS 策略
-- ================================================

-- Profiles: 用户可以查看所有资料，只能修改自己的
CREATE POLICY "Profiles are viewable by everyone" ON public.profiles
  FOR SELECT USING (true);

CREATE POLICY "Users can update their own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert their own profile" ON public.profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

-- Pets: 所有人可查看，登录用户可创建，只有主人可修改
CREATE POLICY "Pets are viewable by everyone" ON public.pets
  FOR SELECT USING (true);

CREATE POLICY "Authenticated users can create pets" ON public.pets
  FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Owners can update their pets" ON public.pets
  FOR UPDATE USING (auth.uid() = owner_id);

-- Applications: 申请人可查看自己的申请，宠物主人可查看相关申请
CREATE POLICY "Applicants can view their applications" ON public.adoption_applications
  FOR SELECT USING (auth.uid() = applicant_id);

CREATE POLICY "Pet owners can view applications for their pets" ON public.adoption_applications
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.pets WHERE pets.id = adoption_applications.pet_id AND pets.owner_id = auth.uid()
    )
  );

CREATE POLICY "Authenticated users can create applications" ON public.adoption_applications
  FOR INSERT WITH CHECK (auth.uid() = applicant_id);

CREATE POLICY "Pet owners can update application status" ON public.adoption_applications
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM public.pets WHERE pets.id = adoption_applications.pet_id AND pets.owner_id = auth.uid()
    )
  );

-- Conversations: 参与者可查看和创建
CREATE POLICY "Users can view their conversations" ON public.conversations
  FOR SELECT USING (auth.uid() = user1_id OR auth.uid() = user2_id);

CREATE POLICY "Authenticated users can create conversations" ON public.conversations
  FOR INSERT WITH CHECK (auth.uid() = user1_id);

-- Messages: 会话参与者可查看和发送
CREATE POLICY "Users can view messages in their conversations" ON public.messages
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.conversations 
      WHERE conversations.id = messages.conversation_id 
      AND (conversations.user1_id = auth.uid() OR conversations.user2_id = auth.uid())
    )
  );

CREATE POLICY "Users can send messages to their conversations" ON public.messages
  FOR INSERT WITH CHECK (
    auth.uid() = sender_id AND
    EXISTS (
      SELECT 1 FROM public.conversations 
      WHERE conversations.id = messages.conversation_id 
      AND (conversations.user1_id = auth.uid() OR conversations.user2_id = auth.uid())
    )
  );

-- Favorites: 用户可管理自己的收藏
CREATE POLICY "Users can view their favorites" ON public.favorites
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can add favorites" ON public.favorites
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can remove favorites" ON public.favorites
  FOR DELETE USING (auth.uid() = user_id);

-- ================================================
-- 启用 Realtime
-- ================================================

ALTER PUBLICATION supabase_realtime ADD TABLE public.messages;

-- ================================================
-- 插入示例数据 (可选)
-- ================================================

-- 插入示例宠物数据
INSERT INTO public.pets (name, breed, age, gender, weight, location, tags, description, image, is_vaccinated, is_neutered, has_chip, is_dewormed, status)
VALUES 
  ('豆豆', '金毛猎犬', '2岁', '妹妹', '15kg', '上海，静安区', ARRAY['性格温顺'], '豆豆是一只非常亲人且听话的狗狗，希望能找到一个温暖的家。', 'https://lh3.googleusercontent.com/aida-public/AB6AXuCZcNK-JCxx1BKbEUnj8Cms_U5rXSfDrSsWVm68c4yHM0ATTL4qjR9LjZgajSZK1PsiKEGQEDscP6EU2lD9eEyNY4fNkWy_v4VCEA9ryiVlLsUkA6xpR7Do0584lQWUSJEC-oaRj6PnvtVYprGl7ducmbrNv0iYVstRbGrydUQVc8ccuxgdc3f6b9oM7pI6YTe_sIT5WcFAYUwlzG-7ZgaWS1mHxAfYK2AlOzuvmYQuEioQLEOvGOZKK1efRT5Uk_lb-1ZVY6a9e4Y', true, true, true, true, 'available'),
  ('花卷', '暹罗猫', '1岁', '妹妹', '4kg', '上海，徐汇区', ARRAY['已驱虫'], '活泼好动，粘人。', 'https://lh3.googleusercontent.com/aida-public/AB6AXuCr4RM5CP6ikt9cxna_3vFN5fnJ04BduphAmntpEb0DuWvYU1T1ee561_CIxt9Esj5H5WLsJM1vEE8VLc9dLvJhLgAtwY9fQ_SIPZdpKV2C18djPlMTevjPiec2p8xebSzEbJXFxB_24eNjQxUDb6K1wAMStIDhVtI7tjqD8IujJBE9oZ9jkH2QdFTBYPGdm-H_rYZl6UHyGmtA7w02qJ6yLABnpdxLLuMUMWmGwEhUyuCgeC5YFJCa188HMy-GcNEwiN914VikkVQ', true, false, false, true, 'available'),
  ('小黑', '比格犬', '3岁', '弟弟', '12kg', '上海，长宁区', ARRAY['已接种'], '稳重可靠，警觉性高。', 'https://lh3.googleusercontent.com/aida-public/AB6AXuDyfLO7P446vZYdMRFhAUVaL8n5ZtJYUw0VjUicEa_vVPHVJcqYu1KMiK5seh4jmXtbZwgPCzxH1kjD0POKpw0KlHtar-by7PX537fhS5-JOKwIQK7vmrCb7J8gPgFuYOQ0m-Lifu3LP9NYPWI7QGJt8eyVhSA3RGBvD88h-LA8lOt6VT_0bo-T3n6gt_WeHx0dnumvveXkAVRRQhwNvK2EX7G-baP88AuFWRWTRRk_0FEdbRkohDTBLPFfFfz3BOCSpKC89UV2NSA', true, true, true, true, 'available'),
  ('球球', '垂耳兔', '6个月', '妹妹', '1.5kg', '上海，普陀区', ARRAY['性格温顺'], '超级软萌，爱吃草。', 'https://lh3.googleusercontent.com/aida-public/AB6AXuClLYLSYzWVcB7u8AmCP3YKJtifdzWTTXhz_exyRIJrZaiZqXMCLBVmbTd4gqEbhFjKUUKjWAIQQJFh6qaf8tWiRhFP54EM2xCYHH-6DBsYqwhxhp9RBwXvrbXGvzi-6yAOg79U1gM6ndb1d_aByuTRrp3qt55wm8JZDdz_IyxVv-4SdWdN87VqLEzu77Q4hHbg6uHcjTy_CT5Zss4v50vwDZiSWBwSU210XdYK_VN7rC-ZRx_oqMn3jdt9C9HdOVwRRZh1PTsBpAw', true, false, false, true, 'available');
