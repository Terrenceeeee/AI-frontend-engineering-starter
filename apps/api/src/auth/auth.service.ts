// 导入 Nest 的可注入装饰器
import { Injectable } from '@nestjs/common';
// 从 prisma 生成的客户端导入用户角色枚举
import { UserRole } from '@prisma/client';
// 导入 argon2 加密库（用来哈希密码，比 bcrypt 更安全）
import * as argon2 from 'argon2';
// 导入用户服务（之前写的 UsersService，负责数据库增查）
import { UsersService } from '../users/users.service';
// 导入 Zod 生成好的注册入参 DTO 类型
import { RegisterDto } from './dto/register.dto';

// 定义注册成功后返回给前端的数据结构（返回响应类型）
export interface AuthUserResponse {
  id: string;
  email: string;
  displayName: string;
  role: UserRole;
  createdAt: Date;
}

// @Injectable：标记为 Nest 服务，可以注入到 Controller
@Injectable()
export class AuthService {
  // 依赖注入 UsersService，AuthService 复用用户的数据库能力，不直接操作prisma
  constructor(private readonly usersService: UsersService) {}

  /**
   * 用户注册业务
   * @param input 经过Zod校验后的注册请求体 RegisterDto
   * @returns 过滤后的用户信息（不会返回密码哈希！）
   */
  async register(input: RegisterDto): Promise<AuthUserResponse> {
    // 使用 argon2id 算法对明文密码做哈希
    const passwordHash = await argon2.hash(input.password, {
      type: argon2.argon2id,
    });

    // 调用 usersService 创建用户，传入邮箱、加密后的密码、昵称
    // usersService 内部会做邮箱重复校验，重复则抛出409 Conflict
    const user = await this.usersService.createUser({
      email: input.email,
      passwordHash,
      displayName: input.displayName,
    });

    // 组装返回给前端的对象，**刻意不返回 passwordHash**，安全！
    return {
      id: user.id,
      email: user.email,
      displayName: user.displayName,
      role: user.role,
      createdAt: user.createdAt,
    };
  }
}
