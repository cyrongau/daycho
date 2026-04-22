
import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AuthService {
    constructor(
        private readonly jwtService: JwtService,
        private readonly configService: ConfigService,
        private readonly prisma: PrismaService
    ) { }

    async loginDev(role: string) {
        // Use static UUIDs for consistent dev testing
        const devIds: Record<string, string> = {
            'PARENT': '00000000-0000-0000-0000-000000000001',
            'CHILD': '00000000-0000-0000-0000-000000000002',
            'TUTOR': '00000000-0000-0000-0000-000000000003',
        };
        const userId = devIds[role] || '00000000-0000-0000-0000-000000000000';

        try {
            // Upsert the profile so it exists for API calls
            await this.prisma.profile.upsert({
                where: { id: userId },
                create: {
                    id: userId,
                    role: role as any,
                    name: `Dev ${role}`,
                    tier: 'TIER1' as any,
                    subjects: [],
                    avatar: `https://ui-avatars.com/api/?name=${role}&background=random`
                },
                update: {}
            });
        } catch (e) {
            console.error("Dev Login Upsert Failed (Safe to ignore if user exists via other means):", e);
            // We do not rethrow, to allow login to proceed even if upsert fails (e.g. schema mismatch)
        }

        const secret = this.configService.get<string>('SUPABASE_JWT_SECRET');
        const payload = {
            sub: userId,
            email: `dev-${role.toLowerCase()}@daycho.com`,
            role: 'authenticated',
            app_metadata: { role: role },
            user_metadata: { name: `Dev ${role}` },
            aud: 'authenticated'
        };

        return {
            access_token: this.jwtService.sign(payload, { secret })
        };
    }
}
