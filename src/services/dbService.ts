import { supabase } from './supabaseClient';
import { apiService } from './apiService';
import { UserProfile, Task } from '../types';

export const dbService = {
    // --- Profiles ---
    async getProfile(userId: string): Promise<UserProfile | null> {
        // Use API to centralize logic
        try {
            return await apiService.get<UserProfile>(`/profiles/me`);
        } catch (err) {
            console.error('Error fetching profile:', err);
            return null;
        }
    },

    async updateProfile(userId: string, updates: Partial<UserProfile>) {
        await apiService.patch('/profiles/me', updates);
    },

    async searchUsers(query: string): Promise<UserProfile[]> {
        return apiService.get<UserProfile[]>(`/social/search?q=${encodeURIComponent(query)}`);
    },

    // --- Tasks ---
    async getTasks(userId: string): Promise<Task[]> {
        // Use API
        try {
            return await apiService.get<Task[]>('/tasks/my-tasks');
        } catch (err) {
            console.error(err);
            return [];
        }
    },

    async getChildren(parentId: string) {
        const { data, error } = await supabase
            .from('family_links')
            .select('child:profiles!child_id(*)')
            .eq('parent_id', parentId);

        if (error) return [];
        return data.map((d: any) => d.child);
    },

    async updateTaskStatus(taskId: string, status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED') {
        const { error } = await supabase
            .from('tasks')
            .update({ status })
            .eq('id', taskId);

        if (error) throw error;
    },

    async createTask(task: Partial<Task> & { assigned_to: string }) {
        // Legacy method, replaced by assignTask generally, but keeping for direct calls if any
        const { error } = await supabase.from('tasks').insert([task]);
        if (error) throw error;
    },

    async assignTask(parentId: string, childId: string, task: Partial<Task>) {
        // Use secure API endpoint
        await apiService.post('/tasks/assign', {
            childId,
            title: task.title!,
            points: task.points || 10,
            category: task.category!,
            icon: task.icon
        });
    },

    // --- Activity Logs ---
    async logActivity(userId: string, event: string, icon: string, points: number) {
        const { error } = await supabase
            .from('activity_logs')
            .insert([{ user_id: userId, event, icon, points }]);

        if (error) console.error('Error logging activity:', error);
    },

    async getRecentActivity(userId: string) {
        const { data, error } = await supabase
            .from('activity_logs')
            .select('*')
            .eq('user_id', userId)
            .order('created_at', { ascending: false })
            .limit(10);

        if (error) return [];
        return data;
    },

    // --- User Content (Art/Stories) ---
    async saveUserContent(userId: string, type: 'ART' | 'STORY', title: string, content?: string, mediaUrl?: string) {
        const { error } = await supabase
            .from('user_content')
            .insert([{ user_id: userId, type, title, content, media_url: mediaUrl }]);

        if (error) throw error;
    },

    // --- Subject Specifics: Vocabulary ---
    async saveVocabulary(userId: string, word: string, definition: string, example: string) {
        const { error } = await supabase
            .from('vocabulary_bank')
            .insert([{ user_id: userId, word, definition, example }]);

        if (error) throw error;
    },

    async getVocabulary(userId: string) {
        const { data, error } = await supabase
            .from('vocabulary_bank')
            .select('*')
            .eq('user_id', userId)
            .order('created_at', { ascending: false });

        if (error) return [];
        return data;
    },

    // --- Subject Specifics: Bible ---
    async saveVerse(userId: string, reference: string, text: string) {
        const { error } = await supabase
            .from('saved_verses')
            .insert([{ user_id: userId, reference, text }]);

        if (error) throw error;
    },

    async getSavedVerses(userId: string) {
        const { data, error } = await supabase
            .from('saved_verses')
            .select('*')
            .eq('user_id', userId)
            .order('created_at', { ascending: false });

        if (error) return [];
        return data;
    },

    // --- Phase 4: Live Tutor Marketplace ---
    async getTutors() {
        const { data, error } = await supabase
            .from('profiles')
            .select('*')
            .eq('role', 'TUTOR')
            .order('rating', { ascending: false });

        if (error) return [];
        return data as UserProfile[];
    },

    async bookLesson(tutorId: string, studentId: string, subject: string, startTime: Date) {
        const endTime = new Date(startTime.getTime() + 60 * 60 * 1000); // 1 hour default
        const { error } = await supabase
            .from('lessons')
            .insert([{
                tutor_id: tutorId,
                student_id: studentId,
                subject,
                start_time: startTime.toISOString(),
                end_time: endTime.toISOString(),
                status: 'SCHEDULED'
            }]);

        if (error) throw error;
    },

    async getLessons(userId: string, role: 'STUDENT' | 'TUTOR' | 'PARENT') {
        let query = supabase.from('lessons').select('*, tutor:profiles!tutor_id(name, avatar), student:profiles!student_id(name)');

        if (role === 'TUTOR') query = query.eq('tutor_id', userId);
        else if (role === 'STUDENT') query = query.eq('student_id', userId);

        const { data, error } = await query.order('start_time', { ascending: true });
        if (error) return [];
        return data;
    },

    async joinLessonAsMonitor(parentId: string, lessonId: string) {
        await supabase.from('monitoring_logs').insert([{ parent_id: parentId, lesson_id: lessonId }]);
    },

    // Logic to check tier promotion based on DOB
    async checkTierPromotion(userId: string, dob: string) {
        const age = new Date().getFullYear() - new Date(dob).getFullYear();
        let newTier: 'TIER1' | 'TIER2' | 'TIER3' | null = null;

        if (age >= 13) newTier = 'TIER3';
        else if (age >= 9) newTier = 'TIER2';
        else if (age >= 5) newTier = 'TIER1';

        if (newTier) {
            await this.updateProfile(userId, { tier: newTier });
        }
        return newTier;
    },

    // --- Social Modules ---

    async getFriends(userId: string) {
        const { data, error } = await supabase
            .from('friends')
            .select('*, friend:profiles!recipient_id(name, avatar, id)')
            .eq('requester_id', userId)
            .eq('status', 'ACCEPTED');

        if (error) return [];
        return data;
    },

    async sendFriendRequest(requesterId: string, recipientId: string) {
        // Use API
        await apiService.post('/social/friends/request', { recipientId });
    },

    async getUserGroups(userId: string) {
        const { data, error } = await supabase
            .from('group_members')
            .select('*, group:groups(*)')
            .eq('user_id', userId);

        if (error) return [];
        return data.map((d: any) => d.group);
    },

    async createGroup(name: string, type: 'FRIEND_SQUAD' | 'MUSIC_BAND' | 'BIBLE_STUDY') {
        return apiService.post('/social/groups', { name, type });
    },

    // Bible Programs
    async getBiblePrograms() {
        const { data, error } = await supabase.from('bible_programs').select('*');
        if (error) return [];
        return data;
    },

    async enrollProgram(userId: string, programId: string) {
        const { error } = await supabase
            .from('user_programs')
            .insert([{ user_id: userId, program_id: programId }]);
        if (error) throw error;
    },

    // --- Phase 6: Talent Showcase ---
    async getActiveCompetitions() {
        const { data, error } = await supabase
            .from('competitions')
            .select('*')
            .eq('status', 'VOTING')
            .order('created_at', { ascending: false });

        if (error) return [];
        if (!data || data.length === 0) {
            return [
                { id: 'c1', season: 'Season 1', category: 'Gospel Singing', status: 'VOTING', end_date: new Date(Date.now() + 86400000).toISOString() },
                { id: 'c2', season: 'Season 1', category: 'Instrumental', status: 'AUDITION', end_date: new Date(Date.now() + 86400000 * 7).toISOString() }
            ];
        }
        return data;
    },

    async registerForAudition(userId: string, category: string, videoUrl: string) {
        const { error } = await supabase
            .from('registrations')
            .insert([{ user_id: userId, category, video_url: videoUrl, status: 'PENDING' }]);
        if (error) throw error;
    },

    async getContestants(competitionId: string, round: number = 1) {
        const { data, error } = await supabase
            .from('contestants')
            .select('*, profile:profiles(name, avatar, id)')
            .eq('competition_id', competitionId)
            .eq('round', round);

        if (data && data.length > 0) return data;

        return Array.from({ length: 15 }).map((_, i) => ({
            id: `contestant-${i}`,
            user_id: `user-${i}`,
            competition_id: competitionId,
            round: round,
            score: Math.floor(Math.random() * 100),
            video_url: 'https://www.w3schools.com/html/mov_bbb.mp4',
            profile: {
                name: `Kid Star ${i + 1}`,
                avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${i}`,
                id: `user-${i}`
            },
            votes: Math.floor(Math.random() * 500)
        }));
    },

    async voteForContestant(voterId: string, contestantId: string, round: number) {
        const { error } = await supabase
            .from('votes')
            .insert([{ voter_id: voterId, contestant_id: contestantId, round }]);

        if (error) console.error('Vote error:', error);
    }
};
