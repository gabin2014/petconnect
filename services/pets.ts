import { supabase } from '../lib/supabase';
import type { Database } from '../lib/database.types';
import type { Pet } from '../types';

type PetRow = Database['public']['Tables']['pets']['Row'];
type PetInsert = Database['public']['Tables']['pets']['Insert'];

export interface PetFilters {
    category?: '全部' | '狗狗' | '猫咪';
    search?: string;
    status?: 'available' | 'pending' | 'adopted';
}

/**
 * 将数据库行转换为前端 Pet 类型
 */
function mapPetRowToPet(row: PetRow, userLocation?: { lat: number; lng: number }): Pet {
    // 计算距离 (简化计算)
    let distance = '未知';
    if (userLocation && row.latitude && row.longitude) {
        const dist = calculateDistance(
            userLocation.lat,
            userLocation.lng,
            row.latitude,
            row.longitude
        );
        distance = `${dist.toFixed(1)}km`;
    }

    return {
        id: row.id,
        name: row.name,
        breed: row.breed,
        age: row.age,
        gender: row.gender,
        weight: row.weight || '',
        distance,
        location: row.location || '',
        tags: row.tags || [],
        description: row.description || '',
        image: row.image || '',
        isVaccinated: row.is_vaccinated,
        isNeutered: row.is_neutered,
        hasChip: row.has_chip,
        isDewormed: row.is_dewormed,
    };
}

/**
 * 计算两点之间的距离 (公里)
 */
function calculateDistance(lat1: number, lng1: number, lat2: number, lng2: number): number {
    const R = 6371; // 地球半径 (公里)
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) ** 2 +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLng / 2) ** 2;
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}

/**
 * 获取宠物列表
 */
export async function getPets(filters?: PetFilters): Promise<Pet[]> {
    let query = supabase
        .from('pets')
        .select('*')
        .eq('status', filters?.status || 'available')
        .order('created_at', { ascending: false });

    // 按类别筛选
    if (filters?.category === '狗狗') {
        query = query.or('breed.ilike.%犬%,breed.ilike.%狗%');
    } else if (filters?.category === '猫咪') {
        query = query.or('breed.ilike.%猫%');
    }

    // 搜索
    if (filters?.search) {
        query = query.or(`name.ilike.%${filters.search}%,breed.ilike.%${filters.search}%`);
    }

    const { data, error } = await query;

    if (error) throw error;

    // 尝试获取用户位置
    let userLocation: { lat: number; lng: number } | undefined;
    try {
        const pos = await new Promise<GeolocationPosition>((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 5000 });
        });
        userLocation = { lat: pos.coords.latitude, lng: pos.coords.longitude };
    } catch {
        // 用户未授权或获取失败
    }

    return (data || []).map(row => mapPetRowToPet(row, userLocation));
}

/**
 * 获取宠物详情
 */
export async function getPetById(id: string): Promise<Pet | null> {
    const { data, error } = await supabase
        .from('pets')
        .select('*')
        .eq('id', id)
        .single();

    if (error) {
        if (error.code === 'PGRST116') return null; // Not found
        throw error;
    }

    return mapPetRowToPet(data);
}

/**
 * 发布宠物 (送养)
 */
export async function createPet(pet: Omit<PetInsert, 'id' | 'created_at'>): Promise<Pet> {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('请先登录');

    const { data, error } = await supabase
        .from('pets')
        .insert({
            ...pet,
            owner_id: user.id,
        })
        .select()
        .single();

    if (error) throw error;
    return mapPetRowToPet(data);
}

/**
 * 更新宠物信息
 */
export async function updatePet(id: string, updates: Partial<PetInsert>): Promise<Pet> {
    const { data, error } = await supabase
        .from('pets')
        .update(updates)
        .eq('id', id)
        .select()
        .single();

    if (error) throw error;
    return mapPetRowToPet(data);
}

/**
 * 检查是否已收藏
 */
export async function isFavorite(petId: string): Promise<boolean> {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return false;

    const { data } = await supabase
        .from('favorites')
        .select('*')
        .eq('user_id', user.id)
        .eq('pet_id', petId)
        .single();

    return !!data;
}

/**
 * 收藏/取消收藏宠物
 */
export async function toggleFavorite(petId: string): Promise<boolean> {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('请先登录');

    const { data: existing } = await supabase
        .from('favorites')
        .select('*')
        .eq('user_id', user.id)
        .eq('pet_id', petId)
        .single();

    if (existing) {
        // 取消收藏
        await supabase
            .from('favorites')
            .delete()
            .eq('user_id', user.id)
            .eq('pet_id', petId);
        return false;
    } else {
        // 添加收藏
        await supabase
            .from('favorites')
            .insert({ user_id: user.id, pet_id: petId });
        return true;
    }
}

/**
 * 获取用户收藏的宠物
 */
export async function getFavorites(): Promise<Pet[]> {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return [];

    const { data, error } = await supabase
        .from('favorites')
        .select('pet_id, pets(*)')
        .eq('user_id', user.id);

    if (error) throw error;

    return (data || [])
        .filter(row => row.pets)
        .map(row => mapPetRowToPet(row.pets as PetRow));
}
