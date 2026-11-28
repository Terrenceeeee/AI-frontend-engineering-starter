// 导入 Nest 的模块装饰器 @Module
import { Module } from '@nestjs/common';
// 导入用户模块（UsersModule），AuthService 依赖里面的 UsersService
import { UsersModule } from '../users/users.module';
// 导入认证控制器
import { AuthController } from './auth.controller';
// 导入认证业务服务
import { AuthService } from './auth.service';

// 定义 AuthModule 认证模块
@Module({
  // imports：导入其他模块，拿到对方暴露出来的 Provider
  // 因为 AuthService 要用 UsersService，UsersService 在 UsersModule 里面，所以导入 UsersModule
  imports: [UsersModule],
  // controllers：当前模块拥有的控制器，放路由
  controllers: [AuthController],
  // providers：当前模块的服务提供者（可以被注入的 service）
  providers: [AuthService],
})
export class AuthModule {}
