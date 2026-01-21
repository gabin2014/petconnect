import { supabase } from '../lib/supabase';
import type { Database } from '../lib/database.types';
import type { Conversation, Message } from '../types';

type ConversationRow = Database['public']['Tables']['conversations']['Row'];
type MessageRow = Database['public']['Tables']['messages']['Row'];

interface ConversationWithProfile extends ConversationRow {
    other_user: {
        id: string;
        username: string;
        avatar: string | null;
    } | null;
}

/**
 * 获取会话列表
 */
export async function getConversations(): Promise<Conversation[]> {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return [];

    const { data, error } = await supabase
        .from('conversations')
        .select(`
      *,
      user1:profiles!conversations_user1_id_fkey(id, username, avatar),
      user2:profiles!conversations_user2_id_fkey(id, username, avatar)
    `)
        .or(`user1_id.eq.${user.id},user2_id.eq.${user.id}`)
        .order('last_message_at', { ascending: false, nullsFirst: false });

    if (error) throw error;

    return (data || []).map(row => {
        const otherUser = row.user1_id === user.id ? row.user2 : row.user1;
        return mapConversationRowToConversation(row, otherUser as any, user.id);
    });
}

/**
 * 获取或创建与用户的会话
 */
export async function getOrCreateConversation(otherUserId: string, petId?: string): Promise<string> {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('请先登录');

    // 查找现有会话
    const { data: existing } = await supabase
        .from('conversations')
        .select('id')
        .or(`and(user1_id.eq.${user.id},user2_id.eq.${otherUserId}),and(user1_id.eq.${otherUserId},user2_id.eq.${user.id})`)
        .single();

    if (existing) return existing.id;

    // 创建新会话
    const { data, error } = await supabase
        .from('conversations')
        .insert({
            user1_id: user.id,
            user2_id: otherUserId,
            pet_id: petId,
        })
        .select('id')
        .single();

    if (error) throw error;
    return data.id;
}

/**
 * 获取消息列表
 */
export async function getMessages(conversationId: string): Promise<Message[]> {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return [];

    const { data, error } = await supabase
        .from('messages')
        .select('*')
        .eq('conversation_id', conversationId)
        .order('created_at', { ascending: true });

    if (error) throw error;

    return (data || []).map(row => mapMessageRowToMessage(row, user.id));
}

/**
 * 发送消息
 */
export async function sendMessage(conversationId: string, text: string): Promise<Message> {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('请先登录');

    const { data, error } = await supabase
        .from('messages')
        .insert({
            conversation_id: conversationId,
            sender_id: user.id,
            text,
        })
        .select()
        .single();

    if (error) throw error;

    // 更新会话的最后消息
    await supabase
        .from('conversations')
        .update({
            last_message: text,
            last_message_at: new Date().toISOString(),
        })
        .eq('id', conversationId);

    return mapMessageRowToMessage(data, user.id);
}

/**
 * 实时订阅消息
 */
export function subscribeToMessages(
    conversationId: string,
    callback: (message: Message) => void
) {
    const channel = supabase
        .channel(`messages:${conversationId}`)
        .on(
            'postgres_changes',
            {
                event: 'INSERT',
                schema: 'public',
                table: 'messages',
                filter: `conversation_id=eq.${conversationId}`,
            },
            async (payload) => {
                const { data: { user } } = await supabase.auth.getUser();
                if (user) {
                    callback(mapMessageRowToMessage(payload.new as MessageRow, user.id));
                }
            }
        )
        .subscribe();

    return () => {
        supabase.removeChannel(channel);
    };
}

/**
 * 获取未读消息数量
 */
export async function getUnreadCount(conversationId: string): Promise<number> {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return 0;

    // 简化实现：统计非自己发送的消息数
    // 完整实现需要添加 read_at 字段
    const { count } = await supabase
        .from('messages')
        .select('*', { count: 'exact', head: true })
        .eq('conversation_id', conversationId)
        .neq('sender_id', user.id);

    return count || 0;
}

function mapConversationRowToConversation(
    row: ConversationRow,
    otherUser: { id: string; username: string; avatar: string | null } | null,
    currentUserId: string
): Conversation {
    return {
        id: row.id,
        userId: otherUser?.id || '',
        userName: otherUser?.username || '未知用户',
        userAvatar: otherUser?.avatar || '',
        lastMessage: row.last_message || '',
        time: formatTime(row.last_message_at),
        unreadCount: 0, // 需要额外查询
        isOnline: false, // 需要实时状态功能
    };
}

function mapMessageRowToMessage(row: MessageRow, currentUserId: string): Message {
    return {
        id: row.id,
        senderId: row.sender_id,
        text: row.text,
        timestamp: row.created_at,
        isMe: row.sender_id === currentUserId,
    };
}

function formatTime(isoString: string | null): string {
    if (!isoString) return '';

    const date = new Date(isoString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const dayDiff = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (dayDiff === 0) {
        return date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
    } else if (dayDiff === 1) {
        return '昨天';
    } else if (dayDiff < 7) {
        return `${dayDiff}天前`;
    } else {
        return date.toLocaleDateString('zh-CN');
    }
}
