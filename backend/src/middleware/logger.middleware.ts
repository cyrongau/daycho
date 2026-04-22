
import { Injectable, NestMiddleware, Logger } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
    private logger = new Logger('HTTP');

    use(req: Request, res: Response, next: NextFunction) {
        const { method, originalUrl } = req;
        const authHeader = req.headers['authorization'];

        this.logger.log(`Incoming Request: ${method} ${originalUrl}`);

        if (authHeader) {
            this.logger.log(`Authorization Header Present. Length: ${authHeader.length}`);
            this.logger.log(`Token Snippet: ${authHeader.substring(0, 20)}...`);
        } else {
            this.logger.warn('Authorization Header MISSING');
        }

        next();
    }
}
