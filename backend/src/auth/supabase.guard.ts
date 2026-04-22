
import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class SupabaseAuthGuard extends AuthGuard('jwt') {
    canActivate(context: ExecutionContext) {
        return super.canActivate(context);
    }

    handleRequest(err: any, user: any, info: any) {
        if (err || !user) {
            console.error('[SupabaseAuthGuard] Auth Failed:', {
                error: err,
                info: info?.message || info,
                user: user
            });
            throw err || new UnauthorizedException();
        }
        return user;
    }
}
