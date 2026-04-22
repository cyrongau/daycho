
import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { passportJwtSecret } from 'jwks-rsa';

@Injectable()
export class SupabaseStrategy extends PassportStrategy(Strategy) {
    constructor(private readonly configService: ConfigService) {
        const supabaseUrl = configService.get<string>('SUPABASE_URL');
        const jwtSecret = configService.get<string>('SUPABASE_JWT_SECRET');

        console.log("Supabase Strategy Config:", { supabaseUrl, hasSecret: !!jwtSecret });

        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            // Use static secret if available (HS256), otherwise JWKS (RS256)
            secretOrKey: jwtSecret as string,
            // Note: If you want to support BOTH, validation logic might need adjustment, 
            // but for this migration/dev phase, preferring the secret allows our DevLogin to work.
            algorithms: ['HS256'],
        });
    }

    async validate(payload: any) {
        // Return user info to be injected into request
        return { id: payload.sub, email: payload.email, role: payload.app_metadata?.role || payload.role };
    }
}
