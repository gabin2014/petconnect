-- ================================================
-- 修复 RLS 策略 - 添加自动创建 Profile 的触发器
-- 请在 Supabase SQL Editor 中执行此脚本
-- ================================================

-- 创建一个函数，在用户注册时自动创建 profile
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, username, avatar)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'username', split_part(NEW.email, '@', 1)),
    NULL
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 删除旧触发器（如果存在）
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

-- 创建触发器
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 更新 profiles 表的 RLS 策略，允许服务端角色插入
-- 删除旧的插入策略
DROP POLICY IF EXISTS "Users can insert their own profile" ON public.profiles;

-- 创建新的插入策略（允许服务端触发器插入）
CREATE POLICY "Service role can insert profiles" ON public.profiles
  FOR INSERT WITH CHECK (true);

-- 如果需要，也让用户自己能更新
CREATE POLICY "Users can insert their own profile" ON public.profiles
  FOR INSERT WITH CHECK (auth.uid() = id);
