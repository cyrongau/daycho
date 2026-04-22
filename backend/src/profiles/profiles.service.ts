
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UserRole, Tier } from '@prisma/client';

@Injectable()
export class ProfilesService {
    constructor(private prisma: PrismaService) { }

    async getProfile(userId: string) {
        const profile = await this.prisma.profile.findUnique({
            where: { id: userId }
        });

        if (!profile) throw new NotFoundException('Profile not found');
        return profile;
    }

    async updateProfile(userId: string, data: { name?: string; avatar?: string; bio?: string }) {
        return this.prisma.profile.update({
            where: { id: userId },
            data: {
                name: data.name,
                avatar: data.avatar,
                bio: data.bio
            }
        });
    }

    async getFamily(userId: string) {
        const links = await this.prisma.familyLink.findMany({
            where: { parent_id: userId },
            include: { child: true }
        });
        return links.map(link => link.child);
    }

    async createProfile(userId: string, email: string, role: UserRole) {
        // Basic profile creation (usually triggered on Auth User Created via Supabase Webhook, but good to have)
        return this.prisma.profile.create({
            data: {
                id: userId,
                role: role,
                name: email.split('@')[0], // Default name
                tier: Tier.TIER1
            }
        });
    }

    async getMyStudents(tutorId: string) {
        const lessons = await this.prisma.lesson.findMany({
            where: { tutor_id: tutorId },
            include: { student: { select: { id: true, name: true, avatar: true, tier: true } } },
            distinct: ['student_id']
        });
        return lessons.map(l => l.student);
    }

    async getRecentActivity(userId: string) {
        // Fetch from activity_logs table
        return this.prisma.activityLog.findMany({
            where: { user_id: userId },
            orderBy: { created_at: 'desc' },
            take: 10
        });
    }
}
