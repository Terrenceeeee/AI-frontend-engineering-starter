// 是 **NestJS 的用户业务服务层（UsersService）**，专门封装和 `user` 用户表相关的数据库操作，给控制器调用，负责用户的**新增、查询、更新**，同时自带邮箱注册重复校验。
// 从 @nestjs/common 导入依赖：ConflictException 冲突异常、Injectable 装饰器
import { ConflictException, Injectable } from '@nestjs/common';
// 从 prisma 客户端导入类型：Prisma（Prisma 内置类型集合）、User（user表对应的TS类型）
import { Prisma, User } from '@prisma/client';
// 导入我们自己封装好的 Prisma 数据库服务（之前那段继承PrismaClient的类）
import { PrismaService } from '../database/prisma.service';

// Injectable：标记这个类是 Nest 的可注入 Provider，控制器/其他服务可以依赖注入它
@Injectable()
export class UsersService {
  // 构造函数，注入 prisma 数据库实例，private readonly：本类只读私有属性
  constructor(private readonly prisma: PrismaService) {}

  /**
   * 创建用户
   * @param input 传入对象：邮箱、加密后的密码、展示昵称
   * @returns 返回数据库新建出来的 User 对象
   */
  async createUser(input: {
    email: string;
    passwordHash: string;
    displayName: string;
  }): Promise<User> {
    // 先根据邮箱去查，看这个邮箱有没有已经注册的用户
    const existingUser = await this.findByEmail(input.email);

    // 如果查到存在用户
    if (existingUser) {
      // 抛出 409 Conflict 异常，Nest会自动返回前端：邮箱已被注册
      throw new ConflictException('Email is already registered');
    }

    // 调用 prisma 新增一条 user 记录
    return this.prisma.user.create({
      // data：要插入数据库的字段数据
      data: {
        email: input.email,
        passwordHash: input.passwordHash, // 注意！这里存的是哈希，绝对不是明文密码
        displayName: input.displayName,
      },
    });
  }

  /**
   * 根据邮箱查询单个用户
   * @param email 用户邮箱
   * @returns User 对象，没找到返回 null
   */
  async findByEmail(email: string): Promise<User | null> {
    // findUnique：Prisma 方法，按唯一键精确查询（email 在schema里一般是 @unique）
    return this.prisma.user.findUnique({
      where: { email }, // 查询条件：email = 传入的email
    });
  }

  /**
   * 根据用户ID查询用户
   * @param id 用户主键id
   * @returns User / null
   */
  async findById(id: string): Promise<User | null> {
    return this.prisma.user.findUnique({
      where: { id },
    });
  }

  /**
   * 更新用户信息
   * @param id 要修改的用户id
   * @param data Prisma自动生成的User更新输入类型，不用自己写interface
   * @returns 更新后的完整用户记录
   */
  async updateUser(id: string, data: Prisma.UserUpdateInput): Promise<User> {
    // prisma update：按id更新，data里面传要改的字段
    return this.prisma.user.update({
      where: { id },
      data,
    });
  }
}
