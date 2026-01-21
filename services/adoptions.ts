import { supabase } from '../lib/supabase';
import type { Database } from '../lib/database.types';

type ApplicationRow = Database['public']['Tables']['adoption_applications']['Row'];
type ApplicationInsert = Database['public']['Tables']['adoption_applications']['Insert'];

export interface AdoptionFormData {
    petId: string;
    name: string;
    phone: string;
    city?: string;
    residenceType?: string;
    hasGarden?: boolean;
    experience?: string;
    motivation?: string;
}

export interface AdoptionApplication extends Omit<ApplicationRow, 'applicant_id' | 'pet_id' | 'residence_type' | 'has_garden'> {
    petId: string;
    applicantId: string;
    residenceType: string | null;
    hasGarden: boolean | null;
    petName?: string;
    petImage?: string;
}

/**
 * 提交领养申请
 */
export async function submitApplication(formData: AdoptionFormData): Promise<AdoptionApplication> {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('请先登录');

    const { data, error } = await supabase
        .from('adoption_applications')
        .insert({
            pet_id: formData.petId,
            applicant_id: user.id,
            name: formData.name,
            phone: formData.phone,
            city: formData.city,
            residence_type: formData.residenceType,
            has_garden: formData.hasGarden,
            experience: formData.experience,
            motivation: formData.motivation,
        })
        .select()
        .single();

    if (error) throw error;

    return mapApplicationRowToApplication(data);
}

/**
 * 获取我的领养申请列表
 */
export async function getMyApplications(): Promise<AdoptionApplication[]> {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return [];

    const { data, error } = await supabase
        .from('adoption_applications')
        .select(`
      *,
      pets (
        name,
        image
      )
    `)
        .eq('applicant_id', user.id)
        .order('created_at', { ascending: false });

    if (error) throw error;

    return (data || []).map(row => ({
        ...mapApplicationRowToApplication(row),
        petName: (row.pets as any)?.name,
        petImage: (row.pets as any)?.image,
    }));
}

/**
 * 获取某宠物的所有申请 (宠物主人用)
 */
export async function getApplicationsForPet(petId: string): Promise<AdoptionApplication[]> {
    const { data, error } = await supabase
        .from('adoption_applications')
        .select(`
      *,
      profiles (
        username,
        avatar
      )
    `)
        .eq('pet_id', petId)
        .order('created_at', { ascending: false });

    if (error) throw error;

    return (data || []).map(row => mapApplicationRowToApplication(row));
}

/**
 * 更新申请状态
 */
export async function updateApplicationStatus(
    applicationId: string,
    status: 'approved' | 'rejected'
): Promise<void> {
    const { error } = await supabase
        .from('adoption_applications')
        .update({ status })
        .eq('id', applicationId);

    if (error) throw error;

    // 如果通过，更新宠物状态
    if (status === 'approved') {
        const { data: application } = await supabase
            .from('adoption_applications')
            .select('pet_id')
            .eq('id', applicationId)
            .single();

        if (application) {
            await supabase
                .from('pets')
                .update({ status: 'adopted' })
                .eq('id', application.pet_id);
        }
    }
}

/**
 * 检查是否已申请过某宠物
 */
export async function hasApplied(petId: string): Promise<boolean> {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return false;

    const { data } = await supabase
        .from('adoption_applications')
        .select('id')
        .eq('pet_id', petId)
        .eq('applicant_id', user.id)
        .single();

    return !!data;
}

function mapApplicationRowToApplication(row: ApplicationRow): AdoptionApplication {
    return {
        id: row.id,
        petId: row.pet_id,
        applicantId: row.applicant_id,
        name: row.name,
        phone: row.phone,
        city: row.city,
        residenceType: row.residence_type,
        hasGarden: row.has_garden,
        experience: row.experience,
        motivation: row.motivation,
        status: row.status,
        created_at: row.created_at,
    };
}
