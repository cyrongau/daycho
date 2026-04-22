import { Controller, Post, Body, Get, UseGuards, Request, Param } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { SupabaseAuthGuard } from '../auth/supabase.guard';

@Controller('tasks')
@UseGuards(SupabaseAuthGuard)
export class TasksController {
    constructor(private readonly tasksService: TasksService) { }

    @Post('assign')
    async assignTask(
        @Request() req: any,
        @Body() body: { childId: string; title: string; points: number; category: string; icon?: string }
    ) {
        return this.tasksService.assignTask(req.user.id, body);
    }

    @Get('my-tasks')
    async getMyTasks(@Request() req: any) {
        return this.tasksService.getTasksForUser(req.user.id);
    }

    @Get('user/:childId')
    async getTasksForChild(
        @Request() req: any,
        @Param('childId') childId: string
    ) {
        return this.tasksService.getTasksForChild(req.user.id, childId);
    }

    @Post(':taskId/status')
    async updateTaskStatus(
        @Request() req: any,
        @Param('taskId') taskId: string,
        @Body('status') status: string
    ) {
        return this.tasksService.updateTaskStatus(req.user.id, taskId, status);
    }
}
