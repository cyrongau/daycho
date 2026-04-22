
import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { SupabaseStrategy } from './supabase.strategy';
import { ConfigModule } from '@nestjs/config';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { JwtModule } from '@nestjs/jwt';

@Module({
    imports: [PassportModule, ConfigModule, JwtModule.register({})],
    controllers: [AuthController],
    providers: [SupabaseStrategy, AuthService],
    exports: [SupabaseStrategy, PassportModule],
})
export class AuthModule { }
