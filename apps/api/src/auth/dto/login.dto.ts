// 导入zod校验库，用于做请求参数的类型+格式校验
import { z } from 'zod';

// 定义登录接口的Zod校验规则对象 loginSchema
export const loginSchema = z
  // 构造一个对象校验器，代表前端传过来是一个json对象
  .object({
    // 校验email字段
    email: z
      // 限定类型为字符串
      .string()
      // 自动去除字符串首尾空格，比如 "  test@xxx.com  " → "test@xxx.com"
      .trim()
      // 校验必须是合法邮箱格式，失败提示：Email must be valid
      .email('Email must be valid')
      // 限制邮箱最长255字符，超长给出提示
      .max(255, 'Email must not exceed 255 characters')
      // 转换函数：在校验通过后，把邮箱统一转为小写（避免Abc@A.com 和 abc@a.com被识别成两个账号）
      .transform((email) => email.toLowerCase()),

    // 校验password字段
    password: z
      // 限定类型为字符串
      .string()
      // 最短长度1，相当于不允许传空字符串""，提示密码必填
      .min(1, 'Password is required')
      // 最长限制128字符，和注册接口密码上限保持一致
      .max(128, 'Password must not exceed 128 characters'),
  })
  // .strict() 严格模式：前端如果传递了schema以外的多余字段，直接校验失败抛出异常
  .strict();

// 从zod schema自动推导出TS类型LoginDto，后续Controller、Service直接用这个类型拿参数
export type LoginDto = z.infer<typeof loginSchema>;
