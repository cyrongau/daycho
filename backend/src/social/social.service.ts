
import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { GroupType } from '@prisma/client';

@Injectable()
export class SocialService {
    constructor(private prisma: PrismaService) { }

    async searchUsers(query: string) {
        if (!query || query.length < 2) return [];
        return this.prisma.profile.findMany({
            where: {
                name: { contains: query, mode: 'insensitive' }
            },
            take: 10,
            select: { id: true, name: true, avatar: true, tier: true, role: true }
        });
    }

    async sendFriendRequest(requesterId: string, recipientId: string) {
        if (requesterId === recipientId) throw new BadRequestException("Cannot add self");

        // Check existing
        const existing = await this.prisma.friend.findUnique({
            where: {
                requester_id_recipient_id: { requester_id: requesterId, recipient_id: recipientId }
            }
        });

        if (existing) throw new BadRequestException("Request already exists");

        return this.prisma.friend.create({
            data: {
                requester_id: requesterId,
                recipient_id: recipientId,
                status: 'PENDING'
            }
        });
    }

    async createGroup(userId: string, name: string, type: GroupType) {
        return this.prisma.group.create({
            data: {
                name,
                type,
                created_by: userId,
                members: {
                    create: { user_id: userId, role: 'LEADER' }
                }
            }
        });
    }

    async getFriends(userId: string) {
        const friendships = await this.prisma.friend.findMany({
            where: {
                OR: [
                    { requester_id: userId, status: 'ACCEPTED' },
                    { recipient_id: userId, status: 'ACCEPTED' }
                ]
            },
            include: {
                requester: { select: { id: true, name: true, avatar: true } },
                recipient: { select: { id: true, name: true, avatar: true } }
            }
        });

        // Map to a flat list of "the other person"
        return friendships.map(f => {
            return f.requester_id === userId ? f.recipient : f.requester;
        });
    }

    async getUserGroups(userId: string) {
        const memberships = await this.prisma.groupMember.findMany({
            where: { user_id: userId },
            include: {
                group: {
                    include: {
                        _count: { select: { members: true } }
                    }
                }
            }
        });

        return memberships.map(m => ({
            ...m.group,
            members: m.group._count.members
        }));
    }
}
