
import { supabase } from './supabaseClient';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

class ApiService {
    private async getHeaders() {
        const { data } = await supabase.auth.getSession();
        const session = data.session;

        console.log('[ApiService] Checking session...', {
            hasSession: !!session,
            hasToken: !!session?.access_token
        });

        const headers: HeadersInit = {
            'Content-Type': 'application/json',
        };

        if (session?.access_token) {
            headers['Authorization'] = `Bearer ${session.access_token}`;
            console.log('[ApiService] Attached Authorization header');
        } else {
            const demoToken = localStorage.getItem('daycho_demo_token');
            if (demoToken) {
                headers['Authorization'] = `Bearer ${demoToken}`;
                console.log('[ApiService] Attached DEMO Authorization header:', demoToken);
            } else {
                console.warn('[ApiService] NO TOKEN FOUND (Real or Demo) - Authorization header skipped');
            }
        }

        return headers;
    }

    async get<T>(endpoint: string): Promise<T> {
        const headers = await this.getHeaders();
        const res = await fetch(`${API_URL}${endpoint}`, {
            method: 'GET',
            headers,
        });

        if (!res.ok) await this.handleError(res);
        return res.json();
    }

    async post<T>(endpoint: string, body: any): Promise<T> {
        const headers = await this.getHeaders();
        const res = await fetch(`${API_URL}${endpoint}`, {
            method: 'POST',
            headers,
            body: JSON.stringify(body),
        });

        if (!res.ok) await this.handleError(res);
        return res.json();
    }

    // For Dev Authentication
    async devLogin(role: string): Promise<{ access_token: string }> {
        const res = await fetch(`${API_URL}/auth/dev-login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ role })
        });
        if (!res.ok) throw new Error('Dev Login Failed');
        return res.json();
    }

    async patch<T>(endpoint: string, body: any): Promise<T> {
        const headers = await this.getHeaders();
        const res = await fetch(`${API_URL}${endpoint}`, {
            method: 'PATCH',
            headers,
            body: JSON.stringify(body),
        });

        if (!res.ok) await this.handleError(res);
        return res.json();
    }

    async getMyStudents(): Promise<any[]> {
        return this.get<any[]>('/profiles/students');
    }

    async getRecentActivity(userId?: string): Promise<any[]> {
        const endpoint = userId ? `/profiles/${userId}/activity` : '/profiles/me/activity';
        return this.get<any[]>(endpoint);
    }

    async getProfile(userId?: string): Promise<any> {
        const endpoint = userId ? `/profiles/${userId}` : '/profiles/me';
        return this.get<any>(endpoint);
    }

    async getFamily(): Promise<any[]> {
        return this.get<any[]>('/profiles/family');
    }

    async getTasks(childId: string): Promise<any[]> {
        return this.get<any[]>(`/tasks/user/${childId}`);
    }

    async assignTask(childId: string, task: any): Promise<any> {
        return this.post<any>('/tasks/assign', {
            childId,
            ...task
        });
    }

    async getMyTasks(): Promise<any[]> {
        return this.get<any[]>('/tasks/my-tasks');
    }

    async updateTaskStatus(taskId: string, status: string): Promise<any> {
        return this.post<any>(`/tasks/${taskId}/status`, { status });
    }

    async getFriends(): Promise<any[]> {
        return this.get<any[]>('/social/friends');
    }

    async getGroups(): Promise<any[]> {
        return this.get<any[]>('/social/groups');
    }

    async searchUsers(query: string): Promise<any[]> {
        return this.get<any[]>(`/social/search?q=${query}`);
    }

    async sendFriendRequest(recipientId: string): Promise<any> {
        return this.post<any>('/social/friends/request', { recipientId });
    }

    async createGroup(name: string, type: string): Promise<any> {
        return this.post<any>('/social/groups', { name, type });
    }

    private async handleError(res: Response) {
        const errorText = await res.text();
        let errorMessage = `API Error ${res.status}: ${res.statusText}`;

        try {
            const errorJson = JSON.parse(errorText);
            if (errorJson.message) errorMessage = errorJson.message;
        } catch (e) { }

        throw new Error(errorMessage);
    }
}

export const apiService = new ApiService();
