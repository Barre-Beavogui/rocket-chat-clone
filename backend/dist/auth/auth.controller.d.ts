import { AuthService } from './auth.service';
import { UsersService } from '../users/users.service';
export declare class AuthController {
    private authService;
    private usersService;
    constructor(authService: AuthService, usersService: UsersService);
    signup(userData: any): Promise<{
        access_token: string;
        refresh_token: string;
        user: any;
    }>;
    login(loginData: any): Promise<{
        access_token: string;
        refresh_token: string;
        user: any;
    }>;
    refresh(refreshToken: string): Promise<{
        access_token: string;
    }>;
}
