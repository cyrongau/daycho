import { Injectable, ForbiddenException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TasksService {
    constructor(private prisma: PrismaService) { }

    async assignTask(userId: string, dto: { childId: string; title: string; points: number; category: string; icon?: string }) {
        // 1. Verify Parent-Child Relationship
        const link = await this.prisma.familyLink.findUnique({
            where: {
                parent_id_child_id: {
                    parent_id: userId,
                    child_id: dto.childId
                }
            }
        });

        if (!link) {
            throw new ForbiddenException('You are not linked to this child account.');
        }

        // 2. Create Task
        return this.prisma.task.create({
            data: {
                assigned_to: dto.childId,
                title: dto.title,
                category: dto.category,
                status: 'PENDING',
                points: dto.points,
                icon: dto.icon || 'star'
            }
        });
    }

    async getTasksForUser(userId: string) {
        return this.prisma.task.findMany({
            where: { assigned_to: userId },
            orderBy: { created_at: 'desc' }
        });
    }

    async getTasksForChild(parentId: string, childId: string) {
        // Verify relationship
        const link = await this.prisma.familyLink.findUnique({
            where: {
                parent_id_child_id: {
                    parent_id: parentId,
                    child_id: childId
                }
            }
        });

        if (!link) {
            throw new ForbiddenException('You are not linked to this child account.');
        }

        return this.getTasksForUser(childId);
    }

    async updateTaskStatus(userId: string, taskId: string, status: any) {
        // Ensure task belongs to user
        const task = await this.prisma.task.findUnique({ where: { id: taskId } });
        if (!task) throw new NotFoundException('Task not found');

        if (task.assigned_to !== userId) {
            throw new ForbiddenException('You can only update your own tasks');
        }

        return this.prisma.task.update({
            where: { id: taskId },
            data: { status }
        });
    }
}
