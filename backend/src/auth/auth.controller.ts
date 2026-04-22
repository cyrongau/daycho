
import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Post('dev-login')
    async devLogin(@Body('role') role: string) {
        return this.authService.loginDev(role);
    }
}
