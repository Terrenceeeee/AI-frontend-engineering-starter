// 导入 Nest 装饰器：Body获取请求体、Controller控制器、Post请求、HttpCode指定响应码
import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
// 导入我们自己写的Zod校验管道
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe';
// 导入注册的zod校验规则和自动推导出来的DTO类型
import { registerSchema, RegisterDto } from './dto/register.dto';
// 导入AuthService业务服务、返回值类型
import { AuthService, AuthUserResponse, LoginResponse } from './auth.service';
import { loginSchema, LoginDto } from './dto/login.dto';

// 控制器路由前缀：所有接口路径都是 /auth/xxx
@Controller('auth')
export class AuthController {
  // 注入 AuthService，控制器只负责接收请求，业务交给service
  constructor(private readonly authService: AuthService) {}

  // POST 请求：完整地址 POST /auth/register
  @Post('register')
  // 指定成功返回状态码 201 Created（新建资源专用），默认POST成功也是201，这里显式写出来更规范
  @HttpCode(HttpStatus.CREATED)
  register(
    // @Body() 取出post的json请求体，交给 ZodValidationPipe，用registerSchema校验
    // 校验通过后，input自动拥有 RegisterDto 的类型
    @Body(new ZodValidationPipe(registerSchema)) input: RegisterDto,
  ): Promise<AuthUserResponse> {
    // 直接调用authService的注册方法，把校验好的数据传进去，返回脱敏用户信息
    return this.authService.register(input);
  }
  @Post('login')
  @HttpCode(HttpStatus.OK)
  login(@Body(new ZodValidationPipe(loginSchema)) input: LoginDto): Promise<LoginResponse> {
    return this.authService.login(input);
  }
}
