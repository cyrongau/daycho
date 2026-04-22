
import { Controller, Get, Post, Body, Query, Request, UseGuards } from '@nestjs/common';
import { SocialService } from './social.service';
import { SupabaseAuthGuard } from '../auth/supabase.guard';
import { GroupType } from '@prisma/client';

@Controller('social')
@UseGuards(SupabaseAuthGuard)
export class SocialController {
    constructor(private readonly socialService: SocialService) { }

    @Get('search')
    async searchUsers(@Query('q') query: string) {
        return this.socialService.searchUsers(query);
    }

    @Post('friends/request')
    async sendFriendRequest(@Request() req: any, @Body('recipientId') recipientId: string) {
        return this.socialService.sendFriendRequest(req.user.id, recipientId);
    }

    @Post('groups')
    async createGroup(
        @Request() req: any,
        @Body() body: { name: string; type: GroupType }
    ) {
        return this.socialService.createGroup(req.user.id, body.name, body.type);
    }

    @Get('friends')
    async getMyFriends(@Request() req: any) {
        return this.socialService.getFriends(req.user.id);
    }

    @Get('groups')
    async getMyGroups(@Request() req: any) {
        return this.socialService.getUserGroups(req.user.id);
    }
}
