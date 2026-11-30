import { Module } from '@nestjs/common';
// 读取.env环境变量的配置服务
import { ConfigService } from '@nestjs/config';
// Jwt模块，用来提供JwtService（签发、校验token）
import { JwtModule } from '@nestjs/jwt';
// 导入用户模块
import { UsersModule } from '../users/users.module';
// 导入认证控制器
import { AuthController } from './auth.controller';
// 导入认证服务
import { AuthService } from './auth.service';

@Module({
  imports: [
    // 导入用户模块，这样AuthService可以注入UsersService
    UsersModule,
    // ✅ 异步注册JwtModule（这里就是新增的核心）
    JwtModule.registerAsync({
      // 把ConfigService注入到工厂函数里面
      inject: [ConfigService],
      // 工厂函数：运行时读取环境变量，返回JWT配置
      useFactory: (configService: ConfigService) => {
        // 从.env读取JWT_SECRET
        const secret = configService.get<string>('JWT_SECRET');
        // 强制校验：如果环境变量没配，直接启动时报错，防止隐患
        if (!secret) {
          throw new Error('JWT_SECRET is not configured');
        }
        // 返回JWT配置：密钥 + 默认过期时间
        return {
          secret,
          signOptions: {
            expiresIn: '1h',
          },
        };
      },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}
