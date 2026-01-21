import { supabase } from '../lib/supabase';
import type { Database } from '../lib/database.types';

type Profile = Database['public']['Tables']['profiles']['Row'];
type ProfileInsert = Database['public']['Tables']['profiles']['Insert'];
type ProfileUpdate = Database['public']['Tables']['profiles']['Update'];

export interface AuthUser {
    id: string;
    email: string;
    profile: Profile | null;
}

/**
 * 用户注册
 */
export async function signUp(email: string, password: string, username: string): Promise<AuthUser> {
    const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
            data: {
                username, // 传递给触发器使用
            },
        },
    });

    if (error) throw error;
    if (!data.user) throw new Error('注册失败');

    // Profile 会由数据库触发器自动创建，这里等待一下确保创建完成
    await new Promise(resolve => setTimeout(resolve, 500));

    // 获取新创建的 profile
    const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', data.user.id)
        .single();

    return {
        id: data.user.id,
        email: data.user.email!,
        profile,
    };
}

/**
 * 用户登录
 */
export async function signIn(email: string, password: string): Promise<AuthUser> {
    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
    });

    if (error) throw error;
    if (!data.user) throw new Error('登录失败');

    // 获取用户资料
    const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', data.user.id)
        .single();

    return {
        id: data.user.id,
        email: data.user.email!,
        profile,
    };
}

/**
 * 退出登录
 */
export async function signOut(): Promise<void> {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
}

/**
 * 获取当前用户
 */
export async function getCurrentUser(): Promise<AuthUser | null> {
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return null;

    const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

    return {
        id: user.id,
        email: user.email!,
        profile,
    };
}

/**
 * 更新用户资料
 */
export async function updateProfile(data: ProfileUpdate): Promise<Profile> {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('请先登录');

    const { data: profile, error } = await supabase
        .from('profiles')
        .update(data)
        .eq('id', user.id)
        .select()
        .single();

    if (error) throw error;
    return profile;
}

/**
 * 获取用户统计数据
 */
export async function getUserStats(userId: string) {
    const [favoritesResult, footprintsResult] = await Promise.all([
        supabase.from('favorites').select('*', { count: 'exact', head: true }).eq('user_id', userId),
        supabase.from('pets').select('*', { count: 'exact', head: true }).eq('owner_id', userId),
    ]);

    return {
        favorites: favoritesResult.count || 0,
        following: 0, // 暂未实现关注功能
        footprints: footprintsResult.count || 0,
    };
}

/**
 * 监听认证状态变化
 */
export function onAuthStateChange(callback: (user: AuthUser | null) => void) {
    return supabase.auth.onAuthStateChange(async (event, session) => {
        if (session?.user) {
            const { data: profile } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', session.user.id)
                .single();

            callback({
                id: session.user.id,
                email: session.user.email!,
                profile,
            });
        } else {
            callback(null);
        }
    });
}
