// 导入Nest注入装饰器、未授权异常类（登录失败抛出401）
import { Injectable, UnauthorizedException } from '@nestjs/common';
// 导入JwtService，用来签发JWT令牌
import { JwtService } from '@nestjs/jwt';
// 从Prisma客户端导入角色枚举
import { UserRole } from '@prisma/client';
// 导入argon2密码哈希库
import * as argon2 from 'argon2';
// 导入用户数据库服务
import { UsersService } from '../users/users.service';
// 导入登录DTO类型（Zod推导）
import { LoginDto } from './dto/login.dto';
// 导入注册DTO类型（Zod推导）
import { RegisterDto } from './dto/register.dto';

// 定义返回给前端、脱敏后的用户信息结构（注册/登录都会返回这个）
export interface AuthUserResponse {
  id: string;
  email: string;
  displayName: string;
  role: UserRole;
  createdAt: Date;
}

// 定义登录接口完整返回体结构：token + token类型 + 用户信息
export interface LoginResponse {
  accessToken: string;
  tokenType: 'Bearer';
  user: AuthUserResponse;
}

// 标记为可注入的Nest服务
@Injectable()
export class AuthService {
  // 构造器注入两个依赖：用户服务 + JWT服务
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  // 注册逻辑：生成密码哈希、调用usersService新建用户，调用工具方法脱敏返回用户
  async register(input: RegisterDto): Promise<AuthUserResponse> {
    const passwordHash = await argon2.hash(input.password, {
      type: argon2.argon2id,
    });

    const user = await this.usersService.createUser({
      email: input.email,
      passwordHash,
      displayName: input.displayName,
    });

    // 抽离私有方法统一做脱敏转换
    return this.toAuthUser(user);
  }

  // ✅【独有】登录业务逻辑（下方精简版没有这一块）
  async login(input: LoginDto): Promise<LoginResponse> {
    // 根据邮箱查询用户
    const user = await this.usersService.findByEmail(input.email);

    // 用户不存在，抛出401，统一提示邮箱或密码无效（防止账号探测）
    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }

    // argon2比对明文密码和数据库里的哈希
    const passwordMatches = await argon2.verify(user.passwordHash, input.password);

    // 密码不匹配，同样401
    if (!passwordMatches) {
      throw new UnauthorizedException('Invalid email or password');
    }

    // 校验全部通过，签发JWT，载荷存放用户id、邮箱、角色(JWT Payload)
    const accessToken = await this.jwtService.signAsync({
      sub: user.id,
      email: user.email,
      role: user.role,
    });

    // 返回标准登录响应：令牌类型、token、脱敏用户信息
    return {
      accessToken,
      tokenType: 'Bearer',
      user: this.toAuthUser(user),
    };
  }

  // ✅【独有】私有工具函数：统一把数据库user对象转为脱敏返回结构
  // 注册、登录两处复用，避免重复写字段映射代码
  private toAuthUser(user: {
    id: string;
    email: string;
    displayName: string;
    role: UserRole;
    createdAt: Date;
  }): AuthUserResponse {
    return {
      id: user.id,
      email: user.email,
      displayName: user.displayName,
      role: user.role,
      createdAt: user.createdAt,
    };
  }
}
