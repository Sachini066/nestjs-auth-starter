import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { TokensDto } from './dto/tokens.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(dto: RegisterDto): Promise<TokensDto>;
    login(dto: LoginDto): Promise<TokensDto>;
    refresh(userId: string, refreshToken: string): Promise<TokensDto>;
    logout(userId: string): Promise<{
        message: string;
    }>;
}
