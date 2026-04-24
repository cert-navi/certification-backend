import { ConflictException, Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { User } from "@prisma/client";
import * as bcrypt from "bcryptjs";
import { randomUUID } from "crypto";
import { PrismaService } from "../prisma/prisma.service";
import { AuthSessionDto, AuthUserDto } from "./dto/auth-user.dto";
import { LoginDto } from "./dto/login.dto";
import { RegisterDto } from "./dto/register.dto";

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService
  ) {}

  async register(dto: RegisterDto): Promise<AuthSessionDto> {
    const email = this.normalizeEmail(dto.email);
    const existingUser = await this.prisma.user.findUnique({ where: { email } });

    if (existingUser) {
      throw new ConflictException("이미 가입된 이메일입니다.");
    }

    const passwordHash = await bcrypt.hash(dto.password, 10);
    const user = await this.prisma.user.create({
      data: {
        id: `user-${randomUUID()}`,
        email,
        passwordHash,
        name: dto.displayName,
        displayName: dto.displayName
      }
    });

    return this.createSession(user);
  }

  async login(dto: LoginDto): Promise<AuthSessionDto> {
    const email = this.normalizeEmail(dto.email);
    const user = await this.prisma.user.findUnique({ where: { email } });

    if (!user?.passwordHash) {
      throw new UnauthorizedException("이메일 또는 비밀번호를 확인해주세요.");
    }

    const isPasswordValid = await bcrypt.compare(dto.password, user.passwordHash);

    if (!isPasswordValid) {
      throw new UnauthorizedException("이메일 또는 비밀번호를 확인해주세요.");
    }

    return this.createSession(user);
  }

  async findMe(userId: string): Promise<AuthUserDto> {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });

    if (!user) {
      throw new UnauthorizedException("Authentication required");
    }

    return this.toUserDto(user);
  }

  logout() {
    return { success: true };
  }

  private async createSession(user: User): Promise<AuthSessionDto> {
    return {
      user: this.toUserDto(user),
      accessToken: await this.signAccessToken(user)
    };
  }

  private async signAccessToken(user: User) {
    const secret = process.env.JWT_SECRET;

    if (!secret) {
      throw new UnauthorizedException("JWT secret is not configured");
    }

    return this.jwtService.signAsync(
      {
        sub: user.id,
        email: user.email ?? undefined,
        displayName: user.displayName ?? user.name ?? undefined
      },
      {
        secret,
        expiresIn: (process.env.JWT_EXPIRES_IN ?? "1d") as never
      }
    );
  }

  private normalizeEmail(email: string) {
    return email.trim().toLowerCase();
  }

  private toUserDto(user: User): AuthUserDto {
    return {
      id: user.id,
      email: user.email ?? undefined,
      displayName: user.displayName ?? user.name ?? undefined,
      createdAt: user.createdAt.toISOString()
    };
  }
}
