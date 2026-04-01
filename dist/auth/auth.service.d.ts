import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { UsersService } from '../users/users.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { TokensDto } from './dto/tokens.dto';
export declare class AuthService {
    private readonly usersService;
    private readonly jwtService;
    private readonly configService;
    constructor(usersService: UsersService, jwtService: JwtService, configService: ConfigService);
    register(dto: RegisterDto): Promise<TokensDto>;
    login(dto: LoginDto): Promise<TokensDto>;
    refreshTokens(userId: string, refreshToken: string): Promise<TokensDto>;
    logout(userId: string): Promise<void>;
    private generateTokens;
}
