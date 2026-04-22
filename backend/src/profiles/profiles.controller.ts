
import { Controller, Get, Patch, Body, Request, UseGuards, Param } from '@nestjs/common';
import { ProfilesService } from './profiles.service';
import { SupabaseAuthGuard } from '../auth/supabase.guard';

@Controller('profiles')
@UseGuards(SupabaseAuthGuard)
export class ProfilesController {
    constructor(private readonly profilesService: ProfilesService) { }

    @Get('me')
    async getMyProfile(@Request() req: any) {
        return this.profilesService.getProfile(req.user.id);
    }

    @Get('family')
    async getMyFamily(@Request() req: any) {
        return this.profilesService.getFamily(req.user.id);
    }

    @Get('students')
    async getMyStudents(@Request() req: any) {
        return this.profilesService.getMyStudents(req.user.id);
    }

    @Get('me/activity')
    async getMyActivity(@Request() req: any) {
        return this.profilesService.getRecentActivity(req.user.id);
    }

    @Get(':id')
    async getUserProfile(@Param('id') id: string) {
        return this.profilesService.getProfile(id);
    }

    @Get(':id/activity')
    async getUserActivity(@Param('id') id: string) {
        return this.profilesService.getRecentActivity(id);
    }

    @Patch('me')
    async updateMyProfile(
        @Request() req: any,
        @Body() body: { name?: string; avatar?: string; bio?: string }
    ) {
        return this.profilesService.updateProfile(req.user.id, body);
    }
}
