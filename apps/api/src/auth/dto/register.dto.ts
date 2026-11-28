// 导入zod校验库
import { z } from 'zod';

// 定义注册接口的校验schema
export const registerSchema = z
  .object({
    // 声明这是一个对象校验规则，对应前端传的请求body
    email: z
      .string() // 必须是字符串类型
      .trim() // 自动去除首尾空格
      .email('Email must be valid') // 校验邮箱格式，失败提示文案
      .max(255, 'Email must not exceed 255 characters') // 最大长度255
      .transform((email) => email.toLowerCase()), // 校验通过后，自动转小写存入（避免 ABC@xxx.com 和 abc@xxx.com 被当成两个账号）
    password: z
      .string()
      .min(8, 'Password must contain at least 8 characters') // 最短8位
      .max(128, 'Password must not exceed 128 characters'), // 最长128位
    displayName: z
      .string()
      .trim() // 去掉昵称前后空格
      .min(2, 'Display name must contain at least 2 characters') // 昵称最少2字符
      .max(100, 'Display name must not exceed 100 characters'), // 昵称最多100字符
  })
  .strict(); // strict()：不允许传递schema以外的额外字段，前端多传的字段直接校验失败

// 从schema自动推导出TS类型，就是我们的DTO，不用手动再写interface
export type RegisterDto = z.infer<typeof registerSchema>;
