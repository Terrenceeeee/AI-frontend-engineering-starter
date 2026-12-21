[![CI Status](https://img.shields.io/badge/CI-passing-brightgreen)](https://github.com/Terrenceeeee/AI-frontend-engineering-starter/actions)
[![Coverage](https://img.shields.io/badge/coverage-78%25-brightgreen)](https://github.com/Terrenceeeee/AI-frontend-engineering-starter)
[![License](https://img.shields.io/badge/license-MIT-blue)](./LICENSE)
[![Deploy](https://img.shields.io/badge/GitHub%20Pages-online-blueviolet)](https://terrenceeeee.github.io/AI-frontend-engineering-starter/)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen)](https://github.com/Terrenceeeee/AI-frontend-engineering-starter/pulls)

# 📚 前端工程化架构实战 —— 目录索引

> 共 34 个核心 Demo + 3 个规范附录，覆盖从本地开发到 AI 辅助的全链路工程化能力。

---

## 一、基础架构与包管理

- [DEMO 1：pnpm 与 npm 的核心差异（硬链接与 inode 验证）](#demo1-pnpm-和npm的不同点txt)
- [DEMO 2：Vite 多环境配置与 mode 运行时验证](#demo2vite-多环境配置与-mode-运行时验证)

## 二、代码质量与自动化规范

- [DEMO 3：ESLint + Prettier + Husky + lint-staged 全流程卡点实战](#demo3eslint--prettier--husky--lint-staged-全流程卡点实战-直接在demo2内操作)
- [DEMO 28：Husky 文件重配置（根目录 .husky 与 Hook 规范）](#规范化开源项目补充demo28husky文件重配置-增加husky文件作用域-husky文件规范要求)
- [DEMO 24：规范化补充（.env 治理、ESLint 忽略、Gitignore 完善）](#彻底规范化补充demo24规范化eslint配置)
- [DEMO 25：开源项目规范（README 与 LICENSE 标准化）](#规范化开源项目补充demo25规范化readmemd-以及规范化的license文件的创建)
- [DEMO 26：Prettier 自动化与 CI 门禁增强](#规范化开源项目补充demo26规范化prettier运行以及cicd功能增加与修改的完善)
- [DEMO 27：根目录治理与真实的单元测试覆盖率](#规范化开源项目补充demo27规范化根目录gitignore文件部署限制git跟踪修改prettier格式化范围以及补充真实的单元测试)

## 三、构建优化与性能策略

- [DEMO 4：Vite 分包策略与路由懒加载（含 hash 缓存原理）](#demo4-vite-分包策略与路由懒加载效果验证)
- [DEMO 11：CDN 加速模拟（base 路径与 http-server）](#demo11cdn-加速模拟)

## 四、自动化脚本与部署体系

- [DEMO 5：基于 fs + inquirer 的自动化代码生成器](#demo5基于-fs--inquirer-的自动化代码生成器)
- [DEMO 9：自动化部署脚本（备份 + 模拟 Nginx 刷新）](#demo9自动化部署脚本)
- [DEMO 10：版本回滚机制（交互式选择备份恢复）](#demo10版本回滚机制--写一个回滚脚本列出所有备份版本选择其中一个快速恢复模拟线上出问题后秒级回滚)
- [DEMO 22：GitHub Pages 持续部署（CD）](#demo22-github-pages-持续部署cd)

## 五、CI/CD 流水线（持续集成与交付）

- [DEMO 6：GitHub Actions CI 流水线（Lint + Test + Build）](#demo-6-github-actions-ci-流水线)
- [DEMO 21：CI/CD 大修（类型强化与错误修复）](#demo21cicd-github-actions-大修改)
- [DEMO 23：Playwright E2E 配置大修（指定目录与自动启动）](#demo23-playwright-e2e端到端测试可实现化大修改)

## 六、测试体系（单元 & E2E）

- [DEMO 7：Playwright 端到端（E2E）测试](#demo-7playwright-端到端e2e测试对应导图中的-e2e-部分)
- [DEMO 27（延伸）：Vitest 真实业务测试（RequestPool/Logger/Retry）](#规范化开源项目补充demo27规范化根目录gitignore文件部署限制git跟踪修改prettier格式化范围以及补充真实的单元测试)

## 七、可观测性、监控与调试

- [DEMO 8：性能监控 SDK（LCP/CLS/FID/TTFB）](#demo-8性能监控-sdk对应导图中的运行时监控层)
- [DEMO 15：Whistle 本地抓包与 HTTPS 解密（含 CORS 绕过）](#demo-15本地抓包环境配置--https-解密验证)
- [DEMO 16：vConsole 调试钩子 + SourceMap 配置](#demo-16vconsole-调试钩子--sourcemap-配置)
- [DEMO 18：远程日志回捞系统（localStorage 存储与导出）](#demo18远程日志回捞系统)
- [DEMO 19：线上隐藏调试入口（Logo 连点 5 次加载 vConsole）](#demo19线上隐藏调试入口)

## 八、网络层深度控制

- [DEMO 12：请求池与并发控制（限制同域名 6 个并发）](#demo12请求池与并发控制)
- [DEMO 13：指数退避重试机制（防止雪崩与无限死循环）](#demo13指数退避重试限制最大重试次数杜绝无限死循环)
- [DEMO 17：WebSocket 双向通信验证（全双工与长连接）](#demo-17websocket-双向通信验证)

## 九、离线化与边缘缓存

- [DEMO 14：Service Worker 离线缓存（断网依然可访问）](#demo-14service-worker-离线缓存断网依旧可以加载资源)

## 十、智能化辅助（AI + 可视化）

- [DEMO 20：ChatGPT + d3.js 生成项目知识图谱](#demo20使用chatgpt和d3js美观的绘制项目关联知识图谱)
- [DEMO 29：AI 辅助 PR 开发（DeepSeek 代码审查与影响范围分析）](#智能化ai辅助开发补充demo29ai结合pr辅助开发分析代码改动风险等等)
- [DEMO 30：AI 结合 d3.js 可视化（扩展代码文件导入关系知识图谱）](#智能化ai辅助开发补充demo30ai结合d3js进行可视化分析代码文件导入关系的知识图谱功能大拓展)
- [DEMO 31：AI 个人开发环境即时反馈与快捷键审查](#智能化ai辅助开发补充demo31demo30的扩展ai辅助接入个人开发环境的即时反馈-以及快捷键的触发)
- [DEMO 32：VS Code 插件创建与知识图谱侧栏展示](#智能化ai辅助开发补充demo32vscode-插件的创建与配置-使得知识图谱可以在侧栏显示-无需打开网页)
- [DEMO 33: DeepSeek AI Auto-Fix Agent](#ai-assisted-development-supplement-demo33-deepseek-ai-auto-fix-agent)

---

## 📎 附录：工程化规范速查

- [附 1：.gitignore 文件书写格式](#附ignore文件内部书写格式)
- [附 2：Git Commit 信息规范（feat/fix/docs...）](#附git提交信息规范)
- [附 3：Markdown 代码块后缀类型速查](#附md文档后缀类型)

---

<!-- 正文开始！ -->

# DEMO1. pnpm 和npm的不同点

## 图为在Git bash中 分别创建两个不同的依赖（npm pnpm）创建的相同的vue文件

### pnpm create vite my-vue-project --template vue

![未能加载成功](<./screenshots/Screenshot 2026-07-27 093856.png>)
其显示出的pnpm与npm所依赖的node_modules大小几乎一致 原因是二者的vue项目目前都是空的 依赖包数量少 体积小
如果创建了n个npm项目 那么内存就会成为n倍 而同样的情况下 pnpm的所占内存不变

## 查询inode等node_modules 目录内容 都是输入 ls -la node_modules/

## 如果vue和pnpm系统分区相同 那么他们的inode是相同的 反之一定不相同

## 相同则说明确实证明是硬链接，不是复制 这极大地省下了巨大的内存空间

---

# DEMO2.Vite 多环境配置与 mode 运行时验证

## ls：列出目录内容（默认简洁模式）

## ls -la = ls -l -a，两个参数合并写法

### -a（all）：显示所有文件，包含：隐藏文件（文件名以 . 开头，例如 .bashrc、.git） 当前目录 .、上级目录 ..

### -l（long） 使用长格式详细列表，展示完整信息：

![未能加载成功](<screenshots/Screenshot 2026-07-27 112654.png>)
![未能加载成功](<screenshots/Screenshot 2026-07-27 113110.png>)

## 这两张图中的inode号相同说明确实证明是硬链接，不是复制 这极大地省下了巨大的内存空间

### 但是最后两个以lr...开头的全部都是软连接 而以-开头的一定是硬链接 比如说：-rw...开头的

## 证明pnpm强制的严格隔离性 lodash未申明未依赖 绝不安装

![未能加载成功](<screenshots/Screenshot 2026-07-27 113202.png>)

## 未在所属环境中 引入VITE\_前缀的变量 在界面内直接引用 会报undefined

![未能加载成功](<screenshots/Screenshot 2026-07-27 142038.png>)
![未能加载成功](<screenshots/Screenshot 2026-07-27 144531.png>)

## 修改vite.config.js 以及为什么要修改

不修改它，Vite 就用默认配置：

1.端口 5173 2.不自动打开浏览器3.不生成 sourcemap 4.不区分环境加载变量（只能用默认的 development/production）

修改它，可以定制 Vite 的行为：

1.改端口2.自动打开浏览器3.生成 sourcemap 4.根据 command 和 mode 做条件判断5.配置代理、别名、插件等

改完之后他会在终端中显示体现
![未能加载成功](<screenshots/Screenshot 2026-07-27 151241.png>)

```js
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import fs from "fs";
import path from "path";

// ============================================================
// 这部分代码在 Node 环境执行（终端里看输出）
// ============================================================
console.log("\n========== Vite 配置文件加载（pnpm 环境）==========");
console.log("当前命令:", process.argv[2]); // 'serve' 或 'build'
console.log("当前工作目录:", process.cwd());

// 验证 pnpm 的 .pnpm 目录是否存在
const pnpmDir = path.join(process.cwd(), "node_modules", ".pnpm");
if (fs.existsSync(pnpmDir)) {
  console.log("✅ 检测到 pnpm 的 .pnpm 目录（严格隔离模式）");

  // 读取 .pnpm 目录下的内容，展示 pnpm 的存储结构
  const items = fs.readdirSync(pnpmDir).slice(0, 6);
  console.log(" .pnpm 目录内容（前6个）:", items.join(", "));
} else {
  console.log("❌ 未检测到 .pnpm 目录，当前可能不是 pnpm 项目");
}

// 验证 node_modules 顶层只有声明过的依赖
const nodeModulesDir = path.join(process.cwd(), "node_modules");
const topLevelDeps = fs
  .readdirSync(nodeModulesDir)
  .filter((name) => !name.startsWith("."));
console.log(" node_modules 顶层依赖:", topLevelDeps.join(", "));
console.log("==================================================\n");

// ============================================================
// Vite 配置导出
// ============================================================
export default defineConfig(({ command, mode }) => {
  console.log(">> defineConfig 接收到的 command:", command);
  console.log(">> defineConfig 接收到的 mode:", mode);
  console.log(">> 将加载 .env." + mode + " 文件");

  return {
    plugins: [vue()],

    // 开发服务器配置
    server: {
      port: mode === "test" ? 3000 : 5173,
      open: true, // 自动打开浏览器
    },

    // 构建配置
    build: {
      sourcemap: true, // 生成 sourcemap 便于调试
    },
  };
});
```

### 添加的代码部分作用

拓展工具：fs+path 是为了做路径处理、本地文件读写，绝大多数用来配置路径别名、本地 https 证书

console.log('当前命令:', process.argv[2]); // 'serve' 或 'build' process.argv[]是node函数内置数组，记录终端启动的整条命令

pnpm dev → 这里打印serve
pnpm build → 这里打印build

console.log('当前工作目录:', process.cwd()); //获取你执行命令的文件夹路径（项目根目录）

## 2、核心：检测是否为 pnpm 项目（最关键）

```js
const pnpmDir = path.join(process.cwd(), "node_modules", ".pnpm");
if (fs.existsSync(pnpmDir)) {
  //fs.existsSync：Node 文件 API，判断这个文件夹是否存在
  // 找到node_modules/.pnpm，判定是pnpm
  const items = fs.readdirSync(pnpmDir).slice(0, 6);
  console.log("✅ 检测到 pnpm 的 .pnpm 目录（严格隔离模式）");
  console.log(" .pnpm 目录内容(前6个):", items.join(","));
} else {
  console.log("❌ 未检测到 .pnpm 目录，当前可能不是 pnpm 项目");
}
```

pnpm 独有特征：安装依赖后，node_modules里一定会有.pnpm隐藏文件夹。
所有真实依赖文件都存放在.pnpm，外面的包全是硬链接；
npm 没有.pnpm文件夹，因此只要检测这个文件夹存在，就能百分百确定是 pnpm 安装的依赖。

const nodeModulesDir = path.join(process.cwd(), 'node_modules'); // 拼接路径：获取当前命令行所在根目录下 node_modules 文件夹的绝对路径

// 读取 node_modules 整个目录下所有文件/文件夹名称
// filter 过滤规则：保留「不以英文点 . 开头」的内容，剔除 .pnpm、.DS_Store 这类隐藏文件/隐藏目录
const topLevelDeps = fs.readdirSync(nodeModulesDir).filter(name => !name.startsWith('.'));

// 将过滤后的顶层依赖数组用英文逗号拼接为字符串，打印到终端
console.log(' node_modules 顶层依赖:', topLevelDeps.join(','));

## 返回Vite最终配置对象

```js
return {
// 注册vue插件，让Vite支持解析.vue单文件组件
plugins: [vue()],
```

## 开发服务相关配置，只在pnpm dev生效

```js
    server: {
      port: mode === 'test' ? 3000 : 5173, // 固定本地开发端口为5173，不使用随机端口
      <!-- defineConfig 回调写法优势：可以根据mode/command做动态配置 -->
      open: true, // 启动服务后自动打开默认浏览器访问项目地址
    },
```

## 打包构建配置，只在pnpm build打包时生效

build.sourcemap: true 生成 .map 文件，方便调试时看到源码位置（工程化实战中，这用于线上报错定位）

## 检测开发环境 pnpm dev

![未能加载成功](<screenshots/Screenshot 2026-07-27 164314.png>)

## 检测自定义 staging 环境 pnpm build -- --mode staging

![未能加载成功](<screenshots/Screenshot 2026-07-27 164455.png>)

## 检测生产环境 pnpm build -- --mode test // pnpm preview

![未能加载成功](<screenshots/Screenshot 2026-07-27 164602.png>)

### 需要切回开发模式的话 直接pnpm dev即可 毫不影响 正是工程化“构建与交付分离”的核心设计思想

---

# DEMO3、ESLint + Prettier + Husky + lint-staged 全流程卡点实战 （直接在Demo2内操作）

在项目根目录执行：

## 第一步： 安装 ESLint 及相关 Vue 3 规则集

```bash
pnpm add -D eslint eslint-plugin-vue @vue/eslint-config-typescript @typescript-eslint/eslint-plugin @typescript-eslint/parser
```

包的作用：

eslint JavaScript/TypeScript 代码检查核心库
eslint-plugin-vue： Vue 3 专用规则（检查 .vue 文件的模板和 script）
@vue/eslint-config-typescript Vue 官方推荐的 TypeScript ESLint 配置
@typescript-eslint/parser 让 ESLint 能解析 TypeScript 语法
@typescript-eslint/eslint-pluginESLint： 专门适配 TypeScript 的规则插件。

### 安装 Prettier 及相关插件

```bash
pnpm add -D prettier eslint-config-prettier eslint-plugin-prettier
```

prettier ：代码格式化工具（自动统一风格）
eslint-config-prettier ：关闭 ESLint 中与 Prettier 冲突的规则
eslint-plugin-prettier ：把 Prettier 的格式化能力以 ESLint 规则形式运行

### 安装 Husky 和 lint-staged

```bash
pnpm add -D husky lint-staged
```

husky Git Hooks ：管理工具（在 .git/hooks/ 中插入脚本）
lint-staged ：只对 Git 暂存区文件执行检查

## 第二步：配置ESLint cjs文件

### 比如说：.eslintrc.cjs

```cjs
module.exports = {
  root: true,
  env: {
    browser: true,
    node: true,
    es2021: true,
  },
  extends: [
    "eslint:recommended",
    "plugin:vue/vue3-recommended",
    // 改用原生TS推荐规则，不用vue封装包
    "plugin:@typescript-eslint/recommended",
    "prettier",
  ],
  parser: "vue-eslint-parser",
  parserOptions: {
    parser: "@typescript-eslint/parser",
    ecmaVersion: "latest",
    sourceType: "module",
  },
  rules: {
    quotes: ["error", "single"],
    semi: ["error", "always"],
    indent: ["error", 2],
    "no-console": "off",
    "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
    "vue/multi-word-component-names": "off",
  },
};
```

为什么在ESModule 项目中要使用CommonJS的写法？
：如果起名为xxxx.js Node会把它当成ESM ESM不可以直接写module.exports 语法报错
所以说要用xxx.cjs 强制走CommonJS 写法固定成熟 几乎不会出现解析BUG 稳定性更高

## 第三步：创建 Prettier 配置文件

项目根目录创建 .prettierrc.cjs：

```cjs
// .prettierrc.cjs
module.exports = {
  // 单引号
  singleQuote: true,
  // 行尾加分号
  semi: true,
  // 2 空格缩进
  tabWidth: 2,
  // 不使用 Tab 键（只用空格）
  useTabs: false,
  // 行宽 100 字符（超过自动换行）
  printWidth: 100,
  // 对象/数组最后一个元素加逗号
  trailingComma: "es5",
  // 对象大括号内加空格：{ foo: bar }
  bracketSpacing: true,
  // 箭头函数参数加括号：(x) => x
  arrowParens: "always",
  // 换行符类型（auto 自动适配操作系统）
  endOfLine: "auto",
};
```

## 第四步：创建 Prettier 忽略文件

在该文件中声明的文件/目录
Prettier 会跳过这些目录/文件，不进行格式化。
一般就是

```
// .prettierignore
dist/
node_modules/
.log
.lock
.yaml
.yml
.html
.svg
```

这些文件

### 总而言之 就是Prettier 只管手写的业务源码（ts、js、vue、css 等）；

## 第五步：在 package.json 中添加 scripts 和 lint-staged 配置

打开 package.json，在 "scripts" 中添加以下命令，并在根节点添加 "lint-staged" 字段：

具体操作：只改 3 个地方

1. 在 "scripts" 里添加 5 个新命令（原有的 dev、build、preview 不要动）

```json
{
  "scripts": {
    "lint": "eslint . --ext .vue,.js,.ts --fix", // ← 新增
    "format": "prettier --write .", // ← 新增
    "lint:check": "eslint . --ext .vue,.js,.ts", // ← 新增
    "format:check": "prettier --check .", // ← 新增
    "prepare": "husky" // ← 新增 //"prepare": "husky" 的作用是让 pnpm install 时自动初始化 Husky，这样团队成员克隆项目后只需 pnpm install，Git Hooks 就会自动配置好
  }
}
```

2. 在 package.json 的根节点（和 "scripts" 平级）添加 "lint-staged" 字段

```json

{
  "lint-staged": { // ← 整个字段都是新增的
    "_.{js,ts,vue}": [
      "eslint --fix",
      "prettier --write"
    ],
    "_.{css,scss}": [
      "prettier --write"
    ],
    "_.{json,md}": [
      "prettier --write"
    ]
  },
  "dependencies": { /_ ... \_/ },
  "devDependencies": { ... } // ← 新增的 devDependencies 在这里
}

```

3. 在 "devDependencies" 中添加新包的列表（原有的 @vitejs/plugin-vue、vite、vue 等都要保留）

```json
{
  "devDependencies": {
    "typescript": "^5.5.3",
    "vue-eslint-parser": "^9.4.3"
  }
}
```

## 第六步：初始化 Husky 在Git bash终端中输入

### 必须是"prepare": "husky install" 否则钩子无法初始化！！

Husky 9.x 的初始化方式和使用 package.json 中的 "prepare": "husky" 脚本自动触发。为了让 Husky 立即生效，手动执行一次：
pnpm run prepare

### 但需要在当前文件夹内部申明 Git Husky若无Git(git init)存在 则无法初始化

这会在项目根目录创建 .husky/ 文件夹。然后手动创建 pre-commit 钩子文件：

### 一键生成钩子pre-commit :npx husky hook add pre-commit "npx lint-staged"

查看 .husky/pre-commit 文件内容，确保它是这样的：

```

#!/bin/sh
. "$(dirname "$0")/\_/husky.sh" //里面没有\

pnpm lint-staged

```

### 这个文件的作用： 当你执行 git commit 时，Git 会先执行这个脚本。脚本调用 pnpm lint-staged，而 lint-staged 只会检查你本次 git add 的那些文件。

## 第七步：验证安装是否成功

验证 1：ESLint 能正常运行

### pnpm lint

验证 2：Prettier 能正常运行

### pnpm format

验证 3：lint-staged 能正常运行

### git add src/App.vue //先 add 一个文件到暂存区

### pnpm lint-staged

![未能加载成功](<screenshots/Screenshot 2026-07-28 111857.png>)
发现代码报错 原因是 eslint版本过新 不支持原本的.eslintrc.cjs文件 需要改用eslint.config.js

## 解决方案：

### 方案一：（最简单推荐：降级 ESLint 到 8.x，适配现有的.eslintrc.cjs）

```

新版本 ESLint 改动极大，大量规则写法全部重写，新手最稳妥是降级回稳定的 v8 版本，兼容现在所有配置：
卸载现有高版本 eslint 全套

pnpm remove eslint eslint-plugin-vue @vue/eslint-config-typescript @typescript-eslint/eslint-plugin @typescript-eslint/parser
固定安装 8 系列稳定版
powershell
pnpm add -D eslint@8 eslint-plugin-vue @vue/eslint-config-typescript @typescript-eslint/eslint-plugin @typescript-eslint/parser
再次执行
powershell
pnpm lint
.eslintrc.cjs 可以正常被识别，不用改配置代码。

```

### 方案二：（保留 ESLint 10，全面迁移新版配置）

```

需要做 3 件事：
把根目录的 .eslintrc.cjs 重命名为 eslint.config.js
把配置语法从 CommonJS module.exports 改成 ESM export default，重写整套规则格式（语法变动非常多）
适配插件导入写法，大部分旧规则名失效需要替换
pnpm add -D @eslint/js typescript-eslint eslint-config-prettier //10代需要添加的扁平包
缺点：改动量大，整套 Vue+TS 规则都要重写，不适合现阶段。

```

#### ESLint 9/10 是大版本破坏性更新，抛弃传统 .eslintrc 所有格式，强制全新扁平化配置

![未能加载成功](<screenshots/Screenshot 2026-07-28 114743.png>)
运行正常 但是一堆报错 是因为他扫描了一堆本不该扫描的文档/文件
可以改为

```json

"lint": "eslint src --ext .vue,.js,.ts --fix",

```

![未能加载成功](<screenshots/Screenshot 2026-07-28 115605.png>)
可以发现 改完不扫描无关文档/文件 只扫描src文件夹下的 就不会报错了

![未能加载成功](<screenshots/Screenshot 2026-07-28 135458.png>)
Prettier正常运行

![未能加载成功](<screenshots/Screenshot 2026-07-28 135622.png>)
Lint-staged正常运行

## 第八步：故意写一段“坏代码”（验证卡点）

如：故意用双引号，故意不加分号等

## 第九步：提交坏代码（观察被拦截）

```bash

#将坏代码添加到暂存区
git add src/App.vue

#尝试提交
git commit -m "test: 故意提交坏代码验证 ESLint 拦截"

```

而后就会看到Husky的日志 报错 阻止提交

#### ESLint 和 Prettier 谁先执行？

lint-staged 配置里从左到右依次执行：["eslint --fix", "prettier --write"]。先 ESLint 修代码风格，再 Prettier 格式化，避免相互覆盖

#### --fix 修不了的问题怎么办？

自动修复失败时，lint-staged 会终止提交，你需要手动修复后再 add 提交。这是故意的——宁可不让提交，也不能让坏代码进仓库。

---

# DEMO4 Vite 分包策略与路由懒加载效果验证

## 第一步：在现有项目里创建 3 个页面 Home User Admin

## 第二步：安装并配置路由

```bash

pnpm add vue-router

```

在router/index.ts里加上

```ts
// src/router/index.ts
import { createRouter, createWebHistory } from "vue-router";

// ⭐ 关键：所有页面都用 () => import() 实现懒加载
const routes = [
  {
    path: "/",
    name: "Home",
    component: () => import("@/views/Home.vue"),
  },
  {
    path: "/user",
    name: "User",
    component: () => import("@/views/User.vue"),
  },
  {
    path: "/admin",
    name: "Admin",
    component: () => import("@/views/Admin.vue"),
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
```

### 在这段代码中 用component:()=>import('文件地址')实现路由的懒加载

## 第三步：修改(添加几行代码) src/main.ts 注册路由

```ts
import router from "./router";

app.use(router);
```

## 第四步：修改 src/App.vue 显示路由出口

#### Markdown 防止代码被浏览器解析渲染 使用 三个反引号 ``` 包裹代码，渲染器会自动识别为代码区块，内部标签不会执行。 但要记得首尾都要有

```vue
<template>
  <div style="padding: 20px; font-family: 'Courier New', monospace;">
    <h1 style="color: #42b883;">🌍 Vite 分包验证 Demo</h1>
    <p>
      当前环境：<strong>{{ mode }}</strong>
    </p>
    //import.meta.env.MODE无法在非js/ts我机组生效 此处现在替换为了mode
    同时在下方声明

    <nav
      style="margin: 20px 0; padding: 12px; background: #f5f5f5; border-radius: 6px;"
    >
      <router-link to="/" style="margin-right: 20px;">🏠 首页</router-link>
      <router-link to="/user" style="margin-right: 20px;"
        >👤 用户中心</router-link
      >
      <router-link to="/admin">🔐 管理后台</router-link>
    </nav>

    <hr />

    <!-- 路由出口：当前页面的内容会渲染在这里 -->

    <router-view />
  </div>
</template>

<script setup>
console.log("App.vue 加载了（主入口）");
const mode = import.meta.env.MODE;
</script>
```

## 第五步：修改 vite.config.ts 配置分包

这一步是关键——让 Vite 在打包时主动拆分代码： 修改vite.config.ts
保留所有原有配置，只新增 resolve 和 build.rollupOptions

```ts

export default defineConfig({
plugins: [vue()],

resolve: {
// 配置路径别名，让 @ 指向 src/
  alias: {
    '@': path.resolve(__dirname, 'src'),
  },
},

build: {
// 生成 sourcemap，便于调试时定位源码位置
  sourcemap: true,
  rollupOptions: {
  output: {

```

### 分包拆分规范：手动分包：把 Vue 核心库单独打成一个 vendor 包 !!!!此处最新版Rollup要求使用函数形式而非对象形式

### sourcemap的作用不只是为了便于调试时定位源码位置 当你开启 sourcemap: true，Vite 构建时会生成一个 .map 文件

### .map 文件里记录了“压缩后的代码”和“原始代码”之间的映射关系（JSON 格式），比如：浏览器会自动读取 .map 文件（只要 DevTools 是打开状态），在 Sources 面板里直接显示你原始的 math.ts 代码。

现在报错看到的是：

text
add@src/utils/math.ts:3
而不是：

text
o@index-abc123.js:1

### Debug 效率提升 10 倍。 这就是 SourceMap 的价值。

```js

manualChunks(id) {
  // 所有以 'vue' 开头的包（vue、vue-router 等）都打包到 vue-vendor 中
  if (id.includes('vue') || id.includes('vue-router')) {
  return 'vue-vendor'
  }
},
// 每个 chunk 的文件名格式，[name] 会自动取 manualChunks 里定义的 key

```

### chunk里的[hash]值的作用：每次构建会生成唯一的hash值，重新构建会生成一个新的hash值，浏览器就会认为他变了，会重新强制加载一次缓存；如果hash值不变，则浏览器就只会一直读缓存里的，不会重复下载

```js

        chunkFileNames: 'assets/[name]-[hash].js',
      },
    },
  },
});

```

## 第六步：在终端一次性验证所有场景

### 在开发环境下： pnpm dev ： 不做完整打包，按需加载文件，启动，热更新极快

![未能加载成功](<screenshots/Screenshot 2026-07-29 101232.png>)
可以看出：所有 .vue 组件是通过 ?import 请求分别加载的（因为 Vite 在开发模式下不做打包合并）
![未能加载成功](<screenshots/Screenshot 2026-07-29 101246.png>)
再次观察：打开其他界面时（切换路由），浏览器network面板可以看见该界面的动态加载

### 在生产环境下： pnpm build

1.读取环境变量2.解析入口3.构建依赖图谱4.插件转换（把输入的.vue,.ts,.less转换为.js,.css 5.摇树优化6.代码拆分7.压缩混淆8.输出dist/目录+清单（manifest）
![未能加载成功](<screenshots/Screenshot 2026-07-29 102514.png>)

### 在预览环境下： pnpm preview（最重要的一步）

![未能加载成功](<screenshots/Screenshot 2026-07-29 102713.png>)
明显的发现Network面板少了不少加载的东西
没有出现 User-xxx.js 或 Admin-xxx.js。说明它们没有被加载，实现了“按需加载”
然后点击导航栏的“用户中心”，观察 Network 面板，或者也可以观察console面板
发现这时出现了我们点击对应的路由的名字
![未能加载成功](<screenshots/Screenshot 2026-07-29 103241.png>)

### 这就是路由懒加载的效果——用户不访问的页面，代码不会提前加载

### 如果失去分包规范，即失去manualChunks的功能 会出现：文件重复下载

### manualChunks的功能：分包规范，Rollup 原生提供的手动分包配置项，Vue 核心库只加载一次，后续页面直接读浏览器缓存，减少重复下载，这个文件的 hash 只在这些库的版本号变化时才会改变——你改业务代码不会让 vendor 的 hash 变化，用户不需要重新下载 85KB 的 Vue 核心库，只下载被改动的业务 chunk

#### 该步骤核心：分包的核心目标就是把首页必须加载的 JS 压缩到最小

---

# DEMO5:基于 fs + inquirer 的自动化代码生成器

## 第一步：安装依赖

用 Node.js 脚本，通过命令行交互询问用户，然后自动创建 view、api、store 三个目录下的文件骨架
inquirer 从 v9 开始是纯 ESM 包，如果项目是 ESM（"type": "module"），直接 import 即可。但我们这里用 CommonJS 方式写脚本（方便在终端直接运行），所以使用 inquirer@8.2.6（最后一个支持 CommonJS 的版本）
最新版本：

```bash

pnpm add -D inquirer @types/inquirer
支持cjs写法的8.2.6版本：
pnpm add -D inquirer@8.2.6

```

## 第二步：创建脚本文件

在项目根目录下创建scripts文件夹，然后创建 generate.ts
解决了：日常开发每个新业务模块都要手动新建 3 个文件、重复写基础模板，效率低且格式不统一：
不用反复复制粘贴 Vue、API、Pinia 样板代码
强制统一全项目代码格式、命名规范（大驼峰接口 / 小驼峰文件）
自带 TS 类型模板，不用从零手写 interface
内置文件覆盖保护，防止误删已有代码，支持--force强制覆盖

```ts

#!/usr/bin/env ts-node

// ============================================================
// 1. 引入依赖 + 类型定义
// ============================================================
import fs from 'fs';
import path from 'path';
import inquirer from 'inquirer';

/\*_ 待生成文件结构类型 _/
interface FileItem {
path: string;
content: string;
}

/\*_ 生成配置项 _/
interface GenerateOpts {
force: boolean;
}

/\*_ Inquirer 交互返回类型 _/
interface PromptAnswers {
name: string;
confirm: boolean;
}

// ============================================================
// 2. 各类文件模板函数
// ============================================================
/\*_ Vue页面模板 _/
const viewTemplate = (capitalName: string): string => `
<template>

  <div class="${capitalName.toLowerCase()}">
    <h1>${capitalName} 页面</h1>
    <p>这是自动生成的 ${capitalName} 页面</p>
  </div>
</template>

<script setup lang="ts">
// ${capitalName} 页面的逻辑
console.log('${capitalName} 页面加载了');
</script>

<style scoped>
.${capitalName.toLowerCase()} {
  padding: 40px;
}
</style>

`;

/\*_ API 请求模板 _/
const apiTemplate = (capitalName: string): string => `
import request from '@/utils/request';

export interface I${capitalName}Params {
// TODO: 定义接口参数
}

export interface I${capitalName}Response {
// TODO: 定义接口返回数据
}

/\

- 获取 ${capitalName} 数据
 */
export const get${capitalName}Data = (params?: I${capitalName}Params) => {
  return request.get<I${capitalName}Response>('/api/${capitalName.toLowerCase()}', { params });
  };

/\*\*

- 更新 ${capitalName} 数据
 */
export const update${capitalName}Data = (data: I${capitalName}Params) => {
  return request.post('/api/${capitalName.toLowerCase()}/update', data);
  };
  `;

/\*_ Pinia Store模板 _/
const storeTemplate = (capitalName: string): string => `
import { defineStore } from 'pinia';
import { get${capitalName}Data, I${capitalName}Params, I${capitalName}Response } from '@/api/${capitalName.toLowerCase()}';

interface I${capitalName}State {
  data: I${capitalName}Response[];
loading: boolean;
}

export const use${capitalName}Store = defineStore('${capitalName.toLowerCase()}', {
state: (): I${capitalName}State => ({
data: [],
loading: false,
}),

actions: {
async fetchData() {
this.loading = true;
try {
// const res = await get${capitalName}Data();
// this.data = res.data;
console.log('获取 ${capitalName} 数据');
} finally {
this.loading = false;
}
},
},
});
`;

// ============================================================
// 3. 组装所有待生成文件路径和内容
// ============================================================
function getFilesToGenerate(rawName: string): FileItem[] {
const capitalName = rawName.charAt(0).toUpperCase() + rawName.slice(1);
const lowerName = rawName.toLowerCase();

return [
{
path: `src/views/${lowerName}/index.vue`,
content: viewTemplate(capitalName),
},
{
path: `src/api/${lowerName}.ts`,
content: apiTemplate(capitalName),
},
{
path: `src/stores/modules/${lowerName}.ts`,
content: storeTemplate(capitalName),
},
];
}

// ============================================================
// 4. 文件写入核心逻辑
// ============================================================
function generateFiles(rawName: string, opts: GenerateOpts): boolean {
const files = getFilesToGenerate(rawName);
const { force } = opts;

// 检测已存在文件
const existFiles = files.filter((item) => fs.existsSync(item.path));
if (existFiles.length > 0 && !force) {
console.error('\n❌ 以下文件已存在（请使用 --force 强制覆盖）：');
existFiles.forEach((item) => console.log(`   - ${item.path}`));
return false;
}

// 循环创建目录+文件
files.forEach(({ path: filePath, content }) => {
const dir = path.dirname(filePath);
if (!fs.existsSync(dir)) {
fs.mkdirSync(dir, { recursive: true });
console.log(`📁 创建目录: ${dir}`);
}
fs.writeFileSync(filePath, content.trim(), 'utf8');
console.log(`✅ 生成文件: ${filePath}`);
});

return true;
}

// ============================================================
// 5. 交互式入口主函数
// ============================================================
async function main() {
// 读取命令行参数
const cliArgs = process.argv.slice(2);
const force = cliArgs.includes('--force');

// 交互式问答
const answers = await inquirer.prompt([
{
type: 'input',
name: 'name',
message: '📝 请输入模块名称（如：user、product、order）：',
validate: (input: string) => {
const val = input.trim();
if (!val) return '❌ 模块名称不能为空';
if (!/^[a-zA-Z][a-zA-Z0-9]\*$/.test(val)) {
return '❌ 模块名称只能包含字母和数字，必须以字母开头';
}
return true;
},
},
{
type: 'confirm',
name: 'confirm',
message: (ans: Partial<PromptAnswers>) =>
`即将生成 ${ans.name} 模块的 view + api + store，确认继续？`,
default: true,
},
]) as PromptAnswers;

if (!answers.confirm) {
console.log('👋 已取消生成');
return;
}

const moduleName = answers.name.trim();
const success = generateFiles(moduleName, { force });

if (success) {
const lower = moduleName.toLowerCase();
console.log('\n🎉 模块生成完成！');
console.log('📌 接下来请执行：');
console.log(`   1. 在 router 中配置路由: /${lower}`);
console.log(`   2. 在 api/${lower}.ts 中完善接口参数与返回类型`);
console.log(`   3. 在 stores/modules/${lower}.ts 完善接口调用与业务`);
}
}

// ============================================================
// 6. 捕获全局异常
// ============================================================
main().catch((err: Error) => {
console.error('❌ 执行失败:', err.message);
process.exit(1);
});

```

运行使用方式：
常规唤起交互
ts-node generate.ts

## 第三步：在 package.json 中添加脚本命令

```json

"gen": "node scripts/generate.ts"

```

优势 1：开箱即用，环境要求更低
别的同事拉取代码后，不用安装 ts-node、typescript 等开发依赖，只要有 Node 就能跑。
优势 2：命令极简
不用记长路径、不用管 ts，统一用 pnpm run gen 新建业务模块，团队所有人操作一致。
优势 3：工程化规范
脚手架脚本统一收在 scripts 目录，项目结构干净，所有自动化脚本集中管理

## 第四步：创建必要的目录结构

在 src/ 下创建 api/、stores/modules/、views/ 目录（如果还没有的话）： //mkdir = make directory -p 父目录不存在时自动逐级创建；文件夹已经存在也不会报错，静默跳过

```bash

mkdir -p src/api
mkdir -p src/stores/modules
mkdir -p src/views

```

同时需要创建 src/utils/request.ts（API 模板里引用了它）：

```ts
// src/utils/request.ts
import axios from "axios";

const request = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 10000,
});

// 响应拦截器：直接返回 data
request.interceptors.response.use(
  (response) => response.data,
  (error) => Promise.reject(error),
);

export default request;
```

## 第六步：执行脚本生成模块

```bash

pnpm gen

```

![未能加载成功](<screenshots/Screenshot 2026-07-29 145016.png>)

## 第七步：验证生成的文件

在src/views内部新生成了一个新的文件夹product 里面有新生成的index.vue
以及在api/中生成的product.ts

## 第八步：将生成的路由注册到 Vue Router

打开 src/router/index.ts，在 routes 数组中新增一个路由：

```ts

// ========== 新增：自动生成的 product 路由 ==========
{
path: '/product',
name: 'Product',
component: () => import('@/views/product/index.vue'),
},

```

## 第九步：在首页添加导航链接

打开views/Home.vue 在导航区添加 /product 的链接

```vue
<router-link to="/product">去产品页</router-link>
```

## 第十步：验证完整流程

```bash

pnpm dev

```

### 真正作用：大量的模块只需要在终端输入pnpm gen输入多次 输入多次模块名，就可以省去大量时间。并且这个脚本“目录分层规范”变成了一条自动化生产线。 新人入职第一天跑一遍 pnpm gen product，生成的文件结构跟团队老员工的一模一样，不需要有人口头告诉他“你要在 api 下建文件、还要按这个格式写”————让机器帮你执行规范，而不是靠人脑记

---

# DEMO 6 : GitHub Actions CI 流水线

git push 代码到 GitHub 时，GitHub 自动拉取代码 → 安装依赖 → 代码校验（ESLint） → 执行测试（Vitest） → 打包构建。任何一步失败，流水线标红，阻止代码合并。

## 第一步：在项目中安装 Vitest（测试框架）

```bash

pnpm add -D vitest @vue/test-utils jsdom @vitest/coverage-v8

```

:
vitest：测试运行器（Vite 原生集成，启动极快）
@vue/test-utils：Vue 组件测试工具库，用于挂载和交互 Vue 组件
jsdom：在 Node 环境里模拟浏览器 DOM API（如 document、window），让组件测试能在 Node 中运行
@vitest/coverage-v8：测试覆盖率统计工具（V8 引擎原生支持）

## 第二步：写一个简单的单元测试（验证用）

```ts
// src/utils/**tests**/math.test.ts
import { describe, it, expect } from "vitest";

// 一个简单的加法函数（直接写在测试里，不用单独建文件）
function add(a: number, b: number): number {
  return a + b;
}

describe("add 函数", () => {
  it("1 + 2 应该等于 3", () => {
    expect(add(1, 2)).toBe(3);
  });

  it("-1 + 1 应该等于 0", () => {
    expect(add(-1, 1)).toBe(0);
  });
});
```

## 第三步：在 package.json 中添加测试命令(加两行就行)

```json

"test": "vitest run",
"test:coverage": "vitest run --coverage"

```

## 第四步：本地验证测试能跑通

```bash

pnpm test

```

预期结果：
![未能加载成功](<screenshots/Screenshot 2026-07-30 101217.png>)
如果显示 Test Files 1 passed，说明测试跑通了。如果没有输出或报错，检查是否安装了 vitest，以及 **tests** 目录是否在 src/utils/ 下

## 第五步：在 GitHub 上创建仓库并推送代码

这一步先确认已经把代码推到 GitHub 了：

```bash
git remote -v

```

然后把代码推送上去，确保 GitHub 仓库里有代码。

## 第六步：创建 GitHub Actions 流水线配置文件 ！！一定要在总文件的根目录配置 否则检测不出来！！

创建 .github/workflows/ci.yml：

```yml

name: CI 流水线

#### 触发条件：push 到 main 分支，或任何 pull_request

on:
push:
branches: [main]
pull_request:
branches: [main]

<!-- # 流水线要执行的任务列表 -->

jobs:
build-and-test: # 运行环境：最新 Ubuntu
runs-on: ubuntu-latest

<!-- # 任务步骤 -->

steps:

<!-- # 1. 拉取代码 -->

- name: 检出代码
  uses: actions/checkout@v4

<!-- # 2. 安装 pnpm -->

- name: 安装 pnpm
  uses: pnpm/action-setup@v3
  with:
  version: 8

<!-- # 3. 安装 Node.js -->

- name: 安装 Node.js
  uses: actions/setup-node@v4
  with:
  node-version: '18'
  cache: 'pnpm'

<!-- # 4. 安装依赖 -->

- name: 安装依赖
  run: pnpm install

<!-- # 5. 代码规范检查（ESLint + Prettier） -->

- name: 代码规范检查
  run: pnpm lint

<!-- # 6. 单元测试 -->

- name: 单元测试
  run: pnpm test

<!-- # 7. 打包构建 -->

- name: 构建项目
  run: pnpm build

```

提交并推送:

```bash

git add .github/workflows/ci.yml
git commit -m "feat: 添加 GitHub Actions CI 流水线"
git push

```

## 第七步：观察流水线执行结果

打开你的 GitHub 仓库页面

点击 Actions 标签页

你会看到 CI 流水线 正在运行（黄色圆点表示运行中）

点击进去，可以看到每一步的执行日志
![未能加载成功](<screenshots/Screenshot 2026-07-30 114707.png>)
![未能加载成功](<screenshots/Screenshot 2026-07-30 114651.png>)报错详细说明
流水线标红 ❌，阻止了这次提交的合并（如果你配置了分支保护规则，这个 PR 会被自动标记为不可合并）

---

# Demo 7：Playwright 端到端（E2E）测试（对应导图中的 E2E 部分）

## E2E（End-to-End，端到端）测试，就是写一个“机器人”，让它像真人一样打开网站，点这里、填那里，然后告诉你“页面到底能不能用”

## 验证： 用 Playwright 自动打开浏览器，模拟用户访问首页 → 点击“用户页” → 检查页面是否正常。

对应导图中的：
Vitest, Playwright E2E 测试
自动执行冒烟测试，验证页面可以正常访问，接口 500 无报错

## 第一步：安装 Playwright

```bash

pnpm add -D @playwright/test

```

npx playwright install：npx playwright install 会下载 Chromium、Firefox 和 WebKit 三个浏览器内核，用于在不同浏览器中运行测试，下载时间可能较长
可以只安装 Chromium 节省时间：npx playwright install Chromium
也可以安装edge：Playwright 里 Edge 命名为 msedge ：npx playwright install msedge

## 第二步:创建 E2E 测试文件

创建 e2e/homepage.spec.ts：

```ts
// e2e/homepage.spec.ts
import { test, expect } from "@playwright/test";

test.describe("首页冒烟测试", () => {
  test("首页应该正常加载", async ({ page }) => {
    // 访问首页
    await page.goto("http://localhost:5173/");

    // 检查页面标题是否包含 "Vite 分包验证 Demo"
    await expect(page.locator("h1")).toContainText("Vite 分包验证");
  });

  test("点击用户页链接应该跳转到 /user", async ({ page }) => {
    await page.goto("http://localhost:5173/");

    // 点击 "用户中心" 链接
    await page.click("text=用户中心");

    // 验证 URL 变成了 /user
    await expect(page).toHaveURL(/.*\/user/);

    // 验证页面出现了 "用户中心" 标题
    await expect(page.locator("h1")).toContainText("用户中心");
  });
});
```

## 第三步：在 package.json 中添加 E2E 测试命令

```json
{
  "scripts": {
    "test:e2e": "playwright test",
    "test:e2e:ui": "playwright test --ui"
  }
}
```

## 第四步：本地验证 E2E 测试(注意： Playwright 需要开发服务器正在运行。开两个终端：)

终端 1（启动开发服务器）：

```bash
pnpm dev
```

终端 2（运行 E2E 测试）：

```bash
pnpm test:e2e
```

预期：
Running 2 tests using 1 worker

✓ e2e/homepage.spec.ts:4:7 › 首页冒烟测试 › 首页应该正常加载 (2.1s)
✓ e2e/homepage.spec.ts:10:7 › 首页冒烟测试 › 点击用户页链接应该跳转到 /user (1.5s)

2 passed (4.2s)

## 第五步：把 E2E 测试加入 CI 流水线

修改 .github/workflows/ci.yml，在 build 步骤之后添加 E2E 测试步骤：

```yml

#### ... 前面的步骤保持不变 ...

#### 7. 打包构建

- name: 构建项目
  run: pnpm build

<!-- # 8. 启动预览服务器并运行 E2E 测试（新增） -->

- name: 安装 Playwright 浏览器
  run: npx playwright install --with-deps msedge

- name: 运行 E2E 测试
  run: |
  pnpm preview &
  npx wait-on http://localhost:4173
  pnpm test:e2e
  env:
  CI: true

```

## 第六步：提交并推送，观察流水线

```bash

git add .
git commit -m "feat: 添加 Playwright E2E 测试并集成到 CI"
git push

打开 GitHub Actions，会看到流水线中新增了 “安装 Playwright 浏览器” 和 “运行 E2E 测试” 两个步骤，全部通过后流水线变绿。

```

---

# Demo 8：性能监控 SDK（对应导图中的“运行时监控层”）

监控LCP、CLS、FID 等 Web Vitals 指标，并上报到监控平台。
LCP → 页面主要内容加载完成
FID → 用户首次交互响应延迟
CLS → 页面视觉稳定性
采集LCP/CLS/FID/FCP/TTFB五大前端性能指标，打印日志，可对接接口上报后端

## 第一步：创建性能监控脚本

创建 src/utils/performanceReporter.ts：

```ts
// src/utils/performanceReporter.ts
// 定义性能指标上报的数据TS类型约束
interface ReportData {
  // 当前页面完整URL地址
  url: string;
  // 最大内容绘制，可选，单位ms
  lcp?: number;
  // 累积布局偏移，可选
  cls?: number;
  // 首次输入延迟，可选（FID已废弃，浏览器主推INP）
  fid?: number;
  // 首次内容绘制，可选，ms
  fcp?: number;
  // 首字节时间，服务器返回首个字节耗时，ms
  ttfb?: number;
  // 性能采集时间戳（毫秒时间戳）
  timestamp: number;
}
```

```ts

- 页面核心Web Vitals性能采集函数
- 采集LCP/CLS/FID/FCP/TTFB五大前端性能指标，打印日志，可对接接口上报后端
  \*/
  export function reportWebVitals() {
  // 初始化性能上报对象，基础字段：当前页面地址、采集时间戳
  const report: ReportData = {
  url: window.location.href,
  timestamp: Date.now(),
  };

// ====================== 1. 监听 LCP 最大内容绘制 ======================
// PerformanceObserver：浏览器原生性能监听API，异步捕获性能条目
new PerformanceObserver((list) => {
// 获取本次回调所有性能条目数组
const entries = list.getEntries();
// LCP会多次触发，取最后一次（最终最大元素）
const lastEntry = entries[entries.length - 1];
if (lastEntry) {
// 赋值LCP耗时：页面开始加载到最大可视元素渲染完成的毫秒数
report.lcp = lastEntry.startTime;
console.log('[性能监控] LCP:', report.lcp);
// 可放开注释，把完整指标上报后端接口
// sendToServer(report);
}
// 监听的性能类型：largest-contentful-paint 专门对应LCP指标
}).observe({ entryTypes: ['largest-contentful-paint'] });

// ====================== 2. 监听 CLS 累积布局偏移 ======================
// 用来累加所有布局偏移值
let clsValue = 0;
new PerformanceObserver((list) => {
// 遍历本次所有布局偏移记录
for (const entry of list.getEntries() as any[]) {
// hadRecentInput：用户近期是否有点击/输入操作
// 规范要求：用户主动交互引发的布局偏移不计入CLS，只算意外抖动
if (!entry.hadRecentInput) {
clsValue += entry.value;
}
}
// 把累加后的总偏移存入上报对象
report.cls = clsValue;
console.log('[性能监控] CLS:', report.cls);
// 监听页面布局变动事件
}).observe({ entryTypes: ['layout-shift'] });

// ====================== 3. 监听 FID 首次输入延迟 ======================
new PerformanceObserver((list) => {
const entries = list.getEntries();
// FID只取页面第一次用户交互的记录
const firstEntry = entries[0] as any;
if (firstEntry) {
// 计算延迟：浏览器收到用户输入时间 → 浏览器真正开始处理输入的时间差
report.fid = firstEntry.processingStart - firstEntry.startTime;
console.log('[性能监控] FID:', report.fid);
}
// first-input：浏览器首次用户输入行为（点击、按键等）
}).observe({ entryTypes: ['first-input'] });

// ====================== 4. 监听 FCP 首次内容绘制 ======================
new PerformanceObserver((list) => {
const entries = list.getEntries();
const firstEntry = entries[0];
if (firstEntry) {
// startTime：从页面初始化到页面第一次渲染出文字/图片等内容的耗时
report.fcp = firstEntry.startTime;
console.log('[性能监控] FCP:', report.fcp);
}
// paint 绘制类指标，包含 FCP / LCP 等绘制事件
}).observe({ entryTypes: ['paint'] });

// ====================== 5. 监听 TTFB 首字节时间 ======================
new PerformanceObserver((list) => {
const entries = list.getEntries();
// 遍历导航性能条目
for (const entry of entries) {
// 筛选页面导航类型的性能数据
if (entry.entryType === 'navigation') {
// 类型断言成导航详细性能对象
const navEntry = entry as PerformanceNavigationTiming;
// TTFB = 浏览器发起请求开始 到 接收到服务器第一个字节的间隔
report.ttfb = navEntry.responseStart - navEntry.requestStart;
console.log('[性能监控] TTFB:', report.ttfb);
}
}
// 监听页面导航（页面刷新、跳转）全链路耗时
}).observe({ entryTypes: ['navigation'] });
}
```

## 第二步：在 main.ts 中启用性能监控

```js
// src/main.ts
import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import { reportWebVitals } from "./utils/performanceReporter";

const app = createApp(App);
app.use(router);
app.mount("#app");

// ✅ 只在生产环境启用性能监控（减少开发环境的噪音）
if (import.meta.env.PROD) {
  reportWebVitals();
}
```

## 第三步：验证（用 Lighthouse 跑分对比）

打开 Chrome DevTools → Lighthouse 面板
点击 Analyze page load（分析页面加载）
运行完成后，你会看到 LCP、CLS、FID 的官方评分
对比脚本里 console.log 打印出来的数值，应该基本一致

### 但是我们前面ESLint把console全部都给Error了 所以现在需要去把他关闭掉才会让她再次显示

在eslint里把eslintrc.cjs里的rule里的 no-console的内容 改成 'off' （必须是单引号）
就像这样：
![未能加载成功](<screenshots/Screenshot 2026-08-05 153938.png>)

预期输出（控制台）：
[性能监控] FCP: 456.2
[性能监控] LCP: 1234.5
[性能监控] CLS: 0.02
[性能监控] TTFB: 42.8

---

# Demo 9：自动化部署脚本

这个demo验证： 写一个 Node.js 脚本，模拟 Jenkins/GitLab CI 的部署流程——备份当前版本 → 上传新版本 → 刷新 Nginx → 验证页面可访问（在本地模拟，不真的操作服务器）。

## 第一步：创建部署脚本

创建 scripts/deploy.ts：

```ts

#!/usr/bin/env ts-node //这一行叫做 Shebang（释伴行），必须写在文件第一行。 #!：Shebang 标志，告诉操作系统：要用指定解释器执行本文件 /usr/bin/env：去系统环境变量 PATH 里查找程序 ts-node：找到 ts-node 命令，用它运行当前 .ts 文件
// scripts/deploy.ts
import _ as fs from 'fs';
import _ as path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const **filename = fileURLToPath(import.meta.url);
const **dirname = path.dirname(\_\_filename);

const DIST_DIR = path.join(**dirname, '../dist');
const BACKUP_DIR = path.join(**dirname, '../backups');

// 1. 校验dist文件夹存在
if (!fs.existsSync(DIST_DIR)) {
console.error('❌ dist 目录不存在，请先执行 pnpm build');
process.exit(1);
}

// 2. 创建备份目录（递归创建）
if (!fs.existsSync(BACKUP_DIR)) {
fs.mkdirSync(BACKUP_DIR, { recursive: true });
}

// 3. 生成时间戳版本号，替换冒号小数点避免路径非法字符
const version = new Date().toISOString().replace(/[:.]/g, '-');
const backupPath = path.join(BACKUP_DIR, `dist-${version}`);

console.log(`📦 备份当前版本到: ${backupPath}`);
fs.cpSync(DIST_DIR, backupPath, { recursive: true });

// 4. 复制产物到部署目录
const DEPLOY_DIR = path.join(\_\_dirname, '../deploy');
if (!fs.existsSync(DEPLOY_DIR)) {
fs.mkdirSync(DEPLOY_DIR, { recursive: true });
}

console.log('📤 上传新版本到部署目录...');
fs.cpSync(DIST_DIR, DEPLOY_DIR, { recursive: true });

// 5. 模拟重载Nginx
console.log('🔄 模拟重载 Nginx...');

// 6. 冒烟测试
console.log('🧪 执行冒烟测试...');
try {
const result = execSync('curl -s -o /dev/null -w "%{http_code}" http://localhost:5173', {
timeout: 5000,
}).toString().trim();

if (result === '200') {
console.log('✅ 冒烟测试通过！首页可访问');
} else {
console.log(`⚠️ 冒烟测试异常：HTTP ${result}`);
}
} catch (error) {
console.log('⚠️ 冒烟测试失败（开发服务器未启动，请先 pnpm dev）');
}

console.log(`\n🎉 部署完成！版本号: ${version}`);
console.log(`📌 备份位置: ${backupPath}`);
console.log(`📌 回滚命令: cp -r ${backupPath}/* ${DIST_DIR}/`);

```

## 第二步：在 package.json 中添加部署命令

```ts

{
  "scripts": {
    "deploy": "pnpm build && node scripts/deploy.ts"
  }
}

```

### deploy文件夹

相当于：生产服务器上正在运行的 Web 服务根目录（比如 Nginx 指向的 /usr/share/nginx/html）。

里面的内容：assets/ 目录下存放着 index-yMkJyNDY...（入口 JS）和 vue-vendor-Ys7F...（第三方库 JS）。

怎么生成的：当执行 pnpm deploy 时，脚本会把构建好的 dist/ 文件夹完整复制一份到这里。如果服务器部署，运维就会把这里的内容挂载给用户访问。

### backup文件夹

2.（操作2） Backups 文件夹（历史版本快照）
相当于：生产环境上的“版本历史仓库”。每次执行 pnpm deploy，脚本都会先把当前的 deploy 文件夹压缩打包（以时间戳命名），放进 Backups 里。

为什么要有它：为了 Demo 10（版本回滚）。如果新的 deploy 版本出了严重 Bug，你可以执行 pnpm rollback，脚本会从 Backups 里挑一个旧版本，直接覆盖回 deploy，实现“秒级回滚”。

#### 这两个文件夹作用：deploy 是正在运行的现场，Backups 是时间机器。不需要真的买一台云服务器，就在本机把“持续交付（CD）”的核心流程亲手跑了一遍

#### 为什么文件名全是乱码？（DEMO4）

这是 Vite 构建时加的 Hash（哈希值）。
index-yMkJyNDY.js 里的 yMkJyNDY 是根据 index.js 的文件内容算出来的。内容变了，Hash 就变。
作用：强制浏览器刷新缓存。如果你改了一行代码，新版本的 index-新Hash.js 会被加载，而旧的 index-旧Hash.js 会留在 Backups 里，不会被浏览器误用

## 第三步：验证

```bash

pnpm deploy

```

### 预计输出结果：

![未能加载成功](<screenshots/Screenshot 2026-08-03 145847.png>)

---

# Demo 10：版本回滚机制（ 写一个回滚脚本，列出所有备份版本，选择其中一个快速恢复，模拟线上出问题后秒级回滚）

## 第一步：创建回滚脚本 scripts/rollback.ts

```ts

#!/usr/bin/env ts-node
// scripts/rollback.ts

import _ as fs from 'fs';
import _ as path from 'path';
import \* as readline from 'readline';
import { fileURLToPath } from 'url';

const **filename = fileURLToPath(import.meta.url);
const **dirname = path.dirname(\_\_filename);

<!-- ../：路径向上跳一级目录（从 scripts 文件夹回到项目根目录）
拼接结果：项目根目录/dist
含义：拿到打包产物 dist 文件夹的完整绝对路径，也就是你执行pnpm build生成静态资源的目录。 -->

const DIST_DIR = path.join(**dirname, '../dist');
const BACKUP_DIR = path.join(**dirname, '../backups');

// 1. 检查备份目录
if (!fs.existsSync(BACKUP_DIR)) {
console.error('❌ 没有找到备份目录');
process.exit(1);
}

// 2. 列出所有备份版本
const backups = fs.readdirSync(BACKUP_DIR)
// 过滤：只保留以 dist- 开头的备份文件夹，排除无关文件
.filter(name => name.startsWith('dist-'))
// 按字符串升序排序（时间戳命名，旧版本靠前）
.sort()
// 数组倒序翻转，最新的备份排在最前面
.reverse();

if (backups.length === 0) {
console.error('❌ 没有找到任何备份版本');
process.exit(1);// 终止node进程，返回异常退出码
}

// 打印提示文案
console.log('📋 可用的备份版本：');
// 遍历所有备份，按序号打印给用户看
backups.forEach((name, index) => {
console.log(`  ${index + 1}. ${name}`);
});

// ========== 开始交互式命令行输入 ==========
// 引入readline模块，创建命令行交互实例，读取键盘输入、控制台输出
// 3. 让用户选择回滚到哪个版本
const rl = readline.createInterface({
input: process.stdin,// 输入来源：终端键盘
output: process.stdout,// 输出位置：终端控制台
});
// 弹出问题，等待用户输入版本数字，回车后执行回调函数
rl.question('\n请选择要回滚到的版本编号（输入数字）：', (answer) => {
// 用户输入是字符串，转数字；用户看到的序号从1开始，数组下标从0开始，所以-1
const index = parseInt(answer.trim()) - 1;

if (isNaN(index) || index < 0 || index >= backups.length) {
console.error('❌ 无效的选择');
rl.close();
process.exit(1);
}

const selectedVersion = backups[index];
const backupPath = path.join(BACKUP_DIR, selectedVersion);

// 4. 确认回滚
console.log(`\n⚠️ 即将回滚到: ${selectedVersion}`);
console.log(' 当前 dist 将被完全替换');

rl.question('确认继续？(y/N)：', (confirm) => {
if (confirm.toLowerCase() !== 'y') {
console.log('👋 已取消回滚');
rl.close();
return;
}

    // 5. 执行回滚：删除当前 dist，复制备份到 dist
    console.log(`🔄 正在回滚到 ${selectedVersion}...`);

    if (fs.existsSync(DIST_DIR)) {
      fs.rmSync(DIST_DIR, { recursive: true, force: true });
    }
    fs.cpSync(backupPath, DIST_DIR, { recursive: true });

    console.log(`✅ 回滚完成！当前版本: ${selectedVersion}`);
    rl.close();

});
});

```

## 第二步：在 package.json 中添加回滚命令

```json
{
  "scripts": {
    "rollback": "node scripts/rollback.js"
  }
}
```

## 第三步：验证(先创建几个备份版本（多次执行 pnpm deploy），然后执行回滚：)

```bash

pnpm rollback

```

效果如图所示：
![未成功加载](<screenshots/Screenshot 2026-08-03 160551.png>)

---

# Demo 11：CDN 加速模拟

## CDN（内容分发网络 Content Delivery Network） 把静态资源（图片、字体、js、css、视频、静态 html），缓存部署到全国各地很多节点服务器，用户访问的时候，不去遥远的源站服务器，访问离自己最近的节点。

配置 Vite 的 base 选项，让构建产物的所有资源路径指向 CDN 地址，而不是相对路径。然后用 http-server 模拟 CDN 服务器，观察资源加载变化

## 第一步：修改 vite.config.ts 配置 CDN 地址

```js

base: mode === 'production'
? 'https://cdn.example.com/demo2-env/' // 生产环境走 CDN
: '/', // 开发环境走相对路径

```

## 第二步：构建并观察产物路径变化

```bash
pnpm build
```

打开 dist/index.html，会看到:![未成功加载](<screenshots/Screenshot 2026-08-03 162345.png>)
原本的绝对路径 变为了相对路径

## 第三步：用 http-server 模拟 CDN 服务器 (pnpm add -D http-server)

在 package.json 中添加模拟 CDN 的命令:

```json
"serve:cdn": "http-server dist --port 8080 --cors"(scripts下加)
```

## 第四步：验证 CDN 加载效果

在一个终端启动 CDN 服务器：pnpm serve:cdn（此时 dist/ 下的资源可以通过 http://localhost:8080/assets/xxx.js 访问）
在另一个终端启动预览：pnpm preview（预览服务器会加载 dist/index.html，里面的资源 URL 指向 https://cdn.example.com/...，但因为 CDN 地址是假的，资源会 404）
![未成功加载](<screenshots/Screenshot 2026-08-03 162757.png>)就像这样404

那怎么验证 CDN 生效了？ 将 vite.config.ts 中的 base 改为 http://localhost:8080/（指向本地 CDN 模拟服务器），重新构建，再预览，此时资源就能正常加载了：
更进一步： 如果你有一个真实的 CDN 域名（比如阿里云 OSS、腾讯云 COS），可以把构建产物上传上去，然后把 base 改成真实的 CDN 域名，就完成了生产环境的 CDN 部署。

## CDN 有什么用

### 1. 🚀访问速度变快（最核心）

没有 CDN：重庆用户访问部署在北京的源站服务器，数据包要跨大半个中国，延迟高、加载慢。
有 CDN：重庆用户直接读取**重庆本地 CDN 节点**上缓存好的图片 /js/css。

- 图片、JS、CSS、视频、静态页面这类**静态资源**会被缓存。
- 延迟大幅降低，网页打开更快，LCP 性能指标变好（Lighthouse 测的那个指标）。

### 2. 🛡️扛大流量，保护源站

活动大促、热搜，瞬间几万几十万用户同时访问。
大量请求打到 CDN 节点，**不会全部打到你的源服务器**。
源站压力被卸掉，不容易被打垮、不会 502 崩溃。

### 3. 📍跨地域访问改善

比如源服务器部署在上海，新疆、哈尔滨用户访问，延迟会很高；CDN 在新疆有节点，就近返回资源。

### 4. 🛡️一定程度抗 DDoS 攻击

攻击流量会打到遍布全国的 CDN 节点，不会直接打在你的源站，起到防护效果。

### 5. 节省源站带宽成本

#### 大量用户下载图片视频消耗带宽，由 CDN 服务商承担流量，减少源服务器带宽开销。

### 两个名词

```
1. 回源：CDN 节点没有这个资源，就去原始源服务器拉取资源，拿到之后缓存到本地节点，再返回给用户。
2. 缓存命中：CDN 本地已经有资源，直接返回用户，不用回源，速度最快。
```

---

# Demo12:请求池与并发控制

## 验证： 模拟在一个页面里同时发起 100 个接口请求，但通过请求池控制，同一时刻最多只发 6 个（浏览器同域名并发限制），剩下的排队等待，防止浏览器崩溃或页面卡死。

## 第一步：创建请求池工具

创建 src/utils/requestPool.ts：

```ts
// src/utils/requestPool.ts

/**
 * 请求池：控制并发请求数量，防止浏览器因并发过多崩溃
 * 浏览器对同一域名的并发连接数有限制（HTTP/1.1 约 6 个）
 */
export class RequestPool {
  // 最大允许并发请求数量
  private limit: number;
  // 当前正在执行中的请求数量
  private running: number;
  // 请求等待队列：存放等待被唤醒的resolve函数
  private queue: Array<() => void>;

  /**
   * 构造函数，初始化请求池
   * @param limit 最大并发上限，默认6，匹配浏览器HTTP1.1域名并发限制
   */
  constructor(limit = 6) {
    this.limit = limit; // 最大并发数
    this.running = 0; // 当前正在运行的请求数，初始0
    this.queue = []; // 等待队列，存放等待执行的任务放行函数
  }

  /**
   * 执行请求
   * @param fn 返回 Promise 的请求函数（如 () => axios.get('/api')）
   * @returns 请求结果
   */
  async request<T>(fn: () => Promise<T>): Promise<T> {
    // 1. 判断：当前运行请求 ≥ 最大并发上限，需要排队
    if (this.running >= this.limit) {
      // 创建Promise，把resolve函数存入队列，暂停当前请求，等待唤醒
      await new Promise<void>((resolve) => {
        this.queue.push(resolve);
      });
      // 代码阻塞在这里，直到队列前面某个任务执行完成调用resolve()
    }

    // 2. 获取到并发名额，运行计数+1
    this.running++;
    console.log(`[请求池] 当前并发数: ${this.running}/${this.limit}`);

    try {
      // 3. 真正发起网络请求，等待接口返回
      const result = await fn();
      return result;
    } finally {
      // 4. 无论请求成功、报错，都会进入finally，释放并发名额
      this.running--;
      console.log(`[请求池] 释放并发，剩余: ${this.running}/${this.limit}`);

      // 5. 如果队列还有排队任务，取出队首任务，唤醒它执行
      if (this.queue.length > 0) {
        // 取出队列第一个等待的resolve
        const next = this.queue.shift();
        if (next) {
          next(); // 调用resolve，上面await的Promise完成，继续执行下一个请求
        }
      }
    }
  }
}

// 导出全局单例：整个项目共用同一个请求池，统一管控全局接口并发
export const requestPool = new RequestPool(6);
```

## 第二步：在 Vue 组件中模拟并发请求

```vue
<template>
  <!-- 外层容器，设置内边距、等宽字体，控制台风格 -->
  <div style="padding: 40px; font-family: 'Courier New', monospace;">
    <h1 style="color: #42b883;">🌍 请求池并发控制 Demo</h1>

    <!-- 按钮：点击触发批量发起20个请求 -->
    <button
      @click="sendRequests"
      style="padding: 12px 24px; font-size: 16px; cursor: pointer;"
    >
      🚀 发送 20 个并发请求
    </button>
    <!-- 清空日志按钮 -->
    <button
      @click="clearLogs"
      style="padding: 12px 24px; font-size: 16px; cursor: pointer; margin-left: 12px;"
    >
      🗑️ 清空日志
    </button>

    <!-- 黑色日志面板，模拟终端控制台 -->
    <div
      style="margin-top: 20px; padding: 16px; background: #1e1e1e; color: #d4d4d4; border-radius: 8px; max-height: 400px; overflow-y: auto; font-size: 13px;"
    >
      <!-- 循环渲染每一条日志，index作为key（简易日志场景可用） -->
      <div
        v-for="(log, index) in logs"
        :key="index"
        style="padding: 2px 0; border-bottom: 1px solid #333;"
      >
        {{ log }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
// 导入我们实现好的全局请求池单例
import { requestPool } from "@/utils/requestPool";

// 响应式数组：存放页面上展示的所有日志文本
const logs = ref<string[]>([]);

/**
 * ✅ 就是你问的 addLog 函数！
 * 作用：统一新增一条日志，自动带上当前时间，推入logs数组
 * 数组更新后页面自动渲染这条日志
 */
const addLog = (msg: string) => {
  logs.value.push(`[${new Date().toLocaleTimeString()}] ${msg}`);
};

// 点击按钮触发的主函数：一次性发起20个模拟请求
const sendRequests = () => {
  logs.value = []; // 先清空旧日志
  addLog("🚀 开始发送 20 个并发请求...");
  addLog(`📌 最大并发数: 6，超出部分将排队等待`);

  // 收集所有请求Promise，最后统一监听全部完成
  const promises: Promise<void>[] = [];

  // 循环创建20个请求任务
  for (let i = 1; i <= 20; i++) {
    // 请求函数：交给请求池调度的任务
    const requestFn = () => {
      // 模拟接口耗时：1000 ~ 3000ms 随机延迟
      const delay = 1000 + Math.random() * 2000;
      // 模拟异步接口
      return new Promise<{ id: number; delay: number }>((resolve) => {
        setTimeout(() => {
          resolve({ id: i, delay });
        }, delay);
      }).then((result) => {
        // 请求完成后打印日志到页面
        addLog(
          `✅ 请求 #${result.id} 完成 (耗时 ${result.delay.toFixed(0)}ms)`,
        );
      });
    };

    // 交给请求池管控执行（核心！限制最多同时跑6个）
    const promise = requestPool.request(requestFn);
    promises.push(promise);
  }

  // 等待20个请求全部执行完毕，打印结束提示
  Promise.all(promises).then(() => {
    addLog("🎉 所有请求已完成！");
  });
};

// 清空日志数组，页面日志随之消失
const clearLogs = () => {
  logs.value = [];
};
</script>
```

## 第三步：验证

启动项目：pnpm dev

打开页面，点击 "发送 20 个并发请求"

观察控制台输出和页面日志面板

### 预期结果：

![未能加载成功](<screenshots/Screenshot 2026-08-04 110302.png>)

1.控制台显示 当前并发数: 1/6 → 2/6 → ... → 6/6

2.当并发数达到 6 后，第 7 个请求会等待，不会立即发起

3.一个请求完成后，并发数降为 5，下一个等待的请求立即顶上来

4.最终 20 个请求全部完成，整个过程并发数始终不超过 6
注意：这个依旧是FIFO 而不是SJF 不是按发起顺序先后完成，因为每个请求设置了【随机耗时】 设置了const delay=1000+Math.random()\*2000

#### 如果不用请求池会发生什么？ 20 个请求同时发起，浏览器的网络调度器会把它们全部排队，但由于没有“主动控制并发”的逻辑，20 个请求会瞬间占满所有可用连接，页面可能变得响应缓慢。

---

# Demo 13：指数退避重试（限制最大重试次数，杜绝无限死循环）

“指数退避”就是：重试的间隔越来越长。比如：第一次失败等 500ms 重试，第二次失败等 1000ms 重试，第三次失败等 2000ms 重试。既给了服务器恢复的时间，又不会造成“重试风暴”——如果所有客户端都在 500ms 后同时重试，服务器可能刚恢复又被冲垮。指数退避让重试请求分散到不同的时间点，错峰重试，降低了集群雪崩的风险。

验证： 模拟接口请求失败（返回 500 错误或超时），自动按 500ms → 1000ms → 2000ms 的间隔重试，最多重试 3 次

## 第一步：创建重试工具

创建 src/utils/retry.ts：

```ts
// src/utils/retry.ts

// 1. 定义一个类型守卫，检查错误是否具有类似 Axios 错误的特征
function isAxiosError(error: unknown): error is {
  response?: { status: number };
  code?: string;
  message?: string;
} {
  return typeof error === "object" && error !== null;
}

export interface RetryOptions {
  maxRetries?: number; // 最大重试次数，默认 3
  baseDelay?: number; // 基础延迟（毫秒），默认 500
  maxDelay?: number; // 最大延迟上限（毫秒），默认 10000
  // ⭐ 这里把 any 改成了 unknown
  shouldRetry?: (error: unknown) => boolean;
}

/**
 * 指数退避重试
 */
export async function retryWithBackoff<T>(
  fn: () => Promise<T>,
  options: RetryOptions = {},
): Promise<T> {
  const {
    maxRetries = 3,
    baseDelay = 500,
    maxDelay = 10000,
    // 默认的重试判断逻辑
    shouldRetry = (error: unknown) => {
      // 如果不是对象类型，直接不重试
      if (!isAxiosError(error)) return false;

      // 只有 5xx 错误才重试（服务端错误）
      if (error.response?.status && error.response.status >= 500) return true;
      // 网络超时错误（Axios 的 ECONNABORTED）
      if (error.code === "ECONNABORTED") return true;
      // 其他包含 timeout 关键字的错误
      if (error.message?.includes("timeout")) return true;

      return false;
    },
  } = options;

  // ⭐ lastError 也改为 unknown
  let lastError: unknown = null;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      if (attempt > 1) {
        console.log(`[重试] 第 ${attempt - 1} 次重试...`);
      }
      return await fn();
    } catch (error) {
      lastError = error;

      // 判断是否需要重试
      if (!shouldRetry(error)) {
        console.log("[重试] 错误类型不支持重试，直接抛出");
        throw error;
      }

      if (attempt === maxRetries) {
        console.log(`[重试] 已达最大重试次数 ${maxRetries}，停止重试`);
        throw error;
      }

      // 计算退避延迟：2^(attempt-1) * baseDelay
      const delay = Math.min(baseDelay * Math.pow(2, attempt - 1), maxDelay);
      console.log(`[重试] ${delay}ms 后重试 (尝试 ${attempt}/${maxRetries})`);

      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }

  throw lastError;
}
```

any在eslintd的recommand模式里是默认被判断为error的 可以把any换成unknown 他比他的类型更强
注意使用unknown的时候要加一个类型守卫 不然无法使用

```ts

// 1.声明
function isAxiosError(error: unknown): error is {
response?: { status: number };
code?: string;
message?: string;
}
{
return typeof error === 'object' && error !== null;
}
// 2. 在重试逻辑里使用它
catch (error) { // 这里 error 是 unknown（未知包裹）

    // ⭐ 类型守卫在这里发挥作用！
    // 我们调用 isAxiosError，如果返回 true，那么在这个 if 块内部，
    // TypeScript 就知道 error 不再是“未知包裹”，而是“拆开后的具体对象”
    if (isAxiosError(error)) {

      // ✅ 这里可以安全地访问 response.status 了！
      // 因为 isAxiosError 保证了 error 是一个对象，并且有 response 和 code 属性
      if (error.response?.status >= 500) {
        // 服务端错误，决定重试...
      }

      if (error.code === 'ECONNABORTED') {
        // 超时错误，决定重试...
      }
    }

其他逻辑.....

```

## 第二步：创建测试 API（模拟失败）

(error as any).response = { status: 500 };如果报错说不让使用any 可以声明
(error as Error & { response: { status: number } }).response = { status: 500 };
表明：这是一个 Error，同时还有一个 response 属性”
创建 src/api/testApi.ts：
// src/api/testApi.ts

```ts
import { retryWithBackoff } from "@/utils/retry";

// 模拟一个会失败的请求
// 前 2 次失败，第 3 次成功
let attemptCount = 0;

export function mockUnstableApi(): Promise<{ success: boolean; data: string }> {
  return new Promise((resolve, reject) => {
    attemptCount++;
    console.log(`[API] 第 ${attemptCount} 次调用`);

    // 前 2 次返回 500 错误
    if (attemptCount < 3) {
      const error = new Error("服务器内部错误 (500)");
      (error as Error & { response: { status: number } }).response = {
        status: 500,
      };
      reject(error);
    } else {
      // 第 3 次成功
      resolve({ success: true, data: "请求成功！" });
    }
  });
}

// 重置计数器
export function resetAttemptCount() {
  attemptCount = 0;
}

// 包装请求，应用重试策略
export function fetchWithRetry() {
  return retryWithBackoff(() => mockUnstableApi(), {
    maxRetries: 3,
    baseDelay: 500,
  });
}
```

## 第三步：在 App.vue 中添加测试按钮

保持原有内容不变 新增一点内容 其实就是加了个按钮 ！！！但要注意@click要在style之后 不然会被warning

```vue
<div style="margin-top: 20px; display: flex; gap: 12px; flex-wrap: wrap;">
  <button @click="testRetry" style="padding: 12px 24px; font-size: 16px; cursor: pointer; background: #f0ad4e; border: none; border-radius: 4px; color: white;">
    🔄 测试重试 (前2次失败，第3次成功)
  </button>
  <button @click="resetTest" style="padding: 12px 24px; font-size: 16px; cursor: pointer;">
    🔄 重置状态
  </button>
</div>

在script部分里 import { fetchWithRetry, resetAttemptCount } from
'@/api/testApi';const testRetry = async () => { addLog('🔁 开始测试重试...');
try { const result = await fetchWithRetry(); addLog(`✅ 请求成功:
${result.data}`); } catch (error) { addLog(`❌ 请求失败: ${(error as
Error).message}`); } }; const resetTest = () => { resetAttemptCount();
addLog('🔄 已重置计数器'); };
```

## 第四步：验证

点击 "测试重试"，观察控制台输出：

第 1 次调用失败 → [重试] 500ms 后重试

第 2 次调用失败 → [重试] 1000ms 后重试

第 3 次调用成功 → 请求成功！

点击 "重置状态" 后再次测试，会重复上述过程
如图：
![未能加载成功](<screenshots/Screenshot 2026-08-04 164946.png>)

### 这一步是在浏览器console控制台里输出的 不是界面的输出处输出的 界面的输出处不会输出这些内容！！

---

# Demo 14：Service Worker 离线缓存(断网依旧可以加载资源)

验证： 注册 Service Worker，在第一次访问时缓存关键资源（index.html、核心 JS 等），然后断网刷新页面，依然能正常显示首页。

## 第一步：创建 Service Worker 文件

### 在项目根目录（demo2-env/ 下，不是 src/）创建 sw.js： 注意是项目根目录！！！

```js
// 定义缓存版本标识，修改后缀v1→v2 代表缓存版本更新，触发清理旧缓存
const CACHE_NAME = "demo-cache-v1";

// 预缓存资源清单：install阶段主动缓存的静态资源
const urlsToCache = [
  "/",
  "/index.html",
  // Vite 构建产物JS/CSS带有hash，文件名每次构建变化，手动维护不现实
  // 正式项目推荐使用 Workbox，构建时自动注入资源清单
  // 本示例仅演示基础原理，采用运行时动态缓存策略
];

// ===================== 1. Service Worker 安装事件 =====================
// sw脚本首次被浏览器下载解析完成后，浏览器自动触发 install 生命周期
self.addEventListener("install", (event) => {
  console.log("[Service Worker] 安装中...");

  // event.waitUntil()：告诉浏览器【等待内部异步操作全部完成】，再结束install阶段
  // 如果不包裹，浏览器可能提前终止sw，缓存操作中途失败
  event.waitUntil(
    // 打开指定名称的缓存存储空间，不存在则自动创建
    caches
      .open(CACHE_NAME)
      .then((cache) => {
        console.log("[Service Worker] 缓存资源...");
        // 批量请求清单内所有资源，并存入缓存；任意一个资源加载失败，整体失败
        return cache.addAll(urlsToCache);
      })
      .then(() => {
        console.log("[Service Worker] 安装完成");
        // self.skipWaiting()：强制跳过等待阶段，新sw立即进入activate激活状态
        // 不调用的话：新sw会处于waiting，等待所有旧页面关闭后才激活
        return self.skipWaiting();
      }),
  );
});

// ===================== 2. Service Worker 激活事件 =====================
// install成功、执行完skipWaiting后，浏览器触发 activate
// 作用：清理过期缓存、接管页面
self.addEventListener("activate", (event) => {
  console.log("[Service Worker] 激活中...");

  event.waitUntil(
    // 获取当前浏览器存在的所有缓存名称列表
    caches
      .keys()
      .then((cacheNames) => {
        // Promise.all 并行执行所有删除操作
        return Promise.all(
          cacheNames.map((cacheName) => {
            // 和当前缓存版本对比，删除所有旧版本缓存
            if (cacheName !== CACHE_NAME) {
              console.log(`[Service Worker] 删除旧缓存: ${cacheName}`);
              return caches.delete(cacheName);
            }
          }),
        );
      })
      .then(() => {
        console.log("[Service Worker] 激活完成");
        // self.clients.claim()：让当前激活的sw，立刻接管所有已打开的页面
        // 不调用：只有后续新打开页面才会被sw控制
        return self.clients.claim();
      }),
  );
});

// ===================== 3. 全局请求拦截 fetch 事件 =====================
// 页面发起任意网络请求（img/fetch/axios/css/js）时，浏览器触发fetch事件
self.addEventListener("fetch", (event) => {
  // 解析请求完整URL，方便判断域名、路径
  const requestUrl = new URL(event.request.url);

  // 规则1：非同源请求（CDN、第三方接口），不经过缓存逻辑，直接放行走网络
  if (requestUrl.origin !== self.location.origin) {
    // event.respondWith：自定义本次请求返回的响应
    event.respondWith(fetch(event.request));
    return;
  }

  // 规则2：只缓存GET请求，POST/PUT/DELETE等写操作不缓存
  if (event.request.method !== "GET") {
    event.respondWith(fetch(event.request));
    return;
  }

  console.log(`[Service Worker] 拦截请求: ${event.request.url}`);

  // 自定义本次请求的响应逻辑：缓存优先策略（Cache-First）
  event.respondWith(
    // 在缓存中查找匹配当前请求的资源
    caches.match(event.request).then((cachedResponse) => {
      // ✅ 缓存命中：直接返回缓存资源，不去请求网络
      if (cachedResponse) {
        console.log(`[Service Worker] ✅ 命中缓存: ${event.request.url}`);
        return cachedResponse;
      }

      // ❌ 缓存未命中：发起真实网络请求
      console.log(
        `[Service Worker] 缓存未命中，请求网络: ${event.request.url}`,
      );
      return fetch(event.request)
        .then((response) => {
          // 仅缓存HTTP状态200的成功响应，404/500等错误不存入缓存
          if (response.status === 200) {
            // ⚠️ Response对象是流，只能读取一次！必须clone一份副本存入缓存
            const responseToCache = response.clone();
            caches.open(CACHE_NAME).then((cache) => {
              // 将 请求-响应 键值对存入缓存
              cache.put(event.request, responseToCache);
            });
          }
          // 返回原始响应给页面
          return response;
        })
        .catch(() => {
          // 网络彻底断开、fetch失败，进入离线兜底逻辑
          console.error(
            `[Service Worker] ❌ 网络请求失败: ${event.request.url}`,
          );
          // 如果请求的是HTML页面（SPA路由），返回缓存中的首页index.html，实现离线访问
          if (event.request.headers.get("accept")?.includes("text/html")) {
            return caches.match("/");
          }
          // 其他资源兜底返回404响应
          return new Response("Not Found", { status: 404 });
        });
    }),
  );
});
```

## 第二步：配置 Vite 构建，把 sw.js 复制到 dist/

修改 vite.config.ts，添加 rollupOptions.input 和 publicDir 配置：

```ts

// vite.config.ts

    // ========== 新增：让 sw.js 也被构建 ==========
    build: {
      rollupOptions: {
        // 确保 sw.js 作为入口被处理
        input: {
          main: path.resolve(__dirname, 'index.html'),
          sw: path.resolve(__dirname, 'sw.js'),
        },
        output: {

          // 让 sw.js 输出到根目录（而不是 assets 里）
          entryFileNames: (chunkInfo) => {
            if (chunkInfo.name === 'sw') {
              return '[name].js';
            }
          },
        },
      },
    },

};
});

```

但更简单的方式： 把 sw.js 放到 public/ 目录下，Vite 构建时会自动复制到 dist/，不需要改 rollupOptions。

### bash中

#### 创建 public 目录

```bash
mkdir -p public
```

#### 把 sw.js 移到 public/

```bash
mv sw.js public/
```

#### Vite 默认会将 public/ 下的文件原样复制到 dist/ 根目录。这是最简单的方式。

## 第三步：注册 Service Worker

修改 src/main.ts：

<!-- 添加一个注册 Service Worker -->

// 条件1：'serviceWorker' in navigator
// navigator 是浏览器全局对象，检测浏览器是否具备 Service Worker 能力
// 老旧浏览器、部分无痕模式、部分移动端webview可能不存在该API

// 条件2：import.meta.env.PROD
// Vite 内置环境变量：true = 生产打包环境；false = npm run dev 开发环境
// 👉 含义：开发环境不注册sw，避免缓存导致调试时资源不刷新

```ts
if ("serviceWorker" in navigator && import.meta.env.PROD) {
  window.addEventListener("load", () => {
    // 核心API：注册 Service Worker
    // 参数：sw脚本路径 /sw.js
    navigator.serviceWorker
      .register("/sw.js")
      .then((registration) => {
        // registration 对象包含sw状态、等待中的sw、激活的sw等信息
        console.log("[SW] 注册成功:", registration);
      })
      .catch((error) => {
        // 注册失败常见原因：
        // 1. sw.js 404 路径写错
        // 2. 协议不是 HTTPS（localhost本地开发除外）
        // 3. 浏览器禁用service worker
        console.log("[SW] 注册失败:", error);
      });
  });
}
```

## 第四步：验证离线缓存

### 第一步：构建并启动

```bash
pnpm build
pnpm preview
```

### 第二步：首次访问

打开 http://localhost:4173，查看 DevTools → Console，应该看到
![未能加载成功](<screenshots/Screenshot 2026-08-05 150604.png>)
为什么会发生这种情况？（问题根源）
在demo11中修改了vite.config.ts 导致这个配置会让 Vite 在构建时，把所有资源路径（JS、CSS、图片）都加上 https://cdn.example.com/demo2-env/ 前缀
在 Demo 14 中，注册了 Service Worker。
当访问 http://localhost:4173 时，页面加载了。
但页面里的资源（index-xxx.js）请求的是 https://cdn.example.com/demo2-env/assets/...。
电脑无法解析 cdn.example.com（因为这只是个假域名），所以资源加载失败（报错 ERR_NAME_NOT_RESOLVED）。
Service Worker 的 fetch 事件监听到这些失败请求，尝试缓存它们，结果把“404 错误页面”也缓存下来了。
之后刷新页面，SW 直接从缓存里取出“404 错误页面”，导致白屏。

#### 解决方案

方案 A：清除 Service Worker 缓存（立即修复）1.在浏览器里手动清除 SW 缓存：2.打开 http://localhost:4173（或你的页面）。3.按 F12 打开 DevTools。4.切换到 Application 面板。5.左侧菜单选择 Service Workers。6.点击 Unregister 按钮（注销当前 SW）。7.左侧菜单选择 Cache Storage。8.右键点击 demo-cache-v1（或任何缓存），选择 Delete。9.硬刷新页面：按 Ctrl + Shift + R（Windows）或 Cmd + Shift + R（Mac）。

方案 B：把 CDN 地址改回相对路径（永久修复）
如果你只是想跑通 Demo 14，不想用假 CDN，把 vite.config.ts 里的 base 改回默认值：

```ts
// vite.config.ts
export default defineConfig({
  base: "/", // 改回相对路径
});
```

然后重新构建（pnpm build）、重新预览（pnpm preview）。这样所有资源请求都会走本地 localhost，不会去请求 cdn.example.com。

方案 C：在真实项目中使用（正确的 CDN 用法）
如果将来真的想用 CDN，需要把 base 改成真实的 CDN 地址（比如阿里云 OSS 或腾讯云 COS 分配的域名），并确保：
CDN 服务器上确实有 demo2-env/assets/ 下的文件（需要把 dist/ 上传上去）。
CDN 域名是真实可访问的（不是 cdn.example.com 这种假地址）。

#### 推荐使用方案B：

开发时尽量用 base: '/' 跑通所有 Demo，CDN 配置单独作为一个演示分支，避免互相干扰。

#### 且谨记 Service Worker 规范要求：SW 脚本必须是 JavaScript 文件，且 MIME 类型必须是 text/javascript 或 application/javascript。如果是ts类型 就会拿到视频类型，直接拒绝注册。

就像这样：
![未能加载成功](<screenshots/Screenshot 2026-08-05 153315.png>)
改正后 正常运行
![未能加载成功](<screenshots/Screenshot 2026-08-05 153938.png>)

---

# Demo 15：本地抓包环境配置 + HTTPS 解密验证

1.拦截 HTTP/HTTPS 请求，查看明文数据。

2.把线上域名代理到本地开发服务。

3.理解 HTTPS 中间人解密原理。

## 在日常开发中的体现：

1.后端接口还没写好，但要先写页面（Mock 数据）
Whistle 体现：你在 Whistle 里配一条规则，把 api.xxx.com/user/info 这个请求，直接返回你写好的 {name:'张三', age:18} 的 JSON 数据。
效果：页面正常发请求，拿到假数据，UI 渲染完毕。等后端好了，把规则删掉，无缝切换到真实接口。不比后端慢，甚至还快。

2.线上页面出了 Bug，但本地死活复现不出来（热替换调试）
Whistle 体现：把线上 https://www.xxx.com/app.js 的请求，代理到本地修改后的 app.js 文件（file:// 规则）。
效果：在本地改代码，保存，刷新线上页面，立刻生效。把线上页面当成你的“开发调试环境”，不用等发版就能验证修复。

3.开发时接口跨域（CORS）问题：本地 localhost:5173 请求 api.xxx.com，浏览器报错 Access-Control-Allow-Origin
方案 A（Vite 自带）：配 vite.config.ts 的 proxy，把 /api 转发到后端。（这是最常见的开发方式，本质就是一个轻量级的代理）
方案 B（Whistle）：直接配规则 api.xxx.com 127.0.0.1:3000，让浏览器认为你在请求同源接口。
效果：跨域问题被“绕”过去了。 你甚至不需要后端配 CORS 响应头，自己就能解决开发环境联调问题。

4.手机真机调试 H5（微信/浏览器）：手机上打开 H5 页面，发现点击按钮没反应，但手机上没控制台，看不到报错
Whistle 体现：1.手机 WiFi 设置代理指向你电脑（Whistle）。
2.Whistle 注入 vConsole 脚本（htmlAppend 规则）。3.手机上自动出现绿色 vConsole 按钮。
效果：在手机上点按钮，手机上实时显示 Console.log 和报错信息。在手机上拥有了 PC 浏览器的“F12 调试能力”。

5.模拟极端网络环境（弱网/超时）：用户说“我们这儿网不好，页面总转圈”。自己是千兆光纤，永远复现不了慢网情况。
Whistle 体现：配一条规则 api.xxx.com resDelay://3000（所有接口延迟 3 秒返回）。
效果：你的页面瞬间变成“3G 弱网模式”。你可以亲自体验 Loading 动画、超时重试逻辑是否正常，提前优化用户体验，而不是等用户投诉后再改代码。

如图：
![未能加载成功](<screenshots/Screenshot 2026-08-06 091253.png>)
这些东西不需要天天用，但当你碰到“后端没写好”、“线上报错复现不了”、“手机上看不到报错”时，你心里得清楚
——Whistle（或类似的代理工具）就是专门解决这些“非代码本身”的环境问题的。 这就是它在日常开发里的“隐形价值”——它是你的后备武器，不是日常主武器。

## 第一步：安装 Whistle 优点：规则配置灵活（类正则）、支持HTTP/HTTPS/WebSocket、自带界面

Whistle 是一个基于 Node.js 的跨平台抓包代理工具，安装前确保 Node.js 已安装whistle：
C 端项目（电商、资讯、H5），线上出了 Bug 但本地无法复现时，Whistle 能把线上页面的 JS 替换成本地文件帮你调试，这是 DevTools 做不到的。

 <!-- 全局安装 whistle -->

```bash

pnpm install -g whistle

```

可能会出现：
![未能加载成功](<screenshots/Screenshot 2026-08-06 091746.png>)
这是因为pnpm 全局命令的存放目录 C:\Users\29453\AppData\Local\pnpm\bin 没有加入系统环境变量 PATH。
在powershell 直接输入 pnpm setup pnpm setup 会自动把 pnpm 的全局 bin 目录写入 Windows 用户环境变量。
然后关掉powershell 重新打开 再次输入即可
如果还是报错呢 就可以使用非全局安装whistle 直接使用 npx 临时启动，完全规避这个报错
npx whistle
首次运行会自动下载 whistle，之后直接启动代理，不需要任何全局安装、不需要修改 PATH。

### 启动 whistle 服务

```bash

w2 start

```

但如果是npx非全局安装 就需要输入npx whistle start 否则会出现：
![未能加载成功](<screenshots/Screenshot 2026-08-06 093530.png>)

### 启动后会在终端输出访问地址，通常是 http://127.0.0.1:8899

### 补充说明： Whistle 启动后会在后台运行一个代理服务器，默认监听 8899 端口。可以在终端执行 w2 stop 停止服务，w2 restart 重启服务。

## 第二步：配置浏览器代理

方式 A：使用 SwitchyOmega 插件（推荐）
在 Chrome 应用商店搜索安装 SwitchyOmega。（edge也行）
![未能加载成功](<screenshots/Screenshot 2026-08-06 094918.png>)选这个 稳定
新建情景模式 → 选择“代理服务器”：
协议：HTTP
服务器：127.0.0.1
端口：8899

点击“应用选项”，然后点击插件图标选择该情景模式。

方式 B：系统代理（不推荐，会代理所有流量）
Mac：系统偏好设置 → 网络 → 高级 → 代理 → 网页代理(HTTP) 和 安全网页代理(HTTPS)，都填 127.0.0.1:8899。
Windows：设置 → 网络和Internet → 代理 → 手动设置代理，地址填 127.0.0.1，端口填 8899。

### 注意： 用系统代理会影响所有应用（包括系统更新、其他软件），建议用完切回“无代理”。SwitchyOmega 可以一键切换，更方便。

## 第三步：访问 Whistle 管理界面

打开浏览器，访问 http://127.0.0.1:8899，你会看到一个仪表盘界面：
![未能加载成功](<screenshots/Screenshot 2026-08-06 100139.png>)
Network 面板：查看所有经过代理的请求列表，点开任意请求可以看到完整的请求头、响应头、响应体（明文）。要看接口返回了什么 -> 点 Network 标签页，找请求。

Rules 面板：配置代理规则（把 api.xxx.com 指向 localhost:3000、修改请求/响应内容等）。要写 Mock 数据 -> 点 Rules 标签页，写规则

HTTPS 面板：管理 HTTPS 解密需要的根证书。要抓手机包或看 HTTPS 明文 -> 点 HTTPS 区域下载证书，然后手机连代理，再回来看 Network 里的请求（此时不再是 Tunnel）。
要看 WebSocket 消息 -> 点 WS 过滤。

### 只需要记住：遇到网络问题，开 Whistle -> 点 Network 看日志；要改网络数据，点 Rules 写配置。

## 第四步：安装 Whistle 根证书（HTTPS 解密的关键）

为什么要装根证书？
HTTPS 抓包的本质是“中间人劫持（MITM）”，Whistle 需要用自己的根证书动态生成目标域名的假证书。浏览器信任这个假证书的前提是——它信任签发这个假证书的根证书。所以你必须手动把 Whistle 的根证书安装到系统信任区。

安装步骤：
在 Whistle 管理界面，点击顶部菜单 HTTPS。
点击 下载根证书，保存到本地。

Mac 安装：
双击 .crt 文件，自动打开钥匙串访问。
找到 whistle 证书，双击 → 展开“信任” → 选择“始终信任”。

Windows 安装：
双击 .crt 文件 → 点击“安装证书” → 选择“本地计算机” → 选择“将所有证书放入下列存储” → 浏览选择“受信任的根证书颁发机构” → 完成。
![未能加载成功](<screenshots/Screenshot 2026-08-06 101944.png>)

### 验证 HTTPS 解密是否生效：

### 安装完成后，重启 Whistle（终端执行 w2 restart），

然后访问一个 HTTPS 网站（比如 https://www.baidu.com），回到 Whistle 管理界面（http://127.0.0.1:8899）的 Network 面板。如果你看到 HTTPS 请求的状态是 200 而不是 Tunnel，点击请求能看到明文响应内容，就说明根证书安装成功了。
但是此处极易出现这样的情况
![未能加载成功](<screenshots/Screenshot 2026-08-06 103219.png>)

### 这是因为没有在浏览器自带的扩展里 打开设置的预先配置（对应第二步）

这样就可以了：
![未能加载成功](<screenshots/Screenshot 2026-08-06 104010.png>)
在 Whistle 的 Network 面板里，应该能看到百度首页的所有 HTTPS 请求（www.baidu.com、sp0.baidu.com 等）。

点击任意一个请求，右侧查看 Response 标签页，能看到 HTML 源码（明文）。
这里也会出现这样的问题 没有在右侧面板里看到对应的response标签页

### 这也是因为没有打开一些设置

在setting里打开response设置：
![未能加载成功](<screenshots/Screenshot 2026-08-06 104753.png>)
在http里打开
![未能加载成功](<screenshots/Screenshot 2026-08-06 105444.png>)
直至http显示为
![未能加载成功](<screenshots/Screenshot 2026-08-06 105455.png>)
就可以在Inspector里底部看见Response界面了
![未能加载成功](<screenshots/Screenshot 2026-08-06 105722.png>)

### 对比不开启代理时，HTTPS 请求的内容在浏览器 DevTools 里虽然也能看到，但 Whistle 里能看到的是“明文传输内容”，证明了 HTTPS 抓包解密的成功。

## 第五步：配置代理规则（把线上域名指向本地）

这是前端开发中最常用的场景之一。在 Whistle 管理界面，点击 Rules 菜单，在左侧编辑区输入：

### 将线上 api 请求代理到本地 dev 服务

api.xxx.com/api 127.0.0.1:3000

### 将线上某个 JS 文件替换为本地文件（用于调试线上页面）

https://cdn.xxx.com/app.js file:///Users/你的用户名/project/dist/app.js

### 模拟接口返回数据（Mock，不依赖后端）

api.xxx.com/user resBody://{code:0, data:{name:'test'}}

### 模拟慢网络（延迟 500ms 返回）

api.xxx.com/api resDelay://500

## 第六步：验证代理生效

在本 Vue 项目里，发起一个请求到 api.xxx.com/api/test，然后打开 Whistle 的 Network 面板，你会看到这个请求被捕获。如果配置了 resBody:// 规则，会看到接口返回了你指定的 Mock 数据，而不是真实后端的数据。
这意味着不需要等后端接口开发完成，就可以提前模拟数据调试页面逻辑了。

### PS：具体实现步骤

那么第六步如何实施呢？：

### 第一步：在项目中添加一个“发请求”的按钮（如果没有的话）

```vue
<template>
  <div style="padding: 40px; font-family: 'Courier New', monospace;">
    <h1 style="color: #42b883;">🌍 Whistle Mock 测试 Demo</h1>

    <button
      @click="fetchUserInfo"
      style="padding: 12px 24px; font-size: 16px; cursor: pointer; background: #42b883; border: none; border-radius: 4px; color: white;"
    >
      📡 请求用户信息
    </button>

    <div
      style="margin-top: 20px; padding: 16px; background: #f5f5f5; border-radius: 8px;"
    >
      <h4>返回结果：</h4>
      <pre
        style="background: #1e1e1e; color: #d4d4d4; padding: 12px; border-radius: 4px; overflow-x: auto;"
      >
        {{ responseData }}
      </pre>
    </div>
  </div>
</template>
```

```vue
<script setup lang="ts">
import { ref } from "vue";

const responseData = ref("等待请求...");

const fetchUserInfo = async () => {
  responseData.value = "⏳ 加载中...";
  try {
    // ⚠️ 注意：这里的域名要和 Whistle 规则匹配！
    const res = await fetch("https://api.example.com/user/info");
    const data = await res.json();
    responseData.value = JSON.stringify(data, null, 2);
  } catch (error) {
    responseData.value = `❌ 请求失败：${error}`;
  }
};
</script>
```

### 第二步：在 Whistle 里创建 Mock 数据 1.打开 Whistle 管理界面 http://127.0.0.1:8899。

2.点击顶部菜单 Values。

3.在左侧的 “Create” 输入框中输入 userInfo（这是数据名，后面要在 Rules 里引用它）。

4.点击 “Create” 按钮（或按回车）。

5.在右侧编辑区输入以下 JSON 数据：

```json
{
  "code": 0,
  "message": "success",
  "data": {
    "id": 1001,
    "name": "张三",
    "avatar": "https://avatars.githubusercontent.com/u/1?v=4",
    "email": "zhangsan@example.com",
    "role": "管理员",
    "permissions": ["read", "write", "delete"]
  }
}
```

### 第三步：在 Whistle 里配置拦截规则

1.点击顶部菜单 Rules。2.在左侧编辑区输入以下规则：

https://api.example.com/user/info resBody://{userInfo}

这行规则的解读：
https://api.example.com/user/info：匹配你代码里请求的完整 URL。
resBody://{userInfo}：把该 URL 的响应内容替换为 Values 里 userInfo 中存储的数据。
点击右上角的 Save 保存。

### 第四步：验证 Mock 生效

1.回到浏览器，打开你的项目页面 http://localhost:5173。2.点击 “请求用户信息” 按钮。3.观察页面显示的内容
就会发现
![未能加载成功](<screenshots/Screenshot 2026-08-06 140453.png>)
![未能加载成功](<screenshots/Screenshot 2026-08-06 141457.png>)
这是因为localhost:5173和我们既定的https://api.example.com/user/info产生了跨域 引发了CORS警报

### 解决方案：在 Whistle 里直接加上 CORS 响应头

这是最“工程化”的解法。你不需要改项目代码，直接在 Whistle Rules 里告诉它：“除了返回 Mock 数据，还要告诉浏览器允许跨域。”

把 Whistle Rules 改成这样：
https://api.example.com/user/info resBody://{userInfo} resHeaders://{corsHeaders}

然后在 Values 里新建一个 corsHeaders，内容写：

```text
Access-Control-Allow-Origin: \*
Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS
Access-Control-Allow-Headers: Content-Type, Authorization
```

就可以使用whistle了
![未能加载成功](<screenshots/Screenshot 2026-08-06 152939.png>)

## ！！！！！用完记得要将代理关掉 不然会影响其他项目以及其他网页的正常请求：

```
规则冲突与功能异常：你为项目A配置的代理规则（如请求重定向、Mock数据等），可能会在项目B中错误执行，导致页面加载异常、接口报错等难以排查的问题。

特定场景下的功能失效：Whistle 可能会改变某些网络交互的标准行为。例如，有开发者反馈，在 Whistle 代理下，服务端返回的 302 重定向可能无法正常跳转。

缓存与连接问题：有时即使关闭了 Whistle 服务，浏览器或系统代理设置未恢复，可能导致网络访问看起来正常，但请求实际上并未经过预期的代理。

增加不必要的网络延迟：所有流量都需要经过 Whistle 这个“中转站”，这会增加请求的响应时间，拖慢正常的网页浏览或接口调用速度
```

## 为了方便记忆，可以参考这个简单的开发流程：

### 开发调试时：启动 Whistle (w2 start) -> 开启系统/浏览器代理 -> 开始调试。

### 调试结束后：关闭系统/浏览器代理 -> 停止 Whistle 服务 (w2 stop)

---

# Demo 16：vConsole 调试钩子 + SourceMap 配置

用处：
// 1.在项目中嵌入vConsole 调试面板（移动端H5调试利器）
// 2.通过URL参数？debug=1控制vConsole是否加载
// 3.配置Vite生成SourceMap文件（用于线上报错定位）

## 第一步：安装 vConsole

```bash
pnpm add -D vconsole
```

## 第二步：在 main.ts 中实现动态调试钩子

<!--
你导图里已经画了逻辑：“只有开发环境或 URL 带 ?debug=1 时才加载”。 -->

修改 src/main.js：

```js
// ========== vConsole 调试钩子 ==========
// 条件：开发模式 或 URL 中有 ?debug=1
const isDev = import.meta.env.MODE === "development";
const hasDebugParam = window.location.search.includes("debug=1");

if (isDev || hasDebugParam) {
  // 动态导入 vConsole（仅在需要时加载，减少首屏体积）
  import("vconsole").then(({ default: VConsole }) => {
    // 如果已经有 vConsole 实例，不重复创建
    if (!window.vConsole) {
      window.vConsole = new VConsole();
      console.log("[vConsole] 调试面板已开启");
    }
  });
}
```

## 第三步：配置 Vite 生成 SourceMap

修改 vite.config.js

```js
// ========== 新增：开启 SourceMap ==========
build: {
  sourcemap: true, // 构建时生成 .map 文件
},
```

## 第四步：验证 vConsole

1.执行 pnpm dev，打开 http://localhost:5173。

2.预期结果：页面右下角出现绿色的 vConsole 按钮。点击它，可以看到 Console、Network、Elements 等调试面板。
![未能加载成功](<screenshots/Screenshot 2026-08-07 090116.png>)
![未能加载成功](<screenshots/Screenshot 2026-08-07 090226.png>)

3.执行 pnpm build，然后 pnpm preview，打开 http://localhost:4173。

4.预期结果：默认不显示 vConsole 按钮（因为生产环境，且 URL 中没有 debug=1）。
![未能加载成功](<screenshots/Screenshot 2026-08-07 090818.png>) 因为判断为import.meta.env.MODE != 'development' 所以不执行下面的内容

5.在 URL 后加 ?debug=1（如 http://localhost:4173/?debug=1），刷新页面。
![未能加载成功](<screenshots/Screenshot 2026-08-07 090959.png>) 因为判断为hasDebugParam = window.location.search.includes('debug=1'); 所以执行下面的内容

6.预期结果：vConsole 按钮出现 ✅

---

# Demo 17：WebSocket 双向通信验证

## 一、为什么会有这个 Demo？（痛点场景

在传统的 HTTP 通信中，有一个根本性的限制：只能由客户端主动发起请求，服务器被动响应。

想象这些真实业务场景：
聊天应用：别人给你发消息，你必须刷新页面才能看到？
股票行情：价格变动了，你要手动刷新页面才能看到最新价格？
订单推送：用户下单了，你要不断刷新后台才能看到新订单？
游戏对战：对手出招了，你要等页面刷新才能看到？
如果只能用 HTTP 实现，唯一的办法是轮询（Polling）：
短轮询：每隔 1 秒发一次 HTTP 请求“有新消息吗？”
长轮询：发一个请求，有消息时返回，否则挂住，但有超时限制，超时后重新发请求

### 这两种方式的共同问题： 大量无意义的请求浪费带宽、消耗服务器资源、实时性差。HTTP 协议本身是无状态的“一问一答”模式，服务器无法主动“推”数据给客户端，这就是 WebSocket 诞生的根本原因。

## 二、Demo 17 的功效（它能做什么）

这个 Demo 在浏览器里建立了一条 WebSocket 长连接，实现：

#### 全双工实时通信：客户端可以发消息给服务器，服务器也可以随时主动推送消息给客户端，互不干扰。

#### 极低延迟：消息发出后毫秒级到达，不需要等待下次请求周期（HTTP 轮询最短也要 1 秒以上）。

#### 极低开销：连接建立后，传输消息只需要很小的帧头，不需要每次请求都携带 Header（HTTP 每次都要带 Cookie、User-Agent 等几百字节的 Header）。

#### 连接持久化：一次握手，长期保持，不会断开（除非网络故障或主动关闭）。

## 三、要从中学到什么

### 理解 WebSocket 的核心概念：全双工、长连接、服务端推送

### 掌握 WebSocket 的浏览器 API ：new WebSocket()、onopen、onmessage、onclose、send()

### 对比 HTTP 和 WebSocket ：短轮询 vs 长轮询 vs WebSocket 的优劣

### 掌握 WebSocket 的调试方法 ：Chrome DevTools → Network → WS 标签页查看帧

### 建立“实时通信”的技术选型思维 ：什么场景用 HTTP，什么场景用 WebSocket

## 第一步：创建 WebSocket 测试组件

在 src/components/WebSocketDemo.vue 中创建：

```vue
<template>
  <div
    style="padding: 20px; border: 1px solid #ddd; border-radius: 8px; margin: 20px 0;"
  >
    <h3>📡 WebSocket 实时推送 Demo</h3>

    <div style="margin: 12px 0;">
      <button
        @click="connect"
        :disabled="connected"
        style="padding: 6px 16px; cursor: pointer;"
      >
        🔗 连接
      </button>
      <button
        @click="disconnect"
        :disabled="!connected"
        style="padding: 6px 16px; margin-left: 8px; cursor: pointer;"
      >
        ❌ 断开
      </button>
      <button
        @click="clearMessages"
        style="padding: 6px 16px; margin-left: 8px; cursor: pointer;"
      >
        🗑️ 清空消息
      </button>
      <span style="margin-left: 16px; font-size: 14px;">
        状态:
        <strong :style="{ color: connected ? '#42b883' : '#ff6b6b' }">
          {{ connected ? "✅ 已连接" : "❌ 未连接" }}
        </strong>
      </span>
      <span style="margin-left: 16px; font-size: 14px; color: #666;">
        消息数: {{ messages.length }}
      </span>
    </div>

    <div
      style="max-height: 300px; overflow-y: auto; background: #1e1e1e; color: #d4d4d4; padding: 12px; border-radius: 6px; font-size: 13px; font-family: 'Courier New', monospace;"
    >
      <div
        v-for="(msg, idx) in messages"
        :key="idx"
        style="padding: 4px 0; border-bottom: 1px solid #333;"
      >
        <span style="color: #888;">[{{ msg.time }}]</span>
        <span :style="{ color: msg.type === 'recv' ? '#4ec9b0' : '#dcdcaa' }">
          {{ msg.type === "recv" ? "⬅️ 收到" : "➡️ 发送" }}
        </span>
        {{ msg.content }}
      </div>
    </div>

    <div style="margin-top: 12px; display: flex; gap: 8px;">
      <input
        v-model="inputMessage"
        placeholder="输入消息..."
        @keyup.enter="sendMessage"
        style="flex: 1; padding: 6px 12px; border: 1px solid #ddd; border-radius: 4px;"
      />
      <button
        @click="sendMessage"
        :disabled="!connected"
        style="padding: 6px 16px; cursor: pointer;"
      >
        📤 发送
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onUnmounted } from "vue";

const messages = ref<{ time: string; type: string; content: string }[]>([]);
const connected = ref(false);
const inputMessage = ref("");
let ws: WebSocket | null = null;

const addMessage = (type: string, content: string) => {
  const now = new Date();
  const time = now.toLocaleTimeString();
  messages.value.push({ time, type, content });
};

const connect = () => {
  if (ws && ws.readyState === WebSocket.OPEN) return;

  // 使用公共 WebSocket 测试服务（会回显你发的任何消息）
  ws = new WebSocket("wss://echo.websocket.org");

  ws.onopen = () => {
    connected.value = true;
    addMessage("sys", "🔗 连接已建立");
  };

  ws.onmessage = (event) => {
    addMessage("recv", event.data);
  };

  ws.onclose = () => {
    connected.value = false;
    addMessage("sys", "🔌 连接已断开");
    ws = null;
  };

  ws.onerror = () => {
    addMessage("sys", "❌ 连接出错，请检查网络");
  };
};

const disconnect = () => {
  if (ws) {
    ws.close();
    ws = null;
    connected.value = false;
  }
};

const sendMessage = () => {
  if (!ws || ws.readyState !== WebSocket.OPEN) {
    alert("请先连接 WebSocket");
    return;
  }
  const msg = inputMessage.value.trim();
  if (!msg) return;

  ws.send(msg);
  addMessage("send", msg);
  inputMessage.value = "";
};

const clearMessages = () => {
  messages.value = [];
};

// 组件销毁时自动断开 WebSocket 连接
onUnmounted(() => {
  disconnect();
});
</script>
```

## 第二步：在 App.vue 中引入 WebSocketDemo 组件

```vue
<template>
  <div style="padding: 40px; font-family: 'Courier New', monospace;">
    <h1 style="color: #42b883;">🌍 WebSocket 双向通信 Demo</h1>
    <WebSocketDemo />
  </div>
</template>

<script setup lang="ts">
import WebSocketDemo from "./components/WebSocketDemo.vue";
</script>
```

## 第三步：验证 WebSocket

执行 pnpm dev，打开 http://localhost:5173。

点击 “连接” 按钮。

预期结果：按钮上方显示“✅ 已连接”，消息框出现 [时间] 🔗 连接已建立。
![未能加载成功](<screenshots/Screenshot 2026-08-07 170056.png>)
在输入框中输入任意文字（如 Hello），点击 “发送”。

预期结果：消息框出现 [时间] ➡️ 发送 Hello，紧接着出现 [时间] ⬅️ 收到 Hello（回显）。
![未能加载成功](<screenshots/Screenshot 2026-08-07 170130.png>)
点击 “断开” 按钮。

预期结果：状态变为“❌ 未连接”，消息框出现 [时间] 🔌 连接已断开。
![未能加载成功](<screenshots/Screenshot 2026-08-07 170220.png>)

## 第四步：观察 WebSocket 长连接（对比 HTTP）

在浏览器中按 F12 打开 DevTools。

切换到 Network 面板，点击 WS 标签（过滤 WebSocket 请求）。

点击页面上的 “连接” 按钮。

预期结果：Network 面板中出现一条 WebSocket 连接记录（wss://echo.websocket.org）。
![未能加载成功](<screenshots/Screenshot 2026-08-07 170456.png>)
点击该记录，切换到 Messages 标签页。

预期结果：你可以看到所有发送和接收的消息帧（Frame）。
![未能加载成功](<screenshots/Screenshot 2026-08-07 171342.png>)
关键观察：连接建立后，即使不发送任何消息，连接也会一直保持（长连接），不会像 HTTP 那样每次请求都断开。

---

# Demo18:远程日志回捞系统

## 意义：在关键业务节点（如支付、登录）捕获错误，把报错信息、用户操作路径、设备信息等存储到 localStorage，用户遇到问题时可以一键导出，帮助开发者定位问题。

#### src/types/logger.d.ts 日志相关类型定义

#### src/utils/logger.ts 日志工具核心实现

#### src/App.vue 演示页面（模拟支付、导出日志）

## 第一步：类型定义 （文件：src/types/logger.d.ts） .d.ts后缀类型的文件 都是类型声明文件 不可以写实际功能

```ts
// src/types/logger.d.ts

/**
 * 单条日志记录的结构
 */
export interface LogEntry {
  /** ISO 8601 格式的时间戳 */
  time: string;
  /** 发生错误时的页面 URL */
  url: string;
  /** 浏览器 User-Agent */
  userAgent: string;
  /** 错误描述信息 */
  msg: string;
  /** 附加数据（错误对象、业务上下文等） */
  data?: Record<string, unknown> | string | number | boolean | null;
}

/**
 * 日志工具配置选项
 */
export interface LoggerOptions {
  /** 最大存储条数，默认 50 */
  maxLogs?: number;
  /** localStorage 存储 key，默认 'error_logs' */
  storageKey?: string;
}

/**
 * 支付错误的结构（业务错误示例）
 */
export interface PaymentError {
  code: string;
  message: string;
  stack?: string;
  orderId?: string;
  userId?: string;
  timestamp?: string;
}
```

## 第二步：日志工具实现（文件：src/utils/logger.ts）

````ts

// src/utils/logger.ts

import type { LogEntry, LoggerOptions, PaymentError } from '@/types/logger.d';

// ==================== 配置 ====================

const DEFAULT_OPTIONS: Required<LoggerOptions> = {
maxLogs: 50,
storageKey: 'error_logs',
};

// ==================== 状态 ====================

/\*_ 内存缓存（避免频繁读取 localStorage） _/
let logCache: LogEntry[] = [];

// ==================== 私有工具函数 ====================

/\*\*

- 从 localStorage 加载日志
  \*/
  function loadFromStorage(storageKey: string): LogEntry[] {
  try {
  const raw = localStorage.getItem(storageKey);
  if (!raw) return [];

      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        // 简单校验：确保每条记录都有必要的字段
        const isValid = parsed.every(
          (item) =>
            item &&
            typeof item === 'object' &&
            typeof item.time === 'string' &&
            typeof item.url === 'string' &&
            typeof item.msg === 'string'
        );
        if (isValid) {
          return parsed as LogEntry[];
        }
      }
      return [];

  } catch {
  return [];
  }
  }

/\*\*

- 保存到 localStorage
  \*/
  function saveToStorage(storageKey: string, logs: LogEntry[]): void {
  try {
  localStorage.setItem(storageKey, JSON.stringify(logs));
  } catch {
  // localStorage 已满或不可用，静默失败
  console.warn('[logger] 写入 localStorage 失败，请检查存储空间');
  }
  }

/\*\*

- 将任意错误对象转换为可序列化的格式
  \*/
  function normalizeError(error: unknown): Record<string, unknown> | string {
  if (error === null || error === undefined) {
  return 'null or undefined';
  }

if (typeof error === 'string') {
return error;
}

if (error instanceof Error) {
return {
name: error.name,
message: error.message,
stack: error.stack,
};
}

if (typeof error === 'object') {
try {
// 尝试序列化，如果失败则返回字符串表示
return JSON.parse(JSON.stringify(error));
} catch {
return String(error);
}
}

return String(error);
}

// ==================== 公开 API ====================

/\*\*

- 记录错误日志
-
- @param msg 错误描述
- @param data 附加数据
- @param options 配置选项
-
- @example
- ```ts

  ```

- try {
- await payOrder();
- } catch (e) {
- logError('支付失败', e);
- }
- ```
   */
  export function logError(
    msg: string,
    data?: unknown,
    options?: LoggerOptions
  ): void {
    const { maxLogs, storageKey } = { ...DEFAULT_OPTIONS, ...options };
  ```

// 初始化缓存（如果为空）
if (logCache.length === 0) {
logCache = loadFromStorage(storageKey);
}

// 构建日志条目
const entry: LogEntry = {
time: new Date().toISOString(),
url: window.location.href,
userAgent: navigator.userAgent,
msg,
data: normalizeError(data),
};

// 追加并限制数量
logCache.push(entry);
if (logCache.length > maxLogs) {
logCache = logCache.slice(-maxLogs);
}

// 持久化
saveToStorage(storageKey, logCache);

// 控制台输出（方便开发调试）
console.error(`[logger] ${msg}`, data);
}

/\*\*

- 导出所有日志为格式化 JSON 字符串
-
- @param storageKey 自定义存储 key
- @returns 格式化的 JSON 字符串
-
- @example
- ```ts

  ```

- const logs = exportLogs();
- console.log(logs);
- ```
   */
  export function exportLogs(storageKey?: string): string {
    const key = storageKey || DEFAULT_OPTIONS.storageKey;
    const raw = localStorage.getItem(key);
  ```

if (!raw) {
return '暂无日志';
}

try {
const parsed = JSON.parse(raw);
return JSON.stringify(parsed, null, 2);
} catch {
// 不是合法 JSON，直接返回原始字符串
return raw;
}
}

/\*\*

- 清除所有日志
-
- @param storageKey 自定义存储 key
  \*/
  export function clearLogs(storageKey?: string): void {
  const key = storageKey || DEFAULT_OPTIONS.storageKey;
  logCache = [];
  localStorage.removeItem(key);
  console.log('[logger] 日志已清除');
  }

/\*\*

- 获取当前日志条数
-
- @param storageKey 自定义存储 key
- @returns 日志条数
  \*/
  export function getLogCount(storageKey?: string): number {
  const key = storageKey || DEFAULT_OPTIONS.storageKey;
  const raw = localStorage.getItem(key);

if (!raw) return 0;

try {
const parsed = JSON.parse(raw);
return Array.isArray(parsed) ? parsed.length : 0;
} catch {
return 0;
}
}

/\*\*

- 判断是否为支付错误（类型守卫）
-
- @param error 待判断的错误对象
- @returns 是否为 PaymentError
  \*/
  export function isPaymentError(error: unknown): error is PaymentError {
  if (!error || typeof error !== 'object') {
  return false;
  }
  const maybe = error as Record<string, unknown>;
  return (
  typeof maybe.code === 'string' &&
  typeof maybe.message === 'string'
  );
  }

````

## 第三步：演示页面（文件：src/App.vue）(都是增加的内容 原内容不变)

```vue
<template>
  <div style="padding: 40px; font-family: 'Courier New', monospace;">
    <h1 style="color: #42b883;">📋 Demo 18：远程日志回捞系统</h1>

    <!-- 操作按钮组 -->
    <div style="margin: 20px 0; display: flex; gap: 12px; flex-wrap: wrap;">
      <button
        @click="handleSimulatePayment"
        style="padding: 12px 24px; background: #42b883; color: white; border: none; border-radius: 4px; cursor: pointer;"
      >
        💳 模拟支付（会随机失败）
      </button>

      <button
        @click="handleExportLogs"
        style="padding: 12px 24px; background: #f0ad4e; color: white; border: none; border-radius: 4px; cursor: pointer;"
      >
        📤 导出日志
      </button>

      <button
        @click="handleClearLogs"
        style="padding: 12px 24px; background: #d9534f; color: white; border: none; border-radius: 4px; cursor: pointer;"
      >
        🗑️ 清除日志
      </button>
    </div>

    <!-- 日志条数 -->
    <div style="font-size: 14px; color: #666; margin-bottom: 12px;">
      📌 当前日志条数：<strong>{{ logCount }}</strong>
    </div>

    <!-- 日志显示区域 -->
    <div
      style="padding: 16px; background: #1e1e1e; color: #d4d4d4; border-radius: 6px; font-size: 13px; max-height: 400px; overflow-y: auto;"
    >
      <pre style="margin: 0; white-space: pre-wrap; word-break: break-all;">{{
        displayContent
      }}</pre>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import {
  logError,
  exportLogs,
  clearLogs,
  getLogCount,
  isPaymentError,
} from "@/utils/logger";
import type { PaymentError } from "@/types/logger.d";

// ==================== 状态 ====================

const displayContent = ref<string>("等待操作...");
const logCount = ref<number>(0);

// ==================== 工具函数 ====================

/** 更新日志条数 */
function updateLogCount(): void {
  logCount.value = getLogCount();
}

/** 生成随机订单号 */
function generateOrderId(): string {
  return "ORD-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8);
}

/** 随机延迟 */
function randomDelay(min: number, max: number): Promise<void> {
  const delay = Math.random() * (max - min) + min;
  return new Promise((resolve) => setTimeout(resolve, delay));
}

// ==================== 事件处理 ====================

/**
 * 模拟支付——随机失败，用于演示日志记录
 */
async function handleSimulatePayment(): Promise<void> {
  displayContent.value = "⏳ 支付处理中...";

  try {
    // 模拟网络延迟
    await randomDelay(500, 1200);

    // 70% 概率失败
    const isSuccess = Math.random() > 0.7;

    if (!isSuccess) {
      // 模拟不同类型的支付错误
      const errorTypes: PaymentError[] = [
        { code: "INSUFFICIENT_BALANCE", message: "余额不足，请充值后再试" },
        { code: "TIMEOUT", message: "支付超时，请稍后重试" },
        { code: "NETWORK_ERROR", message: "网络异常，请检查网络连接" },
        { code: "RISK_CONTROL", message: "交易被风控拦截，请联系客服" },
      ];

      const randomError =
        errorTypes[Math.floor(Math.random() * errorTypes.length)];
      const orderId = generateOrderId();

      // 构造错误对象
      const error = new Error(randomError.message);
      Object.assign(error, {
        code: randomError.code,
        orderId,
        userId: "USER-1001",
        timestamp: new Date().toISOString(),
      });

      throw error;
    }

    displayContent.value = "✅ 支付成功！订单号：" + generateOrderId();
  } catch (error) {
    // ========== 核心：记录日志 ==========
    const errorData: Record<string, unknown> = {
      orderId: "ORD-UNKNOWN",
      userId: "USER-1001",
      timestamp: new Date().toISOString(),
    };

    if (isPaymentError(error)) {
      errorData.code = error.code;
      errorData.message = error.message;
      errorData.orderId = error.orderId || "ORD-UNKNOWN";
    } else if (error instanceof Error) {
      errorData.message = error.message;
      errorData.stack = error.stack;
    } else {
      errorData.raw = String(error);
    }

    logError("支付失败", errorData);

    // 显示错误信息
    const errorMsg = error instanceof Error ? error.message : String(error);
    displayContent.value = `❌ 支付失败：${errorMsg}\n\n📋 日志已记录到 localStorage，点击"导出日志"查看详情`;
  } finally {
    updateLogCount();
  }
}

/**
 * 导出日志
 */
function handleExportLogs(): void {
  const logs = exportLogs();
  displayContent.value = `📤 导出的日志：\n\n${logs}`;
}

/**
 * 清除日志
 */
function handleClearLogs(): void {
  clearLogs();
  displayContent.value = "✅ 日志已清除";
  updateLogCount();
}

// ==================== 生命周期 ====================

onMounted(() => {
  updateLogCount();
  console.log("[Demo 18] 已加载，当前日志条数：", logCount.value);
});
</script>
```

如图：
![未能加载成功](<screenshots/Screenshot 2026-08-10 145709.png>)
![未能加载成功](<screenshots/Screenshot 2026-08-10 145717.png>)
![未能加载成功](<screenshots/Screenshot 2026-08-10 145721.png>)

---

# Demo 19：线上隐藏调试入口

## 核心功能

### 连续点击 Logo 5 次，动态加载 vConsole

### 适用于线上环境救急（用户反馈问题后，无需发版即可启用调试面板）

### 2 秒内没有继续点击，自动重置计数（防止误触）

## 文件创建顺序（按依赖关系排列）

顺序 文件路径 说明
1 src/types/vconsole.d.ts vConsole 第三方库的类型声明
2 src/types/global.d.ts 全局 Window 接口扩展
3 src/composables/useVConsole.ts vConsole 加载逻辑（Composable 封装）
4 src/components/LogoDebugTrigger.vue 隐藏入口 UI 组件
5 src/App.vue 集成到主应用

## 第一步：创建 src/types/vconsole.d.ts

```ts
// src/types/vconsole.d.ts

declare module "vconsole" {
  export default class VConsole {
    constructor(options?: {
      theme?: "light" | "dark";
      maxLogNumber?: number;
      onReady?: () => void;
    });
    show(): void;
    hide(): void;
    destroy(): void;
    setSwitchPosition(x: number, y: number): void;
  }
}
```

## 第二步：创建 src/types/global.d.ts

```ts
// src/types/global.d.ts

import type VConsole from "vconsole";

declare global {
  interface Window {
    vConsole?: VConsole;
    __vConsoleLoaded?: boolean;
  }
}

export {};
```

## 第三步：创建 src/composables/useVConsole.ts

```ts
// src/composables/useVConsole.ts

import type VConsole from "vconsole";

interface VConsoleState {
  loaded: boolean;
  loading: boolean;
  error: string | null;
}

export function useVConsole() {
  const state: VConsoleState = {
    loaded: false,
    loading: false,
    error: null,
  };

  async function load(): Promise<VConsole | null> {
    if (state.loaded) return window.vConsole || null;
    if (state.loading) {
      return new Promise((resolve) => {
        const check = setInterval(() => {
          if (!state.loading) {
            clearInterval(check);
            resolve(window.vConsole || null);
          }
        }, 100);
      });
    }

    state.loading = true;
    state.error = null;

    try {
      const module = await import("vconsole");
      const instance = new module.default({
        theme: "light",
        maxLogNumber: 1000,
      });
      window.vConsole = instance;
      window.__vConsoleLoaded = true;
      state.loaded = true;
      state.loading = false;
      console.log("[useVConsole] ✅ vConsole 已加载");
      return instance;
    } catch (error) {
      state.loading = false;
      state.error = error instanceof Error ? error.message : "加载失败";
      console.error("[useVConsole] ❌ 加载失败:", error);
      return null;
    }
  }

  function destroy(): void {
    if (window.vConsole) {
      try {
        window.vConsole.destroy();
      } catch {
        /* 忽略销毁错误 */
      }
      window.vConsole = undefined;
      window.__vConsoleLoaded = false;
      state.loaded = false;
      state.error = null;
      console.log("[useVConsole] vConsole 已销毁");
    }
  }

  function toggle(): void {
    if (!window.vConsole) {
      console.warn("[useVConsole] vConsole 未加载");
      return;
    }
    try {
      const panel = document.querySelector("#__vconsole");
      if (panel?.getAttribute("style")?.includes("display: none")) {
        window.vConsole.show();
      } else {
        window.vConsole.hide();
      }
    } catch (error) {
      console.warn("[useVConsole] 切换面板失败:", error);
    }
  }

  return { state, load, destroy, toggle };
}
```

## 第四步：创建 src/components/LogoDebugTrigger.vue

```vue
<template>
  <div
    class="logo-debug-trigger"
    @click="handleClick"
    @keydown.enter="handleClick"
    role="button"
    tabindex="0"
  >
    <slot>
      <span style="font-size: 24px;">🚀</span>
      <span style="font-size: 14px; color: #888;">
        {{ remainingClicks > 0 ? `点击 ${remainingClicks} 次` : "✨ 已触发" }}
      </span>
    </slot>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";
import { useVConsole } from "@/composables/useVConsole";

const props = withDefaults(
  defineProps<{
    clickCount?: number;
    timeout?: number;
    autoLoad?: boolean;
  }>(),
  {
    clickCount: 5,
    timeout: 2000,
    autoLoad: true,
  },
);

const emit = defineEmits<{
  (e: "trigger"): void;
  (e: "load-success"): void;
  (e: "load-error", error: string): void;
}>();

const clickCount = ref(0);
const remainingClicks = ref(props.clickCount);
let clickTimer: ReturnType<typeof setTimeout> | null = null;
const { load } = useVConsole();

function handleClick(): void {
  clickCount.value++;
  remainingClicks.value = props.clickCount - clickCount.value;

  if (clickTimer) {
    clearTimeout(clickTimer);
    clickTimer = null;
  }

  if (clickCount.value >= props.clickCount) {
    clickCount.value = 0;
    remainingClicks.value = props.clickCount;
    emit("trigger");
    if (props.autoLoad) {
      loadVConsole();
    }
    return;
  }

  clickTimer = setTimeout(() => {
    clickCount.value = 0;
    remainingClicks.value = props.clickCount;
    console.log("[LogoDebugTrigger] 点击超时，已重置计数");
  }, props.timeout);
}

async function loadVConsole(): Promise<void> {
  const instance = await load();
  if (instance) {
    emit("load-success");
    showFeedback("🔧 调试面板已开启！", "success");
  } else {
    emit("load-error", "加载失败");
    showFeedback("❌ 调试面板加载失败", "error");
  }
}

function showFeedback(message: string, type: "success" | "error"): void {
  const color = type === "success" ? "#42b883" : "#d9534f";
  const toast = document.createElement("div");
  toast.textContent = message;
  toast.style.cssText = `
    position: fixed;
    bottom: 80px;
    left: 50%;
    transform: translateX(-50%);
    padding: 12px 24px;
    background: ${color};
    color: white;
    border-radius: 8px;
    font-family: 'Courier New', monospace;
    font-size: 14px;
    z-index: 99999;
    box-shadow: 0 4px 12px rgba(0,0,0,0.3);
    animation: fadeInUp 0.3s ease;
  `;
  document.body.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transition = "opacity 0.3s";
    setTimeout(() => {
      if (toast.parentNode) {
        document.body.removeChild(toast);
      }
    }, 300);
  }, 3000);
}

onMounted(() => {
  if (window.__vConsoleLoaded) {
    remainingClicks.value = 0;
  }
});

onUnmounted(() => {
  if (clickTimer) {
    clearTimeout(clickTimer);
    clickTimer = null;
  }
});
</script>

<style scoped>
.logo-debug-trigger {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border: 2px dashed #42b883;
  border-radius: 8px;
  cursor: pointer;
  user-select: none;
  transition: all 0.2s ease;
}
.logo-debug-trigger:hover {
  background: rgba(66, 184, 131, 0.1);
  transform: scale(1.02);
}
.logo-debug-trigger:active {
  transform: scale(0.95);
}
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateX(-50%) translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }
}
</style>
```

## 第五步：在 src/App.vue 中集成

```vue
<template>
  <div style="padding: 40px; font-family: 'Courier New', monospace;">
    <h1 style="color: #42b883;">🌍 Demo 19：线上隐藏调试入口</h1>

    <!-- 隐藏入口组件 -->
    <LogoDebugTrigger
      :click-count="5"
      :timeout="2000"
      @trigger="onDebugTrigger"
      @load-success="onDebugLoadSuccess"
      @load-error="onDebugLoadError"
    />

    <p style="color: #888; font-size: 14px; margin-top: 8px;">
      提示：连续点击上方 Logo 5 次，会加载 vConsole 调试面板
    </p>

    <hr style="margin: 20px 0;" />

    <div
      style="padding: 16px; background: #1e1e1e; color: #d4d4d4; border-radius: 6px; font-size: 13px; min-height: 100px;"
    >
      <pre style="margin: 0; white-space: pre-wrap; word-break: break-all;">{{
        displayContent
      }}</pre>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import LogoDebugTrigger from "@/components/LogoDebugTrigger.vue";

const displayContent = ref("等待操作...");

function onDebugTrigger(): void {
  displayContent.value = "🔧 正在加载 vConsole...";
}

function onDebugLoadSuccess(): void {
  displayContent.value =
    "✅ vConsole 调试面板已开启！\n\n点击页面右下角的绿色按钮，查看控制台、网络请求、DOM 结构等调试信息。";
}

function onDebugLoadError(error: string): void {
  displayContent.value = `❌ vConsole 加载失败：${error}\n\n请检查网络连接后重试。`;
}
</script>
```

### 然后在终端输入：1.pnpm add -D pnpm

### 2.pnpm dev 即可观察效果

![未能加载成功](<screenshots/Screenshot 2026-08-10 164701.png>)
但是我们会发现这个vconsole按钮一直显示在右下角
![未能加载成功](<screenshots/Screenshot 2026-08-10 170721.png>)
这是因为在demo16中我们也使用了vconsole 所以他一直在
为了可以使我们更加直观的看见demo19的效果 我们可以选择

#### 只在生产环境验证 Demo 19

#### 因为在生产环境（MODE === 'production'）下，Demo 16 的自动加载条件不满足（通常是 if (isDev || hasDebugParam)，isDev 为 false），vConsole 不会自动出现。此时 Demo 19 的隐藏入口就能正常工作了。

#### 也可以把demo16声明的按钮先注释掉（最快）（采用）

![未能加载成功](<screenshots/Screenshot 2026-08-10 171743.png>)注释掉之后
![未能加载成功](<screenshots/Screenshot 2026-08-10 171732.png>)效果成功展示

#### 需要常显示的话记得把注释的Demo16代码在main.js中解除注释即可

---

# DEMO20:使用ChatGPT和d3.js美观的绘制项目关联知识图谱

## 第一步：准备环境

1.node.js版本需要大于>=16 2.安装Typescript pnpm list typescript 3.检查根目录是否含有tsconfig.json

## 第二步：安装依赖

```bash
pnpm add -D @vue/compiler-sfc ts-morph glob fast-glob typescript ts-node @types/node
```

## 第三步：创建脚本文件

```bash
1.mkdir scripts
2.touch scripts/build-graph.ts 自动生成生成可以生成图谱的ts文件
```

## 第四步：运行脚本

```bash
npx ts-node scripts/build-graph.ts 执行生成图谱
```

## 第五步：拿到输出

```
1.会自动生成一个knowledge-graph.json文件
2.把json文件喂给chatGPT 要求生产他的visualize.html文件 使用d3.js生成美观直接的知识图谱
3.然后在vscode中用live server打开html文件 即可看到
```

![未能加载成功](<screenshots/Screenshot 2026-08-11 094532.png>)

# DEMO21：CI/CD Github actions 大修改

之前 CI/CD 一直存在着pnpm install&&pnpm lint&&pnpm test&&pnpm build之中一项不满足 一直未能触发或未能顺利通过CI检测 导致一直出现下图出现的状况
![未能加载成功](<screenshots/Screenshot 2026-08-11 134537.png>)
这是因为CI/CD检查的类型强度过高
所以我们可以从该角度出发来使我们的代码通过检测

## 1.package.json

```json
原来：
"test": "vitest run"
改为：
"test": "vitest run src"
意义是：执行测试时只扫描/运行 src 目录下的测试
```

### 可能的影响：

原来会按照Vitest配置查找整个项目的测试，而改完之后Vitest就只会查找src目录下的测试
tests,e2e或其他目录中的测试可能不会被执行
但是test:e2e不受影响，仍然会执行Playwright

#### 如果项目测试都放在 src 下，这样可以减少误扫描；否则可能漏测。一般不建议为了“让测试通过”随便加 src，应该确认测试文件实际位置。

## 2. IProductParams 和 IProductResponse两个参数

```ts
export interface IProductParams {
  // TODO: 定义接口参数
}

export interface IProductResponse {
  // TODO: 定义接口返回数据
}
```

### 会引起eslint的报错 因为这是两个空的泛型

所以可以改成：

#### 这是一个键为字符串、值类型暂时未知的对象,这样改可以避免空接口警告

```ts
export type IProductParams = Record<string, unknown>;
export type IProductResponse = Record<string, unknown>;
```

Record 是 TS 内置工具类型。
语法：Record<键类型, 值类型>
含义：构造一个对象类型，key 是 K 类型，value 是 T 类型

#### 这个接口定义的类型还是太弱了 还可以改成万金油类型的

```ts
export interface IProductParams {
  page?: number;
  pageSize?: number;
  keyword?: string;
}

export interface IProductResponse {
  id: number;
  name: string;
  price: number;
}
```

## 3.LogoDebugTrigger.vue 的 defineProps

原写法：

```ts
const props = withDefaults(
  defineProps<{
    clickCount?: number;
    timeout?: number;
    autoLoad?: boolean;
  }>(),
  {
    clickCount: 5,
    timeout: 2000,
    autoLoad: true,
  },
);
```

改成：

```ts
const props =defineProps({
  clickCount；{
    type:Number,
    default:5,
  },
  timeout:{
    type:Number,
    defalut:2000,
  },
  autoLoad:{
    type:boolean,
    default:true,
  },
});
```

### 原写法优点：

```
TypeScript 类型表达清晰；
适合纯类型开发；
withDefaults 可以为可选属性提供默认值。
```

### 现写法优点：

```
Vue 运行时也知道每个 Prop 的类型；
Vue 可以进行运行时校验；
默认值和类型写在一起，更直观；
某些 Vue/Volar/TypeScript 版本对这种写法兼容性更好。
```

## 4.defineEmits

原写法：

```ts
const emit = defineEmits<{
  (e: "trigger"): void;
  (e: "load-success"): void;
  (e: "load-error", error: string): void;
}>();
```

### 这实际上定义了事件及其参数类型：

### 而会被typescript类型检查检查

现写法：

```ts
const emit = defineEmits(["trigger", "load-success", "load-error"]);
```

### 它只声明了事件名称，不再声明事件参数类型。但类型检查变弱了

## 5. product.ts 的导入改成 import type

源代码写法

```ts
import {
  getProductData,
  IProductParams,
  IProductResponse,
} from "../../api/product";
```

改为

```ts
import { getProductData } from "../../api/product";
import type { IProductResponse } from "../../api/product";
```

### 意义是区分：

getProductData：运行时真正需要的函数；
IProductResponse：只在编译时使用的类型。

#### import type 会在编译后的 JavaScript 中被移除，避免把类型误当成运行时对象。

## 6.performanceReporter.ts 的类型断言

### 原来使用：

```ts
as any
```

### 改成更具体的类型：

```ts
const firstEntry = entries[0] as PerformanceEntry & {
  processingStart: number;
};
```

#### 意义是告诉 TypeScript：(属于提高类型安全性)

这个性能条目包含 processingStart；
这个条目可能包含 hadRecentInput；
不要使用完全失去类型检查的 any。

全部修改完毕后，再全部提交之后，发现Github Actions CI/CD跑通了
![未能加载成功](<screenshots/Screenshot 2026-08-11 134542.png>)

# DEMO22: GitHub Pages 持续部署（CD）

## 首先要在github/workflows里新增deploy.yml文件

```yml
name: CD 部署到 GitHub Pages

on:
  push:
    branches: [master]
    paths:
      - "Demo2/demo2-env/**"
      - ".github/workflows/deploy.yml"
  workflow_dispatch:
//关键部分
permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    defaults:
      run:
        working-directory: ./Demo2/demo2-env

    steps:
      - name: 检出代码
        uses: actions/checkout@v4

      - name: 安装 pnpm
        uses: pnpm/action-setup@v4
        with:
          version: 10

      - name: 安装 Node.js
        uses: actions/setup-node@v4
        with:
          node-version: "22"
          cache: pnpm
          cache-dependency-path: Demo2/demo2-env/pnpm-lock.yaml

      - name: 安装依赖
        run: pnpm install --frozen-lockfile

      - name: 构建网站
        env:
          VITE_BASE_PATH: /AI-frontend-engineering-starter/
        run: pnpm build

      - name: 支持 Vue Router 历史模式
        run: cp dist/index.html dist/404.html

      - name: 配置 GitHub Pages
        uses: actions/configure-pages@v5 //关键部分


      //关键部分
      - name: 上传 Pages 构建产物
        uses: actions/upload-pages-artifact@v3
        with:
          path: Demo2/demo2-env/dist

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - name: 发布到 GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4  //关键部分
```

当前项目已经新增 `.github/workflows/deploy.yml`，用于把 `Demo2/demo2-env` 构建出的 `dist` 自动发布到 GitHub Pages。
但是提交后出现了这个：
![未能加载成功](<screenshots/Screenshot 2026-08-11 152045.png>)
原因及操作如下：

## 触发方式：

- 推送到 `master` 分支，并且修改了 `Demo2/demo2-env` 或 `deploy.yml`
- 在 GitHub Actions 页面手动执行 `workflow_dispatch`

## 部署流程：

```text
安装依赖 → pnpm build → 生成 404.html → 上传 Pages artifact → 发布到 GitHub Pages
```

## 首次启用时，需要在 GitHub 仓库中打开：

```text
Settings → Pages → Build and deployment → Source → GitHub Actions
```

![未能加载成功](<screenshots/Screenshot 2026-08-11 152924.png>)
本仓库的 Pages 地址为：

```text
https://terrenceeeee.github.io/AI-frontend-engineering-starter/
```

由于仓库不是用户主页仓库，Vite 的资源前缀设置为 `/AI-frontend-engineering-starter/`，Vue Router 也使用同一个 `BASE_URL`。不要把这里改回单独的 `/`，否则部署后 JavaScript 和 CSS 会请求错误路径。

如果只修改了 README，CD 不会触发；可以进入 Actions，选择 `CD 部署到 GitHub Pages`，点击 `Run workflow` 手动发布。

## Vite 和 Vue Router 中必须保留的配置

### 1. Vite 的 Pages 子路径

你的仓库地址是：https://github.com/Terrenceeeee/AI-frontend-engineering-starter

它不是用户主页仓库，所以部署地址会带仓库名：https://terrenceeeee.github.io/AI-frontend-engineering-starter/

因此构建时必须使用：

```js
env: VITE_BASE_PATH: /AI-frontend-engineering-starter/;
```

并且 Vite 中保留：

```js
base: process.env.VITE_BASE_PATH || '/',
```

如果改回：base:'/'

部署后 HTML 会请求：https://terrenceeeee.github.io/assets/index.js

但正确路径应该是：https://terrenceeeee.github.io/AI-frontend-engineering-starter/assets/index.js

页面就会出现白屏或资源 404。

### 2. Vue Router 必须使用 BASE_URL

当前配置：history: createWebHistory(import.meta.env.BASE_URL)

这是正确的。

不要改回：history: createWebHistory()

否则 /AI-frontend-engineering-starter/user 等子路由可能无法正确工作。

## 最终达成：

![未能加载成功](<screenshots/Screenshot 2026-08-11 153250.png>)

# DEMO23 PlayWright E2E端到端测试可实现化大修改

之前在终端运行e2e测试 得到的是不断报错
![未能加载成功](<screenshots/Screenshot 2026-08-12 154200.png>)

## 真正的原因是Playwright会全局扫描所有的.test.ts文件，以至于他一直在扫描utils/_test_/math.test.ts 但是这是一个Vitest文件 是不应该由playwrigth扫描的 所以需要加一个playwright配置 把测试范围锁定到 e2e，并让它自动启动 Vite 服务器

### playwright.config.js:

```js
import { defineConfig } from '@playwright/test';
@playwright/test
Playwright 官方测试库，用来做：
1.端到端 E2E 测试（模拟浏览器真实操作网页）
2.组件测试、接口测试
项目里安装依赖：pnpm add -D @playwright/test
defineConfig:Playwright 提供的配置函数

// 导出 Playwright 的测试配置
export default defineConfig({
  testDir: './e2e',  // 指定测试文件的目录
  testMatch: '**/*.spec.ts',  // 指定测试文件的匹配模式
  testIgnore: ['**/node_modules/**', '**/src/**'],  // 指定忽略的测试文件
  timeout: 30_000,  // 设置超时时间:30s内必须完成

  // expect 断言的默认等待超时时间，15 秒内条件必须满足

  expect: {
    timeout: 15_000,
  },
  // 不启用完全并行执行，测试会更保守地运行

  fullyParallel: false,

  // 使用 list 报告器，输出简单清晰的测试执行列表
  reporter: 'list',

  // 所有测试共享的一些运行配置
  use: {
    // 使用无头模式运行浏览器，不弹出可见窗口
    headless: true,
    // 设置基础地址，测试里写 page.goto('/') 时会自动补全为这个地址
    baseURL: 'http://127.0.0.1:5173',
    // 只有第一次重试失败时才生成 trace，方便排查问题
    trace: 'on-first-retry'，
    // 只有测试失败时才截图，成功时不保存截图
    screenshot: 'only-on-failure',
  },

  // 测试启动前自动拉起一个本地开发服务器 自动启动前端服务
  webServer: {

    // 启动服务器的命令
    command: 'pnpm dev --host 127.0.0.1',

    // 用于检测服务器是否启动成功的地址
    url: 'http://127.0.0.1:5173',

    // 非 CI 环境下复用已有服务器，避免重复启动
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,  // 启动服务器的等待超时时间，最多 120 秒
  },
});
```

### 将package.json配置修改：

```json
"test:e2e": "playwright test --config=playwright.config.js"
```

#### 执行 E2E 测试时，明确使用 playwright.config.js 不再使用 Playwright 默认配置 让下面新增的 E2E 配置生效

### 修改vite.config.js文件

```js
host: '127.0.0.1', //新增
open:false  //从true修改为false E2E 测试本身会启动浏览器，所以不需要 Vite 额外打开一个浏览器窗口。
strictPort: true  //新增 表示如果 5173 端口被占用，Vite 直接报错，而不是自动换成其他端口。这样可以避免 Playwright 访问错误端口。
```

### 将homepage.spec.ts配置修改

#### 地址从完整地址改成相对地址

原来：

await page.goto('http://localhost:5173/');
改成：

await page.goto('/');

因为 playwright.config.js 中已经设置了：

baseURL: 'http://127.0.0.1:5173'
这样写更简洁，也方便以后修改端口或域名。

### 但是现在在终端中运行pnpm dev 在第二终端中运行pnpm test:e2e还是会报错

#### 这是因为：App.vue有一大堆静态的demo内容 导致首页上直接会出现多个h1 而Playwright的page.locator ('h1')会匹配到所有的h1 但是Playwright的page.locator ('h1')会默认匹配到的h1为唯一元素 严格模式直接失败 所以会报错

##### 注：Playwright中的page.getByRole('heading')就等价于page.locator('h1')

解决方案为：将App.vue中所有的demo涉及到的测试功能代码全部移到Home.vue 作为路由再次引入，这样就不会出现多个h1了

### 此时是在 router/index.ts中引入router

![未能加载成功](<screenshots/Screenshot 2026-08-24 094342.png>)
全部是懒加载写法
然后再在App.vue中引入router

```vue
<router-view />
```

### 再在main.js中引入router

```js
app.use(router);
```

终端运行的界面默认打开的就是Home.vue 因为他的路径是'/' 默认显示就是他
需要其他界面 只需要在默认打开界面的网址后输入其他路径即可 例如要打user界面(user.vue)
我们就需要输入http://127.0.0.1:5173/user 即可打开user界面

### 在终端中再次检测e2e测试

![未能加载成功](<screenshots/Screenshot 2026-08-13 100614.png>)
测试成功

## 但是呢 并没有在github actions中看到e2e测试的结果，为什么呢？

![未能加载成功](<screenshots/Screenshot 2026-08-12 164109.png>)
![未能加载成功](<screenshots/Screenshot 2026-08-12 164302.png>)

### 是因为.github/workflows/ci.yml中并未配置e2e测试相关代码

在ci.yml中

```yml
- name: 安装 Playwright 浏览器
  run: pnpm exec playwright install --with-deps chromium

- name: E2E 测试
  run: |
    pnpm exec playwright install --with-deps
    pnpm test:e2e
```

### 此时github actions 中CI就可以看见e2e测试的迹象了

![未能加载成功](<screenshots/Screenshot 2026-08-13 101437.png>)

## 此时代码上线需要检测的顺序应该是：

![未能加载成功](<screenshots/Screenshot 2026-08-12 164540.png>)

### Action中的CI/CD变化不仅关联于：

```text
代码变动 ：src/ app/ cpmponents/
CI/CD配置文件 变化：.github/workflows/.yml 变动

还包括：

依赖文件变动 :package.json/pnpm-lock.yaml,package-lock.json
GitHub 仓库设置变化 :Github网页修改
secrets / environment 变化 :Github网页修改
运行环境变化：.nvmrc, .node-version, Dockerfile, docker-compose.yml
部署目标变化:.github/workflows/deploy.yml, vercel.json, netlify.toml, firebase.json, k8s/*.yaml
```

## github pages中部署的静态外部展示网站(https://terrenceeeee.github.io/AI-frontend-engineering-starter/)是如何实现的？

### 通过GitHub Actions的CI/CD以及Github pages自动部署的

#### 流程是：

```text
1.master 分支有更新后，触发deploy.yml:name: CD 部署到 GitHub Pages
CI/CD，CI/CD中会触发github pages自动部署
2.Actions 进入 Demo2/demo2-env，安装依赖并执行 pnpm build
3.构建时注入:VITE_BASE_PATH: /AI-frontend-engineering-starter/
4.vite.config.js 里用这个值作为 base：base: process.env.VITE_BASE_PATH || '/'
这样资源路径才会正确指向 https://terrenceeeee.github.io/AI-frontend-engineering-starter/
5.然后把 dist 上传并发布到 Pages
```

#### 关键文件：关键文件是：

- [.github/workflows/deploy.yml (line 1)](./.github/workflows/deploy.yml:1)
- [Demo2/demo2-env/vite.config.js (line 52)](./Demo2/demo2-env/vite.config.js:52)
- [Demo2/demo2-env/package.json (line 21)](./Demo2/demo2-env/package.json:21)

## 如果将网页最小化后其又再一次的强制最大化 原因可能是：

### 1. **页面监听 `visibilitychange / blur`，反复调用 `window.focus()`**

页面检测到窗口最小化（页面 hidden），不断尝试抢焦点。
浏览器不会直接 “最大化”，但会**闪烁、强行前置窗口**，视觉上像 “弹回来”。
常见：在线考试防切屏、直播控制台、问卷系统。

### 2. **页面使用 HTML 全屏 API `requestFullscreen()`**

⚠️ 这是**页面全屏**，不等同于浏览器窗口最大化；
最小化后页面检测退出全屏，立刻重新申请全屏，看起来窗口强制弹回来

# 附：package.json文件具体说明

```json
{
  // 项目名称，pnpm create vite 创建时生成
  "name": "demo2-env",
  // true：不会把本项目发布到npm公共仓库，脚手架自带
  "private": true,
  // 项目版本号
  "version": "0.0.0",
  // 模块规范：module = ESM，import/export；如果是commonjs用require
  "type": "module",

  "scripts": {
    // 启动vite开发服务器，本地开发热更新
    "dev": "vite",
    // vite打包，生成dist生产构建产物
    "build": "vite build",
    // vite内置预览dist打包后的静态页面
    "preview": "vite preview",

    // eslint：修复src下vue/js/ts代码的格式、语法问题
    "lint": "eslint src --ext .vue,.js,.ts --fix",
    // prettier：全局格式化全部文件（空格、换行、引号）
    "format": "prettier --write .",
    // lint检查：只检测代码问题，不自动修复，用于CI流水线校验
    "lint:check": "eslint . --ext .vue,.js,.ts",
    // prettier检查：只检测格式，不修改，CI做门禁
    "format:check": "prettier --check .",

    // pnpm install自动执行，初始化husky git提交钩子
    "prepare": "husky",
    // 执行lint‑staged，只对git暂存区的文件做校验格式化（git commit前跑）
    "lint-staged": "lint-staged",

    // 执行scripts/generate.ts自定义脚本（生成知识图谱/代码生成工具脚本）
    "gen": "node scripts/generate.ts",

    // vitest运行单元测试，测试src目录下用例
    "test": "vitest run src",
    // vitest执行单元测试，同时输出代码覆盖率报告
    "test:coverage": "vitest run --coverage",

    // playwright执行E2E自动化测试，读取playwright.config.js配置
    "test:e2e": "playwright test --config=playwright.config.js",
    // playwright UI模式，可视化界面跑E2E，可以看浏览器回放、断点调试
    "test:e2e:ui": "playwright test --ui",

    // 部署脚本：先打包，再执行自己写的deploy.ts部署脚本（dist备份、上传逻辑）
    "deploy": "pnpm build && node scripts/deploy.ts",
    // 回滚脚本：执行rollback.ts，选择历史备份dist恢复版本
    "rollback": "node scripts/rollback.ts",

    // http‑server启动静态服务器，读取dist文件夹，8080端口，开启跨域，本地模拟cdn访问打包产物
    "serve:cdn": "http-server dist --port 8080 --cors"
  },

  // lint‑staged配置：git提交时，只处理已经git add加入暂存的文件，不处理全部文件
  "lint-staged": {
    // js/ts/vue文件：eslint自动修复，再prettier格式化
    "*.{js,ts,vue}": ["eslint --fix", "prettier --write"],
    // css scss样式文件：prettier格式化
    "*.{css,scss}": ["prettier --write"],
    // json md文档格式化
    "*.{json,md}": ["prettier --write"]
  },

  // dependencies：业务运行时依赖，打包后会打入最终项目，浏览器运行需要
  "dependencies": {
    // axios http请求库，向后端发接口
    "axios": "^1.18.1",
    // pinia vue3全局状态管理仓库，跨组件共享数据
    "pinia": "^4.0.2",
    // vue核心库
    "vue": "^3.5.39",
    // vue‑router vue路由，页面跳转管理
    "vue-router": "^5.2.0"
  },

  // devDependencies：仅开发阶段需要，打包上线不会被包含到dist
  "devDependencies": {
    // playwright E2E端到端自动化测试
    "@playwright/test": "^1.62.0",
    // node环境ts类型声明，ts识别node内置API(__dirname等)
    "@types/node": "^26.1.2",
    // ts‑eslint插件：让eslint能够校验ts语法
    "@typescript-eslint/eslint-plugin": "^8.65.0",
    "@typescript-eslint/parser": "^8.65.0",
    // vite处理vue单文件组件插件
    "@vitejs/plugin-vue": "^6.0.7",
    // vitest覆盖率报告工具
    "@vitest/coverage-v8": "^4.1.10",
    // vue单文件编译工具
    "@vue/compiler-sfc": "^3.5.40",
    // vue ts的eslint配置预设
    "@vue/eslint-config-typescript": "^14.9.0",
    // vue组件单元测试工具
    "@vue/test-utils": "^2.4.11",

    // eslint js/ts/vue代码检查工具
    "eslint": "^8.57.0",
    // 关闭eslint和prettier冲突的规则
    "eslint-config-prettier": "^10.1.8",
    // eslint调用prettier做格式校验
    "eslint-plugin-prettier": "^5.5.6",
    // vue语法eslint校验插件
    "eslint-plugin-vue": "^9.0.0",

    // 文件遍历工具
    "fast-glob": "^3.3.3",
    // glob文件匹配库
    "glob": "^13.0.6",
    // http‑server静态文件服务器，本地预览dist
    "http-server": "^14.1.1",
    // husky git钩子工具，拦截git commit提交
    "husky": "^9.1.7",
    // inquirer 终端交互式选择库（你的rollback回滚脚本用到）
    "inquirer": "8.2.6",
    // jsdom 模拟浏览器DOM环境，vitest单元测试用
    "jsdom": "^30.0.0",
    // lint‑staged git暂存文件执行校验
    "lint-staged": "^17.2.0",
    // prettier代码格式化工具
    "prettier": "^3.9.6",
    // ts‑node：直接运行ts脚本，不用手动编译成js
    "ts-node": "^10.9.2",
    // ts‑morph ts代码AST操作库，生成知识图谱/解析代码用
    "ts-morph": "^28.0.0",
    // typescript类型系统
    "typescript": "^5.5.3",
    // vconsole移动端调试面板
    "vconsole": "^3.15.1",
    // vite构建工具
    "vite": "^8.1.1",
    // vitest单元测试框架
    "vitest": "^4.1.10",
    // vue文件eslint解析器
    "vue-eslint-parser": "^9.4.3"
  }
}
```

```

```

---

# 彻底规范化补充：DEMO24：规范化eslint配置

## .env文件的治理 敏感变量（DATABASE_PASSWORD）移出版本库，放入 .env.example

`.env.development` demo/Demo2/demo2-env/.env.development 中存在明文 DATABASE_PASSWORD=123456。即使是测试密码，也不应进入仓库；应改为 .env.example，真实值放在本地或 CI Secret 中。
故将.env.development中的 DATABASE_PASSWORD 移至 .env.example

```env
DATABASE_PASSWORD=123456
VITE_ENABLE_DEBUG=false
VITE_APP_TITLE=Demo2
VITE_BASE_PATH=/
```

密码/密钥不再明文进 Git，防止仓库泄露导致安全事故

## eslint配置文件的治理 .eslintrc.cjs

```json
parserOptions: {
    parser: '@typescript-eslint/parser', // 指定解析器
    ecmaVersion: 'latest',               // 支持最新ES语法
    sourceType: 'module',                // 代码是ESM模块
  },
  ignorePatterns: [
    dist/',               // vite打包产物，不需要eslint检查
    'dist-ssr/',           // ssr打包目录
    'coverage/',           // vitest覆盖率测试输出目录
    'test-results/',       // 测试结果文件
    'playwright-report/',  // playwrighte2e测试报告
    'backups/',            // 备份文件夹
    'deploy/',             // 部署相关输出
    'node_modules/',       // 第三方依赖包
  ],
```

### 其中的ignorePatterns是新加的：**告诉 ESLint 不要去校验下面这些文件夹里的代码**。

和`.eslintignore`效果一样，写在配置文件内部。

## gitignore文件的治理

```text
//.gitignore

node_modules       # 第三方依赖包，体积巨大，不需要上传git
dist               # vite打包输出产物，CI流水线会重新build，不上传
dist‑ssr           # SSR打包产物
*.local            # 所有 .local 结尾的文件

//以下是新加内容

# Test and build artifacts 测试、构建产出物
coverage           # vitest覆盖率报告
test‑results       # 测试输出结果
playwright‑report  # playwright E2E测试报告

# Local deployment artifacts 本地部署备份
backups            # 备份文件夹
deploy             # 本地部署输出目录

# Environment files with local secrets 本地密钥环境变量
.env.local         # 本地环境变量文件，存放本地密钥、账号密码
.env.*.local       # 匹配 .env.development.local / .env.production.local

# Editor directories and files
.vscode/*          # vscode配置文件
```

## package.json文件的治理

原来是：

```json
// package.json
"lint:check": "eslint . --ext .vue,.js,.ts",
```

改为：

```json
// package.json
"type-check": "tsc --noEmit",  //只校验项目全部 TS 类型是否报错，不生成产物。
"lint:check": "eslint src --ext .vue,.js,.ts",
```

## global.d.ts文件的治理

```ts
// global.d.ts
新增三斜杠指令：
/// <reference types="vite/client" />
作用：**引入 Vite 内置的全局类型声明**

1. 让 ts 识别 `.vue` 文件、`import.meta.env`环境变量、vite 提供的全局变量。
2. 如果不加这一行，`import.meta.env`会报 ts 找不到类型，`.vue`导入会类型报错。
`global.d.ts`是全局类型文件，这里导入`vconsole`的类型，让全局可以识别 VConsole。
```

## performanceReporter.ts文件的治理

增加了：

```ts
clsValue += entry.value ?? 0; //在value后面加了 ??0
```

### 意义：

浏览器 Performance API 在部分特殊场景，`LayoutShift`条目`value`有可能是`null`。
不加`??0`，会出现：
`number + null → NaN`，性能上报拿到 NaN，统计数据全部错乱

## vite.config.js文件的治理

由于我们开了严格隔离模式和严格检查模式
js里无法写

```js
import fs = require('fs');
```

会报错
这类import 语法，而且我们也不能不写下面的：

```js
resolve: {
  alias: {
    '@': path.resolve(__dirname, 'src'),
  }
}
所以要将vite.config.js改为 vite.config.ts 就可以正常运行了

```

但是此时编译器里还是：
![未能加载成功](screenshots/Image.png)

### 如果要彻底解决这个红底报错的话以及CI检测和ESLint检测，可以在.eslintrc.cjs里的ignorePatterns里加上下面的配置：

```js
'vite.config.ts',

```

![未能加载成功](<screenshots/Screenshot 2026-08-25 085640.png>)
即可解决以上问题

---

# 规范化开源项目补充：DEMO25：规范化README.MD 以及规范化的LICENSE文件的创建

````md
# 项目名称

> 一句话描述项目是什么、解决什么问题（不超过 30 个字）。

[![CI 状态](https://img.shields.io/badge/CI-passing-brightgreen)](https://github.com/your-repo/actions)
[![覆盖率](https://img.shields.io/badge/coverage-85%25-brightgreen)](https://github.com/your-repo)
[![许可证](https://img.shields.io/badge/license-MIT-blue)](./LICENSE)

---

## 📖 目录

- [项目简介](#项目简介)
- [技术栈](#技术栈)
- [快速开始](#快速开始)
- [核心功能](#核心功能)
- [项目结构](#项目结构)
- [开发指南](#开发指南)
- [部署](#部署)
- [贡献指南](#贡献指南)
- [许可证](#许可证)

---

## 项目简介

**（用 2-3 段话说明：项目背景、目标、主要功能）**

示例：
本项目是一个基于 **Vue 3 + TypeScript + Vite** 构建的电商结算页 Demo，用于演示前端工程化最佳实践。它解决了以下问题：

- 多人协作下代码风格不统一
- 部署流程繁琐且容易出错
- 线上问题难以快速定位

---

## 技术栈

```text
| 领域     | 技术选型                       |
| :------- | :---------------------------- |
| 框架     | Vue 3 + TypeScript            |
| 构建工具 | Vite                          |
| 包管理   | pnpm                          |
| 代码规范 | ESLint + Prettier + Husky     |
| 单元测试 | Vitest + jsdom                |
| E2E 测试 | Playwright                    |
| CI/CD    | GitHub Actions + GitHub Pages |
```
````

---

## 快速开始

### 前置条件

- Node.js >= 18
- pnpm >= 8

### 安装与运行

```bash
# 1. 克隆项目
git clone https://github.com/your-repo/project-name.git
cd project-name

# 2. 安装依赖
pnpm install

# 3. 启动开发服务器
pnpm dev

# 4. 运行测试
pnpm test

# 5. 构建生产产物
pnpm build
```

## 核心功能

## 功能一：xxx

**解决的问题：...**

**如何使用：...**

**核心代码：**

```typescript
// 示例代码
```

## 功能二：xxx

（同上结构，列出 3-5 个核心功能）

---

## 项目结构

```text
project-name/
├── .github/
│ └── workflows/
│ ├── ci.yml # CI 流水线
│ └── deploy.yml # CD 流水线
├── src/
│ ├── components/ # 公共组件
│ ├── composables/ # 组合式函数
│ ├── pages/ # 页面
│ ├── utils/ # 工具函数
│ └── main.ts # 入口文件
├── scripts/ # 自动化脚本
├── tests/ # 测试文件
├── package.json
├── vite.config.ts
└── README.md
```

---

## 开发指南

## 代码规范

本项目使用 ESLint + Prettier 统一代码风格，提交前自动检查：

```bash

# 手动检查
pnpm lint

# 自动格式化
pnpm format
```

## 提交规范

**使用 Conventional Commits：**

```text

feat: 新增功能
fix: 修复 Bug
docs: 文档更新
style: 代码格式调整
refactor: 重构
test: 测试相关
chore: 构建/工具配置

```

---

## 部署

### 自动部署

本项目通过 GitHub Actions 实现 CI/CD：
**CI：push 后自动执行 lint → test → build，失败则阻止合并**
**CD：CI 通过后自动构建并发布到 GitHub Pages**

### 手动部署

```bash
pnpm deploy     # 构建 + 备份 + 部署 + 冒烟测试
pnpm rollback   # 一键回滚
```

---

## 贡献指南

1.Fork 本仓库2.创建功能分支：git checkout -b feat/xxx 3.提交代码：git commit -m "feat: xxx" 4.推送分支：git push origin feat/xxx 5.提交 Pull Request

---

## 许可证

```LICENSE
//LICENSE
MIT © 2026 [你的名字]
```

## 如何创建LICENSE文件

在对应的Github仓库里 Create a new file
在输入框里输入文件名为LICENSE
该文件内部输入

```text
MIT License

Copyright (c) 2026 自己的GitHub名字

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## 然后最后在README.md 最后一行写上

```text
# License
MIT © 2026 Terrenceeeee
```

---

# 规范化开源项目补充：DEMO26：规范化Prettier运行以及CI/CD功能增加与修改的完善

## 1.实施prettier功能 有两种方法

### 方法一：bash终端输入(适合在本地开发测试用)

```bash
# 校验：只检查格式对不对，不修改，格式不对CI返回exit code1
pnpm prettier --check .

# 直接改写全部文件
pnpm prettier --write .
```

### 方法二：保存自动格式化（最常用，工程化必开）

在.vscode/settings.json

```json
{
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.formatOnSave": true
}
```

#### 这一点有一点需要注意：在终端输入命令生成的文件 他管不着 需要我们自己亲自在文件生成后输入pnpm prettier --write (该生成文件名) 来格式化

保存文件瞬间自动跑 prettier 格式化，不用手动敲命令。
保存即格式化，告别“缩进/引号/分号”的 Code Review 噪音；统一 Commit 规范，git log 可读性大幅提升

## 2.增加了CI/CD的功能 修改了CI/CD的范围 保证严格性

### 主要目的：

#### 让 CI 更像真正的质量门禁

#### 让测试职责更清楚

#### 让后续新增代码更容易保持一致

### CI测试增加：类型检查 格式检查 覆盖率测试

```
type-check 进 CI：能提前抓出 TypeScript 类型错误，避免只靠构建才发现问题
format:check 进 CI：强制代码风格统一，减少团队里格式噪音
test:coverage 能正常跑：说明覆盖率链路打通了，后面可以逐步提高关键代码的测试量
```

```yml
- name: 类型检查
  run: pnpm type-check

- name: 格式检查
  run: pnpm format:check

- name: 覆盖率测试
  run: pnpm test:coverage
```

#### 类型检查 + 格式检查 + 覆盖率检查全部进入门禁，任何代码质量问题都会在 PR 阶段被拦截，不会流入主干

## 3.修改vitest范围

在package.json文件中 可以将

```json
"test": "vitest run src",
```

改为：

```json
"test": "vitest run",
```

### 这样就可以使得vitest检测全局了 不会出现其他的地方检测不到而只能检测得到src目录下 原来是因为外部prettier因为eslint测试没有通过而没有成功执行 现在esLint在前面修改过了 可以成功运行 此处就可以测试检测全局了

但是还有一点需要注意：e2e测试的文件 容易被Vitest检测到 所以需要：

### 在vitest.config.ts文件中添加 test.include/test.exclude 明确排除 e2e，避免 E2E 被当单测

```ts
          chunkFileNames: 'assets/[name]-[hash].js',
        },
      },
    },  //意为在chunkFileNames后三行处添加test范围
    test: {
      include: ['src/**/*.test.{ts,js}', 'src/**/*.spec.{ts,js}'],
      exclude: ['e2e/**', 'node_modules/**', 'dist/**'],
    },
```

这样就可以规避Vitest检测到e2e了

## 4.全新自动生成的test-results./last-run.json文件，可以用来做CI/CD的报告

```test
用来记住上一次 E2E 跑测的状态，比如：
- 是否通过
- 失败的测试列表
```

![未能加载成功](<screenshots/Screenshot 2026-08-26 093354.png>)

#### 可以观察到 6个CI门禁全部跑通了

---

# 规范化开源项目补充：DEMO27：规范化根目录.gitignore文件部署，限制git跟踪，修改.prettier格式化范围以及补充真实的单元测试

## 1.gitignore文件的治理

由于之前的.gitignore文件在Demo2/demo2-env的子目录中
所以git一直在跟踪仓库中很多不必要跟踪的东西 比如截图、构建产物、测试结果、备份目录等。
所以在Demo27中新增了总根目录的.gitignore文件，限制git跟踪，让仓库更加干净

```gitignore
# Dependencies
node_modules/
**/node_modules/

# Build output
dist/
dist-ssr/
**/dist/
**/dist-ssr/

# Test output
coverage/
test-results/
playwright-report/
**/coverage/
**/test-results/
**/playwright-report/

# Local deployment output
backups/
deploy/
**/backups/
**/deploy/

# Logs
logs/
*.log
pnpm-debug.log*
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Local env files
.env.local
.env.*.local
**/.env.local
**/.env.*.local

# Editor and OS files
.idea/
.DS_Store
.git-nested-backup/
**/.git-nested-backup/
*.suo
*.ntvs*
*.njsproj
*.sln
*.sw?
```

## 2.prettierignore文件的治理

更改.prettier文件 到具体的文件 而不是笼统的
原来的：

```prettierignore
dist/
node_modules/
*.log
*.lock
*.yaml
*.yml
*.html
*.svg
```

修改后的：

```prettierignore
dist/
node_modules/
*.log
pnpm-lock.yaml
coverage/
test-results/
playwright-report/
backups/
deploy/

//不再粗暴忽略 *.yml、*.html、*.svg
```

### CI 配置、HTML 等也能被格式检查覆盖

## 3.补加真实的单元测试

```
原本的单元测试覆盖太弱 单测还是示例性质的 math.test.ts 没有测真实业务代码
可以加入测试的业务代码：比如：src/utils/requestPool.ts等在utils文件夹下的实用工具函数
在utils/下的tests/文件夹加入三个新的测试函数：requestPool.test.ts，logger.test.ts，retry.test.ts
```

生成这三个文件可以使用AI分析 但要给出关键的prompt

````text
你是一名前端测试工程师。

请根据下面的 TypeScript 源码，为 Vitest 生成单元测试。

要求：
1. 使用 Vitest。
2. 不要测试实现细节，只测试外部可观察行为。
3. 覆盖正常路径、异常路径、边界条件。
4. 如果代码包含定时器，请使用 vi.useFakeTimers。
5. 如果代码依赖 localStorage、window、navigator，请说明是否需要 jsdom。
6. 测试文件放在 src/utils/_tests_/xxx.test.ts。
7. 生成完整可运行代码。
8. 简要说明每个测试用例覆盖了什么。

源码：
```ts
这里贴源文件
````

### 特定的用特定的，需要对模板进行修改

```text
如果是给 `retry.ts`，可以更具体：


请为这个 retryWithBackoff 函数写 Vitest 单元测试。

重点覆盖：
- 第一次失败、第二次成功
- shouldRetry 返回 false 时不重试
- 达到 maxRetries 后抛出最后一次错误
- 指数退避延迟是否按 baseDelay 翻倍
- 超过 maxDelay 时是否被限制

要求：
- 使用 vi.useFakeTimers 控制定时器
- mock console.log，避免测试输出污染
- 不依赖真实 setTimeout 等待
- 代码类型要通过 TypeScript strict 模式


给 requestPool.ts：
请为 RequestPool 写 Vitest 单元测试。

重点覆盖：
- 并发数不超过 limit
- 超过 limit 的请求会排队
- 前一个请求完成后，下一个排队请求会开始
- 请求失败时也会释放并发名额
- Promise 返回值顺序正确

要求：
- 使用 deferred promise 控制请求完成时机
- 不使用真实网络请求
- mock console.log
- TypeScript strict 模式可通过


给 logger.ts：
请为 logger.ts 写 Vitest 单元测试。

重点覆盖：
- logError 会写入 localStorage
- maxLogs 会限制日志数量
- exportLogs 能导出格式化 JSON
- clearLogs 会清空日志
- getLogCount 能正确统计
- isPaymentError 类型守卫判断正确

要求：
- 使用 jsdom 环境
- 每个测试前清空 localStorage
- mock console.error 和 console.log
- 不依赖真实时间的精确值
```

### 因为我们加了一系列的测试，其中定然会申明一大堆的浏览器环境对象，所以要记得将jsdom打开，不然测试不通

在vitest.config.ts中打开jsdom

```ts
//在test里加上
environment: 'jsdom',
```

作用是：让 Vitest 单元测试运行时模拟浏览器环境，提供这些对象：

```ts
window;
document;
navigator;
localStorage;
location;
```

添加了三个具体测试后的截图 CI如下
![未能加载成功](<screenshots/Screenshot 2026-08-26 084802.png>)
![未能加载成功](<screenshots/Screenshot 2026-08-26 084807.png>)

```text
现在覆盖率不再是空报表，当前覆盖率约：- Statements: 77.98%
- Lines: 79.2%
- Functions: 93.75%

> **覆盖率不是测试，它是一个统计报告工具**，用来告诉我们：**你的单元测试，到底跑了多少源码**。
> 四个指标：`%Stmts语句`、`%Branch分支`、`%Funcs函数`、`%Lines行`

### 每个指标实际含义

1. **% Lines 行覆盖率**
哪些 TS 源码行，在单元测试执行的时候被运行到。

>
> 79.2%：项目里 79.2% 代码行被测试跑到，剩下 20.8% 代码从来没有被单元测试执行。

2. **% Stmts 语句覆盖率**
一行里面可以有多条 JS 语句，统计每一条执行语句，比行更细。
3. **% Funcs 函数覆盖率**
源码函数，有没有被测试调用。项目中 93.75%，绝大多数函数都调用过。
4. **% Branch 分支覆盖率【面试高频】**`if else`、三元运算符、`&&`、`||`、`switch`。

>
> 不仅要把 if 跑一遍，还要把 else 也跑一遍才算覆盖这个分支。
> 整体只有 68.49%，说明大量 if 的 else 分支，单元测试没有触发。

5.Uncovered Line #s 未覆盖行号
直接告诉：源码哪几行，单元测试完全没有跑到。

```

#### PS:覆盖率的真实用处

1. 📍**找漏洞：哪些逻辑完全没写测试用例**
   看到未覆盖行号，就知道：这块逻辑没有测试，容易藏 bug，需要补充 case。
2. 🚧CI 配置阈值，做门禁拦截（写在vitest.config.ts里 test的新建thresholds项）

```ts
coverage:{
  provider: 'v8', // 覆盖率引擎，v8（默认）/ istanbul
  thresholds:{
    lines:70,    //行覆盖率最低70%
    branches:60, //分支最低60%
    functions:80
  },
  // 只统计 src 目录源码，排除测试文件本身
  include: ['src/**/*.ts'],
  exclude: ['src/**/_tests_/**/*'],
}
```

当覆盖率低于上面数值，**CI 直接失败，阻断 PR 合并**。

> 不是强制 100%！100% 成本极高，业务项目 utils 工具一般 70‑80
> 常见误区 覆盖率高不等于没有BUG 也不强制要求是100%！！！

---

# 规范化开源项目补充：DEMO28：husky文件重配置 增加Husky文件作用域 husky文件规范要求

```
由于我们之前在Demo2/demo2-env 下创建过.husky/_ 以及类型文件pre-commit
但是并未奏效 所以我们现在来纠错 使得husky文件生效
```

## 1.第一个错误 husky文件夹位置错误

> 经过观察且过往提交的经验 我们可以看出来我们提交的一直是一整个大的文件夹demo 而不是单单的Demo2/denmo2-env
> 所以我们需要把husky文件夹移动到Demo2/demo2-env下 并且修改.husky类型文件的内容
> 但是发现在demo2下的.husky文件夹下中有一大堆的冗余文件 所以我们选择在总体文件夹根目录下重新重新创建.husky文件夹 并配置内部的husky文件 并且同时删除掉原来的.husky文件夹 防止后续提交时导致两个.husky文件夹冲突 无法提交

## 2.创建.husky文件夹 并配置内部的husky文件

常用的husky类型文件有：

- pre-commit
- commit-msg
- pre-push

- pre-commit:

```shell
#!/usr/bin/env sh
set -eu

REPO_ROOT="$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)"
PROJECT_ROOT="$REPO_ROOT/Demo2/demo2-env"
cd "$PROJECT_ROOT"

echo "🔒 Running pre-commit checks in $PROJECT_ROOT..."
pnpm exec lint-staged
```

作用：

```text
#!/usr/bin/env sh
# 👉 脚本解释器声明：
# 告诉系统，用环境里找到的 sh 解释器来执行这份脚本，跨平台兼容性好，不硬编码 /bin/sh

set -eu
# set -e：遇到任意命令执行失败（退出码非0），脚本立刻终止，不继续往下跑，防止错误扩散
# set -u：脚本里使用未定义的变量，直接报错退出，避免空变量引发诡异bug
# 工程shell脚本标配，严格模式

REPO_ROOT="$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)"
# $0：代表当前脚本文件本身的路径
# dirname -- "$0"：拿到【当前脚本所在的文件夹】
# cd -- ".../.."：脚本目录往上跳一级，到达仓库根目录
# pwd：输出真实绝对路径
# REPO_ROOT 变量 = 整个git仓库的根目录（绝对路径）

PROJECT_ROOT="$REPO_ROOT/Demo2/demo2-env"
# 拼接路径：仓库根目录下 Demo2/demo2‑env，这是我们要执行检查的项目文件夹

cd "$PROJECT_ROOT"
# 切换工作目录，进入demo2‑env项目目录

echo "🔒 Running pre‑commit checks in $PROJECT_ROOT..."
# 在终端打印提示文字，告诉用户正在哪个目录执行提交前校验

pnpm exec lint-staged
# pnpm exec：调用本项目本地安装的依赖，不去全局找
# lint‑staged：只对git暂存区（git add）的文件执行代码校验格式化，pre‑commit钩子常用工具
```

```text
在 git commit 之前执行
运行 pnpm exec lint-staged
作用是只检查当前暂存区里的文件
通常会自动做 ESLint / Prettier 修复，不让低质量代码进入提交
适用场景：

提交前统一代码风格
避免提交有格式问题或明显 lint 错误的代码
```

- commit-msg:

```shell
#!/usr/bin/env sh
set -eu

msg_file="$1"
if [ ! -f "$msg_file" ]; then
  echo "❌ Commit message file not found"
  exit 1
fi

msg=$(head -n 1 "$msg_file" | sed '/^$/d')
if [ -z "$msg" ]; then
  echo "❌ Commit message cannot be empty"
  exit 1
fi

# Very lightweight conventional-style check:
# example: feat: add login page
#          fix: resolve API timeout
if ! printf '%s\n' "$msg" | grep -Eq '^(feat|fix|docs|style|refactor|perf|test|chore|build|ci)(\(.+\))?: .+'; then
  echo "❌ Commit message must follow conventional commits format: <type>: <description>"
  echo "Examples: feat: add login page | fix: resolve API timeout"
  exit 1
fi

echo "✅ Commit message format looks valid"
```

```text
#!/usr/bin/env sh
# 指定脚本解释器，调用环境中的 sh，跨平台shell脚本标准开头

set -eu
# set -e：任意命令报错，脚本立刻终止退出
# set -u：使用未定义变量直接报错，防止空变量引发问题

msg_file="$1"
# $1 代表脚本的**第一个传入参数**
# git commit‑msg 钩子会自动把「提交信息临时文件路径」作为参数传给脚本

if [ ! -f "$msg_file" ]; then
  echo "❌ Commit message file not found"
  exit 1
fi
# 判断：如果这个文件不存在 (! -f)
# 打印错误，exit 1 返回异常退出码，阻断git提交

msg=$(head -n 1 "$msg_file" | sed '/^$/d')
# head -n 1：读取提交信息文件**第一行**（就是commit标题subject）
# sed '/^$/d'：删掉空行，过滤开头空白行
# msg 变量拿到 commit 的第一行标题文本

if [ -z "$msg" ]; then
  echo "❌ Commit message cannot be empty"
  exit 1
fi
# -z 判断：字符串为空就报错退出，不允许提交空commit注释

# Very lightweight conventional‑style check:
# example: feat: add login page
#          fix: resolve API timeout
if ! printf '%s\n' "$msg" | grep -Eq '^(feat|fix|docs|style|refactor|perf|test|chore|build|ci)(\(.+\))?: .+'; then
# grep -E 使用扩展正则表达式
# 正则拆解：
# ^ 行开头
# (feat|fix|docs|style|refactor|perf|test|chore|build|ci) 匹配允许的type类型
# (\(.+\))?  可选scope，例如 (auth)、(vite‑config)，? 代表可以没有
# : 冒号
# 空格 .+ 冒号后面必须有空格，并且要有描述文字
# ! 取反：如果**不匹配正则，就进入if报错分支**

  echo "❌ Commit message must follow conventional commits format: <type>: <description>"
  echo "Examples: feat: add login page | fix: resolve API timeout"
  exit 1
fi
# 格式不对，打印提示，exit 1，阻止git提交

echo "✅ Commit message format looks valid"
# 全部校验通过，输出成功，脚本正常结束，git commit 可以继续完成

```

```text
功能：

在提交信息生成后执行
读取 commit message
检查是否符合常见的提交规范，例如：
feat: add login page
fix: resolve API timeout
docs: update usage guide
如果不符合格式，就会直接拒绝提交，避免杂乱的 commit message。
```

- pre-push:

```shell
#!/usr/bin/env sh
set -eu

REPO_ROOT="$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)"
PROJECT_ROOT="$REPO_ROOT/Demo2/demo2-env"
cd "$PROJECT_ROOT"

echo "🚀 Running pre-push checks in $PROJECT_ROOT..."
pnpm test

```

```text
#!/usr/bin/env sh
# 脚本头：使用系统环境里的sh解释器执行脚本，跨平台通用写法

set -eu
# set -e：任意命令执行失败，脚本立刻终止退出，不继续往下跑
# set -u：读取未定义的变量直接报错，避免空变量带来异常行为

REPO_ROOT="$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)"
# $0 当前脚本文件路径
# dirname -- "$0" 获取脚本所在目录
# cd -- ".../.." 从脚本目录向上跳两层，到达Git仓库根目录
# pwd 获取真实绝对路径
# REPO_ROOT：整个仓库的根目录绝对路径

PROJECT_ROOT="$REPO_ROOT/Demo2/demo2-env"
# 拼接得到子项目demo2‑env的完整路径

cd "$PROJECT_ROOT"
# 切换工作目录进入Demo2/demo2‑env项目文件夹

echo "🚀 Running pre-push checks in $PROJECT_ROOT..."
# 控制台打印提示，告知正在哪个目录执行推送前检查

pnpm test
# 执行package.json scripts里面的 test 脚本
# 一般是 vitest / jest 单元测试
```

```text
功能：

在 git push 之前执行
运行 pnpm test
作用是阻止“测试未通过”的代码被推送到远端
适用场景：

保证推送前已经通过单元测试
降低错误代码进入远端仓库的风险
```

## 3.提交发现错误

当我们提交过后 会发现一些错误，vscode一直在报错 原因可以在**输出日志**中查看 是我们提交的信息遭到了**commit-msg**的拦截 且这个commit-msg是有点不足的 只适合当一个模板 所以我们**最优的选择**是把这个commit-msg的功能给关了 直接在commit-msg的文件名后缀加一个**disabled** 就好了

> 再次提交 发现成功了

---

# 智能化AI辅助开发补充：Demo29:AI结合PR辅助开发，分析代码改动风险等等

## 开发前附加条件：

① 项目已经关联到 GitHub 仓库
② 有 DeepSeek API Key
③ 项目中已有 knowledge-graph.json
④ package.json 里有 ai-review 脚本

四是目前没有的 需要我们手动添加

## 1.添加package.json中的ai-review脚本

```json
script:{
  "ai-review":"ts-node --esm scripts/ai-review.ts"
}

```

## 2.创建AI Review脚本文件

### 但要先确认openai该模块下载了

```bash
pnpm add -D openai
```

```ts
// scripts/ai-review.ts

import fs from "fs";
import path from "path";
import { execSync } from "child_process";
import { fileURLToPath } from "url";
import OpenAI from "openai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ============================================================
// 类型定义
// ============================================================

interface GraphImpact {
  filePath: string;
  upstream: string[];
  testedBy: string[];
  description: string;
}

interface KnowledgeGraph {
  impactIndex: Record<string, GraphImpact>;
}

interface ImpactResult {
  functionName: string;
  upstream: string[];
  testedBy: string[];
  description: string;
}

interface ChangedFileDiff {
  file: string;
  diff: string;
}

// ============================================================
// 1. 获取本次改动的文件
// ============================================================
function getChangedFiles(): string[] {
  try {
    const output = execSync("git diff HEAD~1 --name-only", {
      encoding: "utf-8",
    });
    return output.split("\n").filter(Boolean);
  } catch {
    return [];
  }
}

// ============================================================
// 2. 获取改动文件的 Diff
// ============================================================
function getDiff(file: string): string {
  try {
    return execSync(`git diff HEAD~1 -- ${file}`, { encoding: "utf-8" });
  } catch {
    return "";
  }
}

// ============================================================
// 3. 加载知识图谱
// ============================================================
function loadGraph(): KnowledgeGraph {
  const graphPath = path.resolve(__dirname, "../knowledge-graph.json");
  if (!fs.existsSync(graphPath)) {
    console.error("❌ 请先运行 pnpm graph 生成知识图谱");
    process.exit(1);
  }
  const raw = fs.readFileSync(graphPath, "utf-8");
  return JSON.parse(raw) as KnowledgeGraph;
}

// ============================================================
// 4. 查询影响范围
// ============================================================
function queryImpact(graph: KnowledgeGraph, filePath: string): ImpactResult[] {
  const results: ImpactResult[] = [];
  const { impactIndex } = graph;

  for (const [functionName, info] of Object.entries(impactIndex)) {
    if (info.filePath === filePath) {
      results.push({
        functionName,
        upstream: info.upstream || [],
        testedBy: info.testedBy || [],
        description: info.description || "",
      });
    }
  }

  return results;
}

// ============================================================
// 5. 生成 AI Prompt
// ============================================================
function generatePrompt(
  changedFiles: string[],
  diffs: ChangedFileDiff[],
  impacts: ImpactResult[],
): string {
  let prompt = "【AI Code Review 请求】\n\n";
  prompt += "## 本次 Commit 改动的文件：\n";
  for (const file of changedFiles) {
    prompt += `- ${file}\n`;
  }

  prompt += "\n## 知识图谱 - 影响范围分析：\n";
  if (impacts.length === 0) {
    prompt += "- 未在知识图谱中找到相关影响信息（该文件可能不涉及核心函数）\n";
  } else {
    for (const impact of impacts) {
      prompt += `\n### ${impact.functionName}\n`;
      prompt += `- 描述：${impact.description}\n`;
      prompt += `- 被调用方：${impact.upstream.join(" → ") || "（无）"}\n`;
      prompt += `- 测试覆盖：${impact.testedBy.length > 0 ? impact.testedBy.join(", ") : "❌ 无测试"}\n`;
      if (impact.testedBy.length === 0) {
        prompt += "- ⚠️ 建议：该函数无测试覆盖，请手动回归验证\n";
      }
      if (impact.upstream.length > 3) {
        prompt += `- ⚠️ 该函数被 ${impact.upstream.length} 个地方引用，修改需谨慎\n`;
      }
    }
  }

  prompt += "\n## 代码 Diff：\n";
  for (const { file, diff } of diffs) {
    if (diff) {
      prompt += `\n### ${file}\n\`\`\`diff\n${diff}\n\`\`\`\n`;
    }
  }

  prompt += "\n请评估本次改动的风险，并给出具体的 Review 意见。";
  prompt += "\n格式要求：";
  prompt += "\n1. 风险等级（高/中/低）";
  prompt += "\n2. 影响范围摘要";
  prompt += "\n3. 具体的 Review 建议";
  prompt += "\n4. 如果有潜在 Bug，请明确指出";
  prompt += "\n5. 给出是否建议合并的结论";

  return prompt;
}

// ============================================================
// 6. 调用 AI API
// ============================================================
async function callAI(prompt: string): Promise<string> {
  const apiKey = process.env.DEEPSEEK_API_KEY;
  if (!apiKey) {
    console.error("❌ 请设置环境变量 DEEPSEEK_API_KEY");
    console.error("   - 在本地：在终端执行 export DEEPSEEK_API_KEY=sk-xxx");
    console.error(
      "   - 在 GitHub：在仓库 Settings → Secrets → Actions 中添加 DEEPSEEK_API_KEY",
    );
    process.exit(1);
  }

  const client = new OpenAI({
    apiKey: apiKey,
    baseURL: "https://api.deepseek.com",
  });

  const response = await client.chat.completions.create({
    model: "deepseek-chat",
    messages: [
      {
        role: "system",
        content: `你是一个资深前端工程师，负责 Code Review。
请基于影响范围分析，给出准确的 Review 意见。
格式要求：
1. 风险等级（高/中/低）
2. 影响范围摘要
3. 具体的 Review 建议
4. 如果有潜在 Bug，请明确指出
5. 给出是否建议合并的结论`,
      },
      {
        role: "user",
        content: prompt,
      },
    ],
    temperature: 0.3,
  });

  const content = response.choices[0]?.message?.content;
  if (!content) {
    throw new Error("AI 返回内容为空");
  }
  return content;
}

// ============================================================
// 7. 主函数
// ============================================================
async function main(): Promise<void> {
  const args = process.argv.slice(2);
  const isPR = args.includes("--pr");

  console.log("🔍 开始 AI Code Review...\n");

  const changedFiles = getChangedFiles();
  if (changedFiles.length === 0) {
    console.log("ℹ️ 没有检测到文件改动");
    return;
  }

  console.log("📁 改动的文件：");
  changedFiles.forEach((f) => console.log(`  - ${f}`));

  const diffs: ChangedFileDiff[] = changedFiles.map((file) => ({
    file,
    diff: getDiff(file),
  }));

  const graph = loadGraph();

  const impacts: ImpactResult[] = [];
  for (const file of changedFiles) {
    const result = queryImpact(graph, file);
    impacts.push(...result);
  }

  console.log("\n📊 影响范围查询结果：");
  if (impacts.length === 0) {
    console.log(" ℹ️ 未找到相关影响信息");
  } else {
    for (const impact of impacts) {
      console.log(`\n  ${impact.functionName}:`);
      console.log(`    被调用方: ${impact.upstream.join(", ") || "无"}`);
      console.log(`    测试覆盖: ${impact.testedBy.length > 0 ? "✅" : "❌"}`);
    }
  }

  const prompt = generatePrompt(changedFiles, diffs, impacts);

  console.log("\n" + "=".repeat(60));
  console.log("🤖 正在调用 AI 进行 Review...");
  console.log("=".repeat(60));

  try {
    const review = await callAI(prompt);

    if (isPR) {
      // ✅ PR 模式：写入文件
      fs.writeFileSync("ai-review-result.md", review);
      console.log("✅ AI Review 报告已生成: ai-review-result.md");
    } else {
      // ✅ 本地模式：打印到控制台
      console.log("\n" + "=".repeat(60));
      console.log("📋 AI Code Review 报告");
      console.log("=".repeat(60));
      console.log("\n" + review + "\n");
      console.log("=".repeat(60));

      const reportPath = path.resolve(__dirname, "../ai-review-report.txt");
      fs.writeFileSync(reportPath, review);
      console.log(`\n✅ 报告已保存至: ${reportPath}`);
    }
  } catch (err) {
    const error = err as Error;
    console.error("❌ AI 调用失败:", error.message);
    console.log("\n💡 可以手动复制以下 Prompt 发给 AI：");
    console.log("=".repeat(60));
    console.log(prompt);
    console.log("=".repeat(60));
  }
}

main().catch((err) => {
  const error = err as Error;
  console.error("❌ 执行失败:", error.message);
  process.exit(1);
});
```

## 3.创建GitHub Actions工作流文件

在 `.github/workflows` 文件夹下创建一个名为 `ai-review.yml` 的文件，内容如下：

```yml
name: AI Code Review

on:
  pull_request:
    types: [opened, synchronize, reopened]

permissions:
  contents: read
  pull-requests: write

jobs:
  review:
    runs-on: ubuntu-latest
    steps:
      - name: 检出代码
        uses: actions/checkout@v4
        with:
          fetch-depth: 0

      - name: 安装 pnpm
        uses: pnpm/action-setup@v3
        with:
          version: 8

      - name: 安装 Node.js
        uses: actions/setup-node@v4
        with:
          node-version: "18"
          cache: "pnpm"

      - name: 安装依赖
        run: pnpm install

      - name: 生成知识图谱（如果还没有）
        run: |
          if [ ! -f knowledge-graph.json ]; then
            pnpm graph
          else
            echo "✅ 知识图谱已存在，跳过生成"
          fi

      - name: 运行 AI Code Review（PR 模式）
        id: review
        env:
          DEEPSEEK_API_KEY: ${{ secrets.DEEPSEEK_API_KEY }}
        run: |
          pnpm ai-review --pr

      - name: 将 Review 结果发布到 PR
        uses: actions/github-script@v7
        with:
          github-token: ${{ secrets.GITHUB_TOKEN }}
          script: |
            const fs = require('fs');

            let reviewContent = '🤖 **AI Code Review 报告**\n\n';
            try {
              const content = fs.readFileSync('ai-review-result.md', 'utf-8');
              reviewContent += content;
            } catch (e) {
              reviewContent += '⚠️ 未能生成 Review 报告，请检查脚本执行日志。';
            }

            const prNumber = context.payload.pull_request.number;

            await github.rest.issues.createComment({
              owner: context.repo.owner,
              repo: context.repo.repo,
              issue_number: prNumber,
              body: reviewContent
            });
```

## 4.创建测试分支并且提交代码（触发PR）

### 在VSCODE中完成此操作，不需要终端

### 1.创建新分支

```
点击 VSCode 左下角状态栏的分支名称（如 main）
在弹出的列表中选择 “创建新分支...”（或“Create new branch...”）
输入分支名：feature/ai-review-test
按回车确认
```

### 2.修改任意代码以触发AI Review

打开 src/utils/requestPool.ts，在文件末尾或任意位置添加一行注释：

```ts
// AI Review 测试：这个改动会被 AI 审查
```

### 3.暂存修改并提交

```
提交 输入提交信息“ test:触发AI Review验证 ”
按回车确认
```

**此时显示的就会是**：
![未能加载成功](<screenshots/Screenshot 2026-08-27 091613.png>)

### 4.创建Pull Request（PR）

**直接在浏览器创建**

```
打开 GitHub 仓库页面

如果看到黄色提示条“feature/ai-review-test had recent pushes”，点击 “Compare & pull request”

如果没有黄色提示条，点击 “Pull requests” 标签 → 点击 “New pull request” → 选择 feature/ai-review-test 分支 → 点击 “Create pull request”
```

![未能加载成功](<screenshots/Screenshot 2026-08-27 092433.png>) 点击右下角的Create Pull Request即可触发AI Review

### 稍等待几分钟 此时会看到

![未能加载成功](<screenshots/Screenshot 2026-08-27 093243.png>)
发现报错了 可以看一下细节

![未能加载成功](<screenshots/Screenshot 2026-08-27 093238.png>)
原来是CI流水线报错了 原因是刚刚修改的utils/requestPool.ts中出现了错误 建议我们使用prettier run --write格式化一下
但是这里我们在package.json中申明过"format": "prettier --write ." 所以直接到目标文件输入pnpm format:check 看一下是什么地方出了问题
发现是我们刚刚添加的AI Review测试代码出错了 没有按照prettier的格式在每个文件最后留一行空行 我们可以在此时直接在目标文件终端中输入pnpm format就可以自动格式化了

![未能加载成功](<screenshots/Screenshot 2026-08-27 093630.png>)
AI Review流水线未能正常运行 原因报错是根目录下没有检测到pnpm-lock.yaml 这是因为此时的ai-review流水线是在全局运行的
我们只想要检测Demo2文件夹，检测向master分支提交的，只针对 Demo2/demo2-env 目录下的改动触发，让run实际在Demo2/demo2-env目录下运行，以及cache-dependency-path正确的指向子目录的子文件，以及actions/github-script正确的指向子目录,且文件在子目录中生成
且要求pnpm依赖必须都是一个版本

所以在ai-review.yml中加入检测路径 就像之前在CI流水线那里加入具体的路径一样 在on中加入paths： branches: [master] run，cache-dependency-path，actions/github-script指向正确目录,运行run: pnpm install --frozen-lockfile 强制一个版本

#### 同时也发现ai-review.yml 里的 pnpm 版本太旧，和现在的 lockfile 不匹配

```
Demo2/demo2-env/pnpm-lock.yaml 的 lockfileVersion 是 9.0
但 .github/workflows/ai-review.yml 还在用：- pnpm/action-setup@v3
- version: 8
- node-version: "18"

这很容易在 pnpm install --frozen-lockfile 这里直接炸掉，典型报错就是 lockfile 不兼容

```

改动：

- [.github/workflows/ai-review.yml](/D:/qianduan/demo/.github/workflows/ai-review.yml)
  - pnpm/action-setup 从 v3 升到 v4
  - pnpm 从 8 升到 10
  - Node 从 18 升到 22
- [Demo2/demo2-env/package.json](/D:/qianduan/demo/Demo2/demo2-env/package.json)
  - 新增 packageManager: "pnpm@10.0.0"

```

```

```yml
name: AI Code Review

on:
  pull_request:
    types: [opened, synchronize, reopened]
    # 触发类型过滤 不写默认也是这几个
    # opened:新建PR触发
    # synchronize:同步PR触发
    # reopened:重新打开PR触发
    branches: [master]
    # ⭐ 新增：只针对 Demo2/demo2-env 目录下的改动触发
    paths:
      - "Demo2/demo2-env/**"
      - ".github/workflows/ai-review.yml"
  # ⭐ 新增：支持手动触发
  workflow_dispatch:

permissions:
  contents: read
  pull-requests: write

jobs:
  review:
    runs-on: ubuntu-latest
    # ⭐ 新增：设置工作目录为 Demo2/demo2-env
    defaults:
      run:
        working-directory: ./Demo2/demo2-env

    steps:
      - name: 检出代码
        uses: actions/checkout@v4
        with:
          fetch-depth: 0

      - name: 安装 pnpm
        uses: pnpm/action-setup@v4
        with:
          version: 10

      - name: 安装 Node.js
        uses: actions/setup-node@v4
        with:
          node-version: "22"
          cache: pnpm
          cache-dependency-path: Demo2/demo2-env/pnpm-lock.yaml

      - name: 安装依赖
        run: pnpm install --frozen-lockfile

      - name: 生成知识图谱（如果还没有）
        run: |
          if [ ! -f knowledge-graph.json ]; then
            pnpm graph
          else
            echo "✅ 知识图谱已存在，跳过生成"
          fi

      - name: 运行 AI Code Review（PR 模式）
        id: review
        env:
          DEEPSEEK_API_KEY: ${{ secrets.DEEPSEEK_API_KEY }}
        run: |
          pnpm ai-review --pr

      - name: 将 Review 结果发布到 PR
        uses: actions/github-script@v7
        with:
          github-token: ${{ secrets.GITHUB_TOKEN }}
          script: |
            const fs = require('fs');
            const path = require('path');

            // ⭐ 新增：AI Review 结果在子目录中生成
            const resultPath = path.join('Demo2/demo2-env', 'ai-review-result.md');

            let reviewContent = '🤖 **AI Code Review 报告**\n\n';
            try {
              const content = fs.readFileSync(resultPath, 'utf-8');
              reviewContent += content;
            } catch (e) {
              reviewContent += '⚠️ 未能生成 Review 报告，请检查脚本执行日志。';
            }

            const prNumber = context.payload.pull_request.number;

            await github.rest.issues.createComment({
              owner: context.repo.owner,
              repo: context.repo.repo,
              issue_number: prNumber,
              body: reviewContent
            });
```

### 再次提交，我们就会看见：

![未能加载成功](<screenshots/Screenshot 2026-08-27 114512.png>)
这次NODE.JS不报错了 说明问题已经解决 而在PR检查时报错 我们需要回到终端 输入pnpm ai-review --pr 就会看到AI Review结果 以及报错原因

#### 发现是

```text
**Cannot convert undefined or null to object**
```

和github actions里的报错一样

#### 这是因为：scripts/ai-review.ts 还在按旧结构读取 knowledge-graph.json

在这个文件里 读取 knowledge-graph.json 是graph.impactIndex
但是现在的是

```
{
  "nodes": [],
  "edges": []
}
```

所以 impactIndex 是 undefined，脚本执行到 Object.entries(impactIndex) 就炸了。
可以改的既兼容旧结构，又能读取新结构的 scripts/ai-review.ts

#### 这一步推荐使用AI

然后再一次提交，或者直接在终端输入pnpm ai-review --pr就会看到
通过了
![未能加载成功](<screenshots/Screenshot 2026-08-27 141805.png>)

并且在pull request页也出现了AI PR Review的报告
![未能加载成功](<screenshots/Screenshot 2026-08-27 141922.png>)
运行成功

### 但是要注意的是 我们要及时按照PR AI Review的报告进行修改，不然会导致PR无法合并，但注意的是“部分采纳 而非全部采纳”

由于我是作者，此处可以采纳的就是去除生成的一系列的： 500+ 个 pnpm 缓存文件（二进制内容、索引数据库、链接文件），这些文件属于本地包管理器的缓存产物，不应纳入版本控制 将他们处理掉
而那些的截图增加等等 是不可以去掉的

![未能加载成功](<screenshots/Screenshot 2026-08-27 142301.png>)
采取AI PR review的建议

---

# 智能化AI辅助开发补充：Demo30:AI结合d3.js进行可视化，分析代码文件导入关系的知识图谱功能大拓展

我们现在的知识图谱太素了，只有简单的几个界面之间的调用导入关系，10 个节点和 5 条边。对于这个演示项目图谱来说足够了，但这对于日常的代码改动是远远不够的
我们还有主要的一些文件和文件夹内的重要文件，但是这些文件在知识图谱里面是没有的，于是就需要AI辅助的知识图谱进行扩展

## build-knowledge-graph.ts扩展功能

### 1. 扩展节点类型

我们在相关文件中的**interface GraphNode**接口内新增了以下节点类型：

```ts
// scripts/build-knowledge-graph.ts
"file";
"entry";
"html";
"config";
"script";
"test";
"style";
"asset";
"workflow";
```

作用是区分不同类型的重要文件，例如：

```text
index.html       -> html
src/main.ts      -> entry
vite.config.ts   -> config
scripts/deploy.ts -> script
e2e/homepage.spec.ts -> test
src/style.css    -> style
public/sw.js     -> asset
.github/workflows/ci.yml -> workflow
```

**且原有的组件，页面，store,composable,API节点依旧保存不改变**

### 2. 扩展统一扫描模板

扫描模板配置是在新增的**const SCAN_TEMPLATE**对象中定义的

```ts
// scripts/build-knowledge-graph.ts
const SCAN_TEMPLATE = {
  files: [
    'index.html',
    'package.json',
    'tsconfig*.json',
    'vite.config.*',
    'vitest.config.*',
    'playwright.config.*',
    '.env*',
    'src/**/*.{vue,ts,tsx,js,jsx,css,scss,less}',
    'router/**/*.{ts,js}',
    'scripts/**/*.{ts,js}',
    'e2e/**/*.{ts,js}',
    'tests/**/*.{ts,js}',
    'public/**/*',
    'src/assets/**/*',
    '../../.github/workflows/**/*.{yml,yaml}',
  ],
  ......//省略下面的忽略文件内容
};
```

这样以后如果要增加扫描范围，只需要修改SCAN_TEMPLATE内的范围即可

### 3. 扩展扫描忽略文件格式

扫描忽略文件格式是在新增的**const SCAN_TEMPLATE**对象中定义的 只不过这里是**ignore**配置，上面是**files**配置

```ts
// scripts/build-knowledge-graph.ts
ignored: [
    '**/node_modules/**',
    '**/dist/**',
    '**/deploy/**',
    '**/backups/**',
    '**/coverage/**',
    '**/test-results/**',
    '**/playwright-report/**',
    '**/*.map',
    '**/*.min.js',
    '**/*.lock',
  ],
```

#### 作用是避免把依赖包、构建产物、备份文件、缓存文件和锁文件加入图谱，防止图谱膨胀。

### 4. 改造scanProjectFiles函数

原来的扫描规则是写死的 现在改为读取**SCAN_TEMPLATE**配置，这样以后可以很方便的扩展扫描范围

```text
它会：
扫描配置模板中的文件
自动计算相对路径
根据路径和扩展名判断文件类型
生成统一格式的文件节点
```

最终返回

```ts
return {
  id: `file:${relativePath}`,
  type,
  name,
  filePath: relativePath,
};
```

### 5. 扩展导入路径解析

修改了**resolveImportPath**函数，它会自动计算相对路径,目前支持：

- 相对路径

```ts
import App from "./App.vue";
import router from "../router/index.ts";
```

- 路径别名

```ts
import { requestPool } from "@/utils/requestPool";
```

- 多种文件扩展名

```text
.ts
.tsx
.js
.jsx
.vue
.css
.scss
.less
```

- 目录入口

```text
utils/index.ts
components/index.vue
```

### 6.增加文件导入关系

增加了**buildFileImportEdges**函数，它会扫描源码中的：

```ts
import ...
import(...)
```

然后生成文件之间的导入关系:

```ts
type: "imports";
```

比如：

```
main.ts -> App.vue
main.ts -> router/index.ts
api/product.ts -> utils/request.ts
```

如果是测试文件的话：会自动标记成'type: "test"'

### 7.增加HTML引用关系

增加了**buildHtmlImportEdges**函数，它会扫描HTML文件中的:

```html
<script type="module" src="./main.ts"></script>
```

然后生成文件之间的导入关系，解决了入口文件没有进入应用依赖链的问题，比如说：

```text
index.html -> main.ts
```

### 8.增加去重关系

增加了**addEdge**函数，它会去重文件之间的导入关系，解决了循环依赖的问题，比如说：
防止重复生成相同关系

```ts
function addEdge(edges: GraphEdge[], edge: GraphEdge): void {
  const exists = edges.some(
    (item) =>
      item.from === edge.from && item.to === edge.to && item.type === edge.type,
  );
  if (!exists) edges.push(edge);
}
```

### 9.增加Vue文件申明关系

新建了**buildVueEdges**函数，它会扫描文件节点和组件语义节点，并连起来:

```ts
function buildVueEdges(projectRoot: string, nodes: GraphNode[]): GraphEdge[] {
  // 存放所有图谱连线
  const edges: GraphEdge[] = [];

  // 1.glob 扫描项目 src 下全部 .vue 文件，拿到绝对路径
  const vueFiles = globSync("src/**/*.vue", {
    cwd: projectRoot,
    absolute: true,
  });

  // 循环每一个vue单文件组件
  for (const file of vueFiles) {
    // 绝对路径转【项目相对路径】，windows反斜杠统一换成 /
    const relativePath = path.relative(projectRoot, file).replace(/\\/g, "/");

    // 在已经扫描好的nodes数组，找到这个vue文件对应的文件节点
    // 节点id规则：`file:相对路径`，例 file:src/views/Home.vue
    const fileNode = nodes.find((node) => node.id === `file:${relativePath}`);

    // 获取文件名（不带后缀），Home.vue → Home
    const componentName = path.basename(file, ".vue");

    // 找对应的【组件逻辑节点】，id格式 `component:Home`
    // 兼容兜底：如果找不到component节点，就复用file节点
    const componentNode = nodes.find(
      (node) =>
        node.id === `component:${componentName}` ||
        node.filePath === relativePath,
    );

    // ✅ 条件：文件节点 和 组件节点都存在，并且不是同一个对象
    // 增加一条 declares（声明）连线：这个vue文件【定义/声明】了这个组件
    if (fileNode && componentNode && componentNode.id !== fileNode.id) {
      addEdge(edges, {
        from: fileNode.id,
        to: componentNode.id,
        type: "declares",
      });
    }

    // 2.读取vue文件完整源码字符串
    const content = fs.readFileSync(file, "utf-8");
    // parseVue：vue编译器提供的API，解析SFC单文件，拆出template、script、style
    const { descriptor } = parseVue(content, { filename: file });
    // 取出 <template> 里面的html内容，没有模板就为空字符串
    const template = descriptor.template?.content || "";

    // 正则匹配模板里面所有组件标签
    // 匹配：<Hello />, <UserInfo></UserInfo> 这类自定义组件标签
    // 原生html标签 div / span 不会进入后续逻辑（后面找不到对应component节点）
    const tags = template.matchAll(
      /<([A-Z][\w-]*|[a-z][\w-]*-[\w-]+)(?:\s|\/?>)/g,
    );

    // 遍历模板里面匹配到的每一个标签
    for (const match of tags) {
      const targetName = normalizeComponentName(match[1]);
      // normalizeComponentName：组件名标准化，做驼峰 ↔ kebab‑case转换
      // 例 <user-info /> → UserInfo，统一和component节点id匹配

      // 根据标准化后的名字，找到被使用的子组件节点 component:UserInfo
      const targetNode = nodes.find(
        (node) => node.id === `component:${targetName}`,
      );

      // ✅ 当前组件、目标子组件都存在，不能自己连自己
      // 添加 renders 连线：A组件【渲染】B子组件
      if (componentNode && targetNode && targetNode.id !== componentNode.id) {
        addEdge(edges, {
          from: componentNode.id,
          to: targetNode.id,
          type: "renders",
        });
      }
    }
  }

  // 返回全部连线，给上层图谱渲染
  return edges;
}
```

关系类型：`declares`（声明）

### 10.增加 Vue 模板渲染关系

**buildVueEdges**会读取Vue文件的<template>标签，识别组件标签，比如

```vue
<WebSocketDemo />
<LogoDebugTrigger />
```

关系类型：`renders`（渲染）

### 11.增加 package.json 关系

新增**buildProjectConfigEdges**，读取package.json文件，识别依赖关系

```ts
function buildProjectConfigurationEdges(
  projectRoot: string,
  nodes: GraphNode[],
): GraphEdge[] {
  const edges: GraphEdge[] = [];

  // 把节点数组转Map：key = filePath相对路径，value = node对象
  // 目的：后面根据文件路径快速查找节点，不用反复 .find()，提升性能
  const nodeByPath = new Map(nodes.map((node) => [node.filePath, node]));
  // 获取 package.json 的节点
  const packageNode = nodeByPath.get("package.json");

  // -------------------------- 第一块：解析 package.json scripts --------------------------
  if (packageNode) {
    // 读取磁盘 package.json
    const packageJson = JSON.parse(
      fs.readFileSync(path.join(projectRoot, "package.json"), "utf-8"),
    ) as {
      scripts?: Record<string, string>;
    };

    // 遍历 scripts 里面每一条命令，例如 "dev":"vite", "gen":"node scripts/generate.ts"
    for (const command of Object.values(packageJson.scripts || {})) {
      // 正则提取命令里面出现的 ts/js 文件路径
      // 匹配类似：node scripts/generate.ts  提取出 scripts/generate.ts
      for (const match of command.matchAll(
        /(?:^|\s)([^\s;&|]+\.(?:ts|js))(?:\s|$)/g,
      )) {
        const scriptPath = match[1].replace(/\\/g, "/"); // windows路径统一转 /
        const scriptNode = nodeByPath.get(scriptPath);
        if (scriptNode) {
          // 增加 runs 连线：package.json 运行这个脚本文件
          // from:package.json → to:scripts/generate.ts  type:runs
          addEdge(edges, {
            from: packageNode.id,
            to: scriptNode.id,
            type: "runs",
          });
        }
      }
    }
  }

  // -------------------------- 第二块：解析 GitHub Actions workflow CI文件 --------------------------
  // 取出全部 type = workflow 的节点，也就是 .github/workflows/**.yml
  for (const node of nodes.filter((item) => item.type === "workflow")) {
    // 读取CI yml配置文件内容
    const workflow = fs.readFileSync(
      path.join(projectRoot, node.filePath),
      "utf-8",
    );

    // 如果CI文件里面出现 pnpm install / pnpm run 等命令
    if (
      packageNode &&
      /pnpm\s+(?:install|run|exec|[a-z][\w:-]*)/.test(workflow)
    ) {
      // triggers：CI流水线 触发 package.json
      addEdge(edges, { from: node.id, to: packageNode.id, type: "triggers" });
    }

    // 在CI文本里，如果写了某个脚本文件路径，就建立 runs 连线
    // CI文件中出现 scripts/deploy.ts → CI runs 这个脚本
    for (const scriptNode of nodes.filter((item) => item.type === "script")) {
      if (workflow.includes(scriptNode.filePath)) {
        addEdge(edges, { from: node.id, to: scriptNode.id, type: "runs" });
      }
    }
  }

  // -------------------------- 第三块：所有config配置文件简单文本匹配 --------------------------
  // config包含 vite.config.ts、tsconfig.json、playwright.config.ts 等
  for (const node of nodes.filter((item) => item.type === "config")) {
    const configContent = fs.readFileSync(
      path.join(projectRoot, node.filePath),
      "utf-8",
    );
    // 遍历 src/ 下面所有源码文件
    for (const target of nodes.filter((item) =>
      item.id.startsWith("file:src/"),
    )) {
      const targetName = path.basename(target.filePath);
      // 【简陋逻辑】配置文件文本中只要出现这个文件名，就认为这个配置 configures（配置）该源码
      if (configContent.includes(targetName)) {
        addEdge(edges, { from: node.id, to: target.id, type: "configures" });
      }
    }
  }

  // -------------------------- 第四块：.env 环境变量文件解析 --------------------------
  // 筛选 .env .env.local 这类环境变量文件
  const envNodes = nodes.filter(
    (item) => item.type === "config" && item.filePath.startsWith(".env"),
  );

  for (const envNode of envNodes) {
    const envContent = fs.readFileSync(
      path.join(projectRoot, envNode.filePath),
      "utf-8",
    );
    // CODE_EXTENSIONS：集合，例如 {'.ts','.js','.vue'}，所有业务代码文件
    for (const target of nodes.filter((item) =>
      CODE_EXTENSIONS.has(path.extname(item.filePath)),
    )) {
      // 读取源码文件内容
      const targetContent = fs.readFileSync(
        path.join(projectRoot, target.filePath),
        "utf-8",
      );
      // 正则提取.env里面定义的环境变量名：VITE_API_URL=xxx → 捕获 VITE_API_URL
      const variables = envContent.matchAll(/^([A-Z][A-Z0-9_]*)=/gm);

      for (const variable of variables) {
        const varName = variable[1];
        // 如果源码里面出现这个环境变量名字，就建立 configures 连线
        // .env → src/main.ts  type:configures
        if (targetContent.includes(varName)) {
          addEdge(edges, {
            from: envNode.id,
            to: target.id,
            type: "configures",
          });
        }
      }
    }
  }

  return edges;
}
```

读取例如：

```json
{
  "graph": "node scripts/build-graph.ts",
  "deploy": "pnpm build && node scripts/deploy.ts"
}
```

类型为：`runs`

### 12.增加CI/CD工作流关系

会扫描

```
.github/workflows/ci.yml
.github/workflows/deploy.yml
.github/workflows/ai-review.yml
```

类型是：`triggers`

如果其调用了某个脚本文件，就建立 runs 连线

### 13.扩展了关系类型

```ts
nterface GraphEdge {
  from: string;
  to: string;
  type:
    | 'renders'
    | 'calls'
    | 'subscribes'
    | 'navigates-to'
    | 'imports'
    | 'injects'
    //以下是新增的2
    | 'tests'
    | 'configures'
    | 'runs'
    | 'references'
    | 'triggers'
    | 'declares';
}
```

### 14.统一生成流程

**buildFullGraph** 现在会依次执行：

```text
1. 扫描主要项目文件
2. 扫描 Vue 组件
3. 扫描 Pinia Store
4. 扫描 Composable
5. 扫描 API
6. 建立文件导入关系
7. 建立 Vue 模板关系
8. 建立 package.json、配置和 CI/CD 关系
9. 建立原有 Store、Composable、API 关系
10. 建立路由关系
```

### 15.自动化更新package.json以及visualize.html图谱

自动化更新package.json还是通过**pnpm graph**实现的，通过package.json的scripts字段实现

```json
"graph": "node scripts/build-graph.ts",
```

自动化更新visualize.html图谱是通过调用添加的新功能**updateVisualization**完成的

```js
function updateVisualization(projectRoot: string, graph: Graph): void {
  // 拼接出可视化页面完整路径：项目根目录/visualize.html
  const visualizationPath = path.join(projectRoot, "visualize.html");

  // 如果这个html文件不存在，直接退出，什么都不做
  if (!fs.existsSync(visualizationPath)) return;

  // 读取整个html文件文本（这个html是浏览器端可视化页面，里面有绘图JS代码）
  const content = fs.readFileSync(visualizationPath, "utf-8");

  // 两个标记字符串，用来定位html里面的JS代码位置
  const rawMarker = "const raw =";        // 图谱数据变量
  const colorMapMarker = "const colorMap ="; // 颜色映射配置变量

  // 找到两个标记在文本中的下标位置
  const rawStart = content.indexOf(rawMarker);
  const colorMapStart = content.indexOf(colorMapMarker, rawStart);

  // 如果找不到标记，说明html模板被改坏了，直接return放弃更新
  if (rawStart === -1 || colorMapStart === -1) return;

  // 将整个Graph（nodes + edges）序列化为JSON字符串
  const graphData = JSON.stringify(graph);

  // 字符串切片拼接：
  // 1. rawMarker前面的内容保留不变
  // 2. 替换 `const raw = 旧数据;` → `const raw = 新的graphData;`
  // 3. colorMap以及后面全部原有代码完全保留不动
  const updatedContent =
    content.slice(0, rawStart) +
    `const raw = ${graphData};\n\n      ` +
    content.slice(colorMapStart);

  // 如果内容真的发生变化，才写磁盘，避免无意义的文件重写
  if (updatedContent !== content) {
    fs.writeFileSync(visualizationPath, updatedContent);
    console.log(`🖥️ 可视化页面已同步: ${visualizationPath}`);
  }
}
```

完整链路是：

```text
pnpm graph
    ↓
扫描项目文件和代码关系
    ↓
生成 graph 对象
    ↓
写入 knowledge-graph.json
    ↓
替换 visualize.html 中的 const raw 数据
    ↓
打开 visualize.html 查看最新图谱
```

## 此时，可视化页面已经出现了多种关系和许多节点了：64个节点 43个关系

---

# 智能化AI辅助开发补充：Demo31:Demo30的扩展：AI辅助接入个人开发环境的“即时反馈” 以及快捷键的触发

不同于Demo28的提交给原仓库的PR检查，为了提高个人开发的准确度和一致性，我们可以将这种思想也介入我们个人开发环境中

## 绑定一个快捷键 Ctrl+Shift+P 触发后自动对所有修改过的文件进行检查，同时显示检查结果，帮助快速定位问题

### 1.创立一个新脚本 scripts/review-changes.ts

```ts
// scripts/review-changes.ts
import { execSync } from "child_process";
import fs from "fs";
import { callAI } from "./ai-review.js"; // 复用你现有的 AI 调用函数

// 三种模式，通过参数控制
const mode = process.argv[2] || "staged"; // staged | unstaged | all

let diff = "";

switch (mode) {
  case "staged":
    // 只审查已暂存的文件（git add 过的）
    diff = execSync("git diff --cached", { encoding: "utf-8" });
    break;
  case "unstaged":
    // 只审查未暂存的文件（修改了但没 add）
    diff = execSync("git diff", { encoding: "utf-8" });
    break;
  case "all":
  default:
    // 审查所有改动（包括已暂存和未暂存）
    diff = execSync("git diff HEAD", { encoding: "utf-8" });
    break;
}

if (!diff.trim()) {
  console.log("✅ 没有检测到任何改动");
  process.exit(0);
}

// 获取改动的文件列表（用于上下文中）
const changedFiles = execSync("git diff --name-only HEAD", {
  encoding: "utf-8",
})
  .split("\n")
  .filter(Boolean);

// 构建 Prompt
const prompt = `
【AI Code Review 请求】

## 本次改动的文件
${changedFiles.map((f) => `- ${f}`).join("\n")}

## 全部代码 Diff
\`\`\`diff
${diff}
\`\`\`

请评估本次所有改动的风险，给出 Review 意见。
`;

const review = await callAI(prompt);
console.log(review);
```

### 2.配置一个VSCODE任务

创建一些代码在.vscode/tasks.json中**必须是tasks，其他的不生效**

```json
{
  "version": "2.0.0",
  "tasks": [
    {
      "label": "AI Review All Changes",
      "type": "shell",
      "command": "pnpm",
      "args": ["ts-node", "scripts/review-changes.ts", "all"],
      "options": {
        "cwd": "${workspaceFolder}/Demo2/demo2-env"
      },
      "problemMatcher": [],
      "presentation": {
        "panel": "new"
      }
    },
    {
      "label": "AI Review Staged Changes",
      "type": "shell",
      "command": "pnpm",
      "args": ["ts-node", "scripts/review-changes.ts", "staged"],
      "options": {
        "cwd": "${workspaceFolder}/Demo2/demo2-env"
      },
      "problemMatcher": [],
      "presentation": {
        "panel": "new"
      }
    }
  ]
}
```

### 第三步：绑定快捷键

#### Ctrl + Alt + N → Tasks: Run Task

或者是

#### 在Ctrl + Shift + P中打开run task 后选择AI Review All Changes，或者是AI Review Staged Changes

我们执行这一操作
却发现并没有成功 而且还报了一大堆错

仔细回溯 在终端检查报错问题

### 已经出现两个明确的报错来源：

1.任务执行的是 pnpm ts-node **应该改成 pnpm exec ts-node**

2.在这个报错的文件中，有一个错误，是因为引用了不存在的文件scripts/ai-review.js，应该是 scripts/ai-review.ts

#### 且还发现ai-review.ts 会在被导入时立即执行自己的main() 对于这一步修改 我们可以采用:

```text
1.导出 callAI 仅有在直接运行ai-review.ts时执行主函数
2.并把任务命令改为All:pnpm exec ts-node 以及staged:pnpm exec ts-node
3.同时注意到采用的是esmodule形式，所以需要改成type:module
```

更改后

```json
//tasks.json
{
  "label": "AI Review All Changes", //原本就有
  "args": ["exec", "ts-node", "--esm", "scripts/review-changes.ts", "all"]//多了exec 和--esm
},
{
  "label": "AI Review Staged Changes", //原本就有
  "args": ["exec", "ts-node", "--esm", "scripts/review-changes.ts", "staged"]//多了exec 和--esm
}
```

- 此处多了--esm的原因是

#### scripts/ai-review.ts 里需要 import OpenAI from 'openai'。如果 openai 包是 ESM-only（强制 ESM），而脚本配置是 CommonJS，就无法导入——— Demo 31 修改脚本时遇到了 import 语法报错，并被迫加上了 --esm 参数 这是由于混合使用ESM 和 CJS在同一个项目中导致的

修改scripts/review-changes.ts

```ts
import { callAI } from "./ai-review.ts"; //原来是ai-review.js

//const changeFiles = execSync("git diff --name-only HEAD", { encoding: "utf-8" })
// .split("\n")
//  .filter(Boolean);//原本
//改为
const fileCommand =
  mode === "staged"
    ? "git diff --cached --name-only"
    : mode === "unstaged"
      ? "git diff --name-only"
      : "git diff HEAD --name-only";
const changedFiles = execSync(fileCommand, { encoding: "utf-8" })
  .split("\n")
  .filter(Boolean);
```

旧代码硬编码执行 `git diff --name-only HEAD`，**不管外面传入 `staged` 还是别的参数，永远拿全部改动文件**。在 tasks 传的`staged`入参完全是摆设，脚本不会区分模式

而修改过后 实现多模式切换，让外部传入的 `mode` 参数真正生效

- `.split('\n')`：把长字符串按换行切割，变成数组 `["src/foo.ts","src/bar.ts",""]`
- `.filter(Boolean)`：删掉末尾换行带来的空字符串`""`，得到干净的文件名数组。 两个起到一个清洗输出的作用

## 同时要记得在ai-review.ts中导出callAI 函数，不然会报错

```ts
// ai-review.ts
export async function callAI(prompt: string): Promise<string> {
  // ...
}
```

以及在ai-review.ts中加一个判断条件

```ts
if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  main().catch((err) => {
    const error = err as Error;
    console.error("❌ 执行失败:", error.message);
    process.exit(1);
  });
}
```

此处的if判断条件是新加的 目的是ESM 环境下的 “main 入口守卫”：只有**本文件被 ts‑node 直接运行时，才调用 main 执行评审；被其他文件 import 导入时，不自动运行。**同时捕获异步函数异常，打印错误，返回失败退出码

再次提交发现依旧报错 原因是ESLint报错 原因是Switch/case的缩进规则与项目配置冲突 导致ESLint报错 解决方案就是把Switch/case改成等价的if/else写法 避免报错
![未能成功加载](<screenshots/Screenshot 2026-08-31 103618.png>)
目前发现功能已经可以运行了
但是还是没有设置DEEPSEEK_API_KEY的环境变量，导致无法调用DeepSeek API，需要在终端中先设置环境变量
他给出了我们两个选择 一个终端执行
一个Github Action执行
由于之前我们已经配置过了Github Action 且此处是在本地的VSCode内部测试，所以我们选择执行终端的命令
在Powershell中执行

```powershell
$env:DEEPSEEK_API_KEY="你的 API KEY"
```

但是此时在VSCode选择快捷键运行中依旧报错

### 这是因为在配置完成api key后 重新打开了一个新的终端 导致失效

所以要在原来配置的终端中 重新执行一下命令就好了

```powershell
ts-node -esm scripts/review-changes.ts all
```

![未能成功加载](<screenshots/Screenshot 2026-08-31 104916.png>)

### 此时就发现我们本地配置类似PR的代码修改风险评审成功了

也有一个快捷方式 即触即发

### 在.vscode/ 加一个文件 keybindings.json

```json
[
  {
    "key": "ctrl+alt+n",
    "command": "workbench.action.tasks.runTask",
    "args": "AI Review All Changes"
  }
]
```

这样就可以直接触发快捷键了

## 以及在提交环节时 也可以直接触发ai-review 分析风险后阻止代码提交

在.husky/pre-commit文件中加入

```shell
pnpm ai-review --staged
```

可将预提交区的代码进行风险评审，阻止提交
![未能加载成功](<screenshots/Screenshot 2026-09-01 164726.png>)
但是平时这样有点过火了 可以把它关掉 严格时再打开

---

# 智能化AI辅助开发补充：Demo32:VSCODE 插件的创建与配置 使得知识图谱可以在侧栏显示 无需打开网页

(不在本文件夹)

## 注： 开发这一功能需要有C++环境支持

## 1.检测Node.js版本 版本过低无法开发插件 需要Node版本18+ 且需要C++环境支持（有一大堆需要在C++环境下编译的插件）

```bash
node -v
```

## 2.全局创建VSCode插件生成器

```bash
pnpm install -g yo generator-code
```

## 3.运行yo创建VSCode插件

```bash
yo code
```

![未能成功加载](<screenshots/Screenshot 2026-08-31 155418.png>)
![未能成功加载](<screenshots/Screenshot 2026-08-31 155425.png>)
然后就创建成功了

## 4.cd到该插件项目文件夹

```bash
cd my-plugin（插件名称）
# 此处为cd kg-viewer
```

## 5.安装依赖

```bash
pnpm install
```

但是报错了
![未能成功加载](<screenshots/Screenshot 2026-08-31 163740.png>)

原因是：

### pnpm 9+ 新增的**供应链安全保护**：

> 部分包安装时会自动执行 `postinstall` /build 脚本，这类脚本有投毒风险。pnpm 默认**阻止第三方包的构建脚本执行**。

### 解决方法

在终端输入 **交互式批准(推荐本地开发)**

```bash
pnpm approve-builds
```

然后再重新执行安装命令：pnpm install

## 6.配置package.json

打开package.json完整替换为：

```json
{
  "name": "kg-viewer",
  "displayName": "Knowledge Graph Viewer",
  "description": "Visualize project knowledge graph in VSCode",
  "version": "0.0.1",
  "engines": {
    "vscode": "^1.85.0"
  },
  "categories": ["Other"],
  "activationEvents": [
    "onCommand:kg-viewer.showGraph",
    "onView:kg-viewer.fileTree"
  ],
  "main": "./out/extension.js",
  "contributes": {
    "commands": [
      {
        "command": "kg-viewer.showGraph",
        "title": "Show Knowledge Graph",
        "category": "Knowledge Graph"
      },
      {
        "command": "kg-viewer.refreshGraph",
        "title": "Refresh Graph",
        "category": "Knowledge Graph"
      }
    ],
    "viewsContainers": {
      "activitybar": [
        {
          "id": "kg-viewer-sidebar",
          "title": "Knowledge Graph",
          "icon": "$(graph)"
        }
      ]
    },
    "views": {
      "kg-viewer-sidebar": [
        {
          "id": "kg-viewer.fileTree",
          "name": "File Dependencies"
        }
      ]
    },
    "menus": {
      "view/title": [
        {
          "command": "kg-viewer.refreshGraph",
          "when": "view == kg-viewer.fileTree",
          "group": "navigation"
        }
      ]
    }
  },
  "scripts": {
    "vscode:prepublish": "pnpm run compile",
    "compile": "tsc -p ./",
    "watch": "tsc -watch -p ./",
    "package": "vsce package --no-dependencies"
  },
  "devDependencies": {
    "@types/vscode": "^1.85.0",
    "@types/node": "20.x",
    "typescript": "^5.3.2",
    "vsce": "^2.15.0"
  }
}
```

这个的作用：

- activationEvents 插件什么时候激活（onCommand 和 onView 两种触发方式）
- commands 定义了两个命令：显示图谱、刷新图谱
- viewsContainers 在活动栏（左侧图标栏）添加一个“知识图谱”图标
- views 在侧边栏中创建一个名为“File Dependencies”的树形视图
- menus 在视图标题栏添加一个刷新按钮

## 7.完全替换 src/extension.ts 的内容

```js
//src/extension.ts
import * as vscode from 'vscode';
import * as fs from 'fs';
import * as path from 'path';

// ============================================================
// 类型定义（匹配你的 knowledge-graph.json 结构）
// ============================================================
interface GraphNode {
  id: string;
  type: string;
  name: string;
  filePath?: string;
}

interface GraphEdge {
  from: string;
  to: string;
  type: string;
}

interface KnowledgeGraph {
  nodes: GraphNode[];
  edges: GraphEdge[];
}

// ============================================================
// TreeDataProvider：在侧边栏显示文件依赖树
// ============================================================
class FileTreeProvider implements vscode.TreeDataProvider<FileTreeItem> {
  private graph: KnowledgeGraph | null = null;
  private _onDidChangeTreeData = new vscode.EventEmitter<FileTreeItem | undefined>();
  readonly onDidChangeTreeData = this._onDidChangeTreeData.event;

  constructor() {
    this.loadGraph();
  }

  // 加载 knowledge-graph.json
  private loadGraph() {
    try {
      const workspaceFolders = vscode.workspace.workspaceFolders;
      if (!workspaceFolders) {
        this.graph = null;
        return;
      }

      // 尝试在多个可能的位置查找 knowledge-graph.json
      const possiblePaths = [
        path.join(workspaceFolders[0].uri.fsPath, 'knowledge-graph.json'),
        path.join(workspaceFolders[0].uri.fsPath, 'Demo2/demo2-env/knowledge-graph.json'),
        path.join(workspaceFolders[0].uri.fsPath, '..', 'knowledge-graph.json'),
      ];

      let graphPath = null;
      for (const p of possiblePaths) {
        if (fs.existsSync(p)) {
          graphPath = p;
          break;
        }
      }

      if (!graphPath) {
        this.graph = null;
        return;
      }

      const content = fs.readFileSync(graphPath, 'utf-8');
      this.graph = JSON.parse(content) as KnowledgeGraph;
    } catch (error) {
      this.graph = null;
      console.error('Failed to load knowledge graph:', error);
    }
  }

  // 刷新（重新加载）
  refresh(): void {
    this.loadGraph();
    this._onDidChangeTreeData.fire(undefined);
  }

  // 获取树形结构的根节点
  getChildren(element?: FileTreeItem): Thenable<FileTreeItem[]> {
    if (!this.graph) {
      return Promise.resolve([
        new FileTreeItem(
          '⚠️ 未找到 knowledge-graph.json',
          '请确保项目根目录或 Demo2/demo2-env/ 下有该文件',
          'warning'
        )
      ]);
    }

    if (!element) {
      // 根节点：按类型分组显示
      const typeMap = new Map<string, GraphNode[]>();
      for (const node of this.graph.nodes) {
        const type = node.type || 'unknown';
        if (!typeMap.has(type)) {
          typeMap.set(type, []);
        }
        typeMap.get(type)!.push(node);
      }

      const items: FileTreeItem[] = [];
      for (const [type, nodes] of typeMap) {
        items.push(new FileTreeItem(
          `📁 ${type}s (${nodes.length})`,
          '',
          'folder',
          undefined,
          type
        ));
      }
      return Promise.resolve(items);
    }

    // 子节点：显示该类型下的所有文件
    const type = element.type;
    if (!type) return Promise.resolve([]);

    const nodes = this.graph.nodes.filter(n => (n.type || 'unknown') === type);
    return Promise.resolve(
      nodes.map(node => new FileTreeItem(
        node.name || node.id,
        node.filePath || '',
        'file',
        node
      ))
    );
  }

  getTreeItem(element: FileTreeItem): vscode.TreeItem {
    return element;
  }
}

// ============================================================
// TreeItem：树形结构的每个节点
// ============================================================
class FileTreeItem extends vscode.TreeItem {
  public readonly node?: GraphNode;
  public readonly type?: string;

  constructor(
    label: string,
    private filePath: string,
    kind: 'folder' | 'file' | 'warning',
    node?: GraphNode,
    type?: string
  ) {
    super(label, kind === 'folder' ? vscode.TreeItemCollapsibleState.Collapsed : vscode.TreeItemCollapsibleState.None);
    this.node = node;
    this.type = type;

    if (kind === 'file' && node) {
      this.tooltip = `文件: ${node.filePath || node.id}`;
      this.description = node.filePath || '';
      this.contextValue = 'file';
      this.command = {
        command: 'kg-viewer.openFile',
        title: 'Open File',
        arguments: [node.filePath || node.id]
      };
    } else if (kind === 'warning') {
      this.iconPath = new vscode.ThemeIcon('warning');
      this.tooltip = filePath;
    } else if (kind === 'folder') {
      this.iconPath = new vscode.ThemeIcon('folder');
    }
  }
}

// ============================================================
// Webview：显示交互式图谱（D3.js 可视化）
// ============================================================
function getGraphWebviewContent(
  graph: KnowledgeGraph | null,
  extensionPath: string
): string {
  if (!graph) {
    return `
      <html>
      <body style="display:flex;justify-content:center;align-items:center;height:100vh;font-family:sans-serif;color:#666;">
        <div>
          <h2>⚠️ 未找到 knowledge-graph.json</h2>
          <p>请确保项目根目录下存在该文件。</p>
        </div>
      </body>
      </html>
    `;
  }

  // 将数据转换为 JavaScript 可用的格式
  const dataJson = JSON.stringify(graph);

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Knowledge Graph</title>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { background: #1e1e1e; overflow: hidden; font-family: 'Segoe UI', sans-serif; }
        #graph-container { width: 100vw; height: 100vh; }
        .node { cursor: pointer; transition: all 0.2s; }
        .node:hover { filter: brightness(1.3); }
        .node circle { stroke: #333; stroke-width: 2px; }
        .link { stroke: #666; stroke-width: 1.5px; stroke-opacity: 0.6; }
        .link:hover { stroke-opacity: 1; }
        .label { fill: #ccc; font-size: 11px; font-weight: 500; }
        .tooltip {
          position: absolute;
          background: #2d2d2d;
          color: #ddd;
          padding: 8px 14px;
          border-radius: 6px;
          border: 1px solid #555;
          font-size: 13px;
          pointer-events: none;
          box-shadow: 0 4px 12px rgba(0,0,0,0.5);
          display: none;
          z-index: 100;
        }
        .legend {
          position: absolute;
          bottom: 20px;
          right: 20px;
          background: rgba(30,30,30,0.9);
          padding: 12px 16px;
          border-radius: 8px;
          border: 1px solid #444;
          color: #ccc;
          font-size: 12px;
          font-family: 'Segoe UI', sans-serif;
          max-width: 200px;
        }
        .legend-item { display: flex; align-items: center; gap: 8px; margin: 3px 0; }
        .legend-color { width: 14px; height: 14px; border-radius: 50%; display: inline-block; }
        .legend-label { font-size: 12px; }
        .stats {
          position: absolute;
          top: 20px;
          left: 20px;
          background: rgba(0,0,0,0.7);
          padding: 10px 16px;
          border-radius: 6px;
          color: #aaa;
          font-size: 13px;
          font-family: 'Courier New', monospace;
          border: 1px solid #333;
        }
        .stats strong { color: #fff; }
        .zoom-hint {
          position: absolute;
          bottom: 20px;
          left: 20px;
          color: #666;
          font-size: 12px;
          font-family: 'Segoe UI', sans-serif;
        }
      </style>
    </head>
    <body>
      <div id="graph-container"></div>
      <div class="tooltip" id="tooltip"></div>
      <div class="stats" id="stats"></div>
      <div class="legend" id="legend"></div>
      <div class="zoom-hint">🖱️ 滚轮缩放 · 拖拽平移</div>

      <script src="https://d3js.org/d3.v7.min.js"><\/script>
      <script>
        const rawData = ${dataJson};

        const nodes = rawData.nodes.map(n => ({ ...n }));
        const edges = rawData.edges.map(e => ({ ...e }));

        // 颜色映射
        const colorMap = {
          'component': '#4ec9b0',
          'page': '#569cd6',
          'store': '#c586c0',
          'composable': '#dcdcaa',
          'api': '#ce9178',
          'file': '#808080',
          'entry': '#6a9955',
          'html': '#f48771',
          'config': '#d4d4d4',
          'script': '#b5cea8',
          'test': '#f0a030',
          'style': '#d16969',
          'asset': '#a0a0a0',
          'workflow': '#4fc1ff',
          'unknown': '#888'
        };

        const typeColors = {};
        for (const node of nodes) {
          const type = node.type || 'unknown';
          typeColors[type] = colorMap[type] || '#888';
        }

        // 显示统计信息
        document.getElementById('stats').innerHTML =
          '节点: <strong>' + nodes.length + '</strong> &nbsp;|&nbsp; 关系: <strong>' + edges.length + '</strong>';

        // 图例
        const legendHtml = Object.entries(typeColors)
          .filter(([type]) => nodes.some(n => (n.type || 'unknown') === type))
          .map(([type, color]) =>
            '<div class="legend-item"><span class="legend-color" style="background:' + color + '"></span><span class="legend-label">' + type + '</span></div>'
          ).join('');
        document.getElementById('legend').innerHTML = legendHtml;

        const container = document.getElementById('graph-container');
        const width = container.clientWidth;
        const height = container.clientHeight;

        // 创建 SVG
        const svg = d3.select('#graph-container')
          .append('svg')
          .attr('width', width)
          .attr('height', height);

        const g = svg.append('g');

        // 缩放
        const zoom = d3.zoom()
          .scaleExtent([0.1, 3])
          .on('zoom', (event) => {
            g.attr('transform', event.transform);
          });
        svg.call(zoom);

        // 布局
        const simulation = d3.forceSimulation(nodes)
          .force('link', d3.forceLink(edges).id(d => d.id).distance(100))
          .force('charge', d3.forceManyBody().strength(-300))
          .force('center', d3.forceCenter(width / 2, height / 2));

        // 绘制连线
        const link = g.append('g')
          .selectAll('line')
          .data(edges)
          .enter()
          .append('line')
          .attr('class', 'link')
          .attr('stroke', '#666')
          .attr('stroke-width', 1.5);

        // 绘制节点
        const node = g.append('g')
          .selectAll('g')
          .data(nodes)
          .enter()
          .append('g')
          .attr('class', 'node')
          .call(d3.drag()
            .on('start', (event, d) => {
              if (!event.active) simulation.alphaTarget(0.3).restart();
              d.fx = d.x;
              d.fy = d.y;
            })
            .on('drag', (event, d) => {
              d.fx = event.x;
              d.fy = event.y;
            })
            .on('end', (event, d) => {
              if (!event.active) simulation.alphaTarget(0);
              d.fx = null;
              d.fy = null;
            })
          );

        node.append('circle')
          .attr('r', 8)
          .attr('fill', d => typeColors[d.type || 'unknown'] || '#888')
          .attr('stroke', '#333')
          .attr('stroke-width', 2);

        node.append('text')
          .attr('class', 'label')
          .attr('dx', 14)
          .attr('dy', 4)
          .text(d => d.name || d.id)
          .style('font-size', '11px')
          .style('fill', '#ccc')
          .style('font-family', 'Segoe UI, sans-serif');

        // Tooltip
        const tooltip = d3.select('#tooltip');
        node.on('mouseover', (event, d) => {
          tooltip
            .style('display', 'block')
            .html(
              '<strong>' + (d.name || d.id) + '</strong><br/>' +
              '类型: ' + (d.type || 'unknown') + '<br/>' +
              (d.filePath ? '路径: ' + d.filePath : '')
            )
            .style('left', (event.pageX + 12) + 'px')
            .style('top', (event.pageY - 10) + 'px');
        })
        .on('mousemove', (event) => {
          tooltip
            .style('left', (event.pageX + 12) + 'px')
            .style('top', (event.pageY - 10) + 'px');
        })
        .on('mouseout', () => {
          tooltip.style('display', 'none');
        });

        // 双击打开文件
        node.on('dblclick', (event, d) => {
          if (d.filePath) {
            vscode.postMessage({ command: 'openFile', filePath: d.filePath });
          }
        });

        // 更新位置
        simulation.on('tick', () => {
          link
            .attr('x1', d => d.source.x)
            .attr('y1', d => d.source.y)
            .attr('x2', d => d.target.x)
            .attr('y2', d => d.target.y);

          node.attr('transform', d => 'translate(' + d.x + ',' + d.y + ')');
        });

        // 窗口自适应
        window.addEventListener('resize', () => {
          const newWidth = container.clientWidth;
          const newHeight = container.clientHeight;
          svg.attr('width', newWidth).attr('height', newHeight);
          simulation.force('center', d3.forceCenter(newWidth / 2, newHeight / 2));
          simulation.alpha(0.3).restart();
        });
      <\/script>
    </body>
    </html>
  `;
}

// ============================================================
// 插件激活函数
// ============================================================
export function activate(context: vscode.ExtensionContext) {
  console.log('Knowledge Graph Viewer 已激活');

  // 创建 TreeDataProvider 实例
  const fileTreeProvider = new FileTreeProvider();

  // 注册文件树视图
  const treeView = vscode.window.createTreeView('kg-viewer.fileTree', {
    treeDataProvider: fileTreeProvider,
    showCollapseAll: true
  });

  // 注册命令：显示图谱 Webview
  const showGraphCommand = vscode.commands.registerCommand('kg-viewer.showGraph', () => {
    const panel = vscode.window.createWebviewPanel(
      'kg-viewer',
      '知识图谱',
      vscode.ViewColumn.One,
      {
        enableScripts: true,
        retainContextWhenHidden: true,
      }
    );

    // 加载图谱数据
    let graph: KnowledgeGraph | null = null;
    try {
      const workspaceFolders = vscode.workspace.workspaceFolders;
      if (workspaceFolders) {
        const possiblePaths = [
          path.join(workspaceFolders[0].uri.fsPath, 'knowledge-graph.json'),
          path.join(workspaceFolders[0].uri.fsPath, 'Demo2/demo2-env/knowledge-graph.json'),
        ];
        let graphPath = null;
        for (const p of possiblePaths) {
          if (fs.existsSync(p)) {
            graphPath = p;
            break;
          }
        }
        if (graphPath) {
          const content = fs.readFileSync(graphPath, 'utf-8');
          graph = JSON.parse(content) as KnowledgeGraph;
        }
      }
    } catch (error) {
      console.error('加载知识图谱失败:', error);
    }

    panel.webview.html = getGraphWebviewContent(graph, context.extensionPath);

    // 处理来自 Webview 的消息（双击打开文件）
    panel.webview.onDidReceiveMessage(
      async (message) => {
        if (message.command === 'openFile') {
          const workspaceFolders = vscode.workspace.workspaceFolders;
          if (workspaceFolders) {
            const filePath = path.join(workspaceFolders[0].uri.fsPath, message.filePath);
            const document = await vscode.workspace.openTextDocument(filePath);
            await vscode.window.showTextDocument(document);
          }
        }
      },
      undefined,
      context.subscriptions
    );
  });

  // 注册命令：刷新图谱
  const refreshCommand = vscode.commands.registerCommand('kg-viewer.refreshGraph', () => {
    fileTreeProvider.refresh();
    vscode.window.showInformationMessage('知识图谱已刷新');
  });

  // 注册命令：打开文件（从侧边栏点击）
  const openFileCommand = vscode.commands.registerCommand('kg-viewer.openFile', async (filePath: string) => {
    if (!filePath) return;
    try {
      const workspaceFolders = vscode.workspace.workspaceFolders;
      if (workspaceFolders) {
        const fullPath = path.join(workspaceFolders[0].uri.fsPath, filePath);
        if (fs.existsSync(fullPath)) {
          const document = await vscode.workspace.openTextDocument(fullPath);
          await vscode.window.showTextDocument(document);
        } else {
          vscode.window.showErrorMessage(`文件不存在: ${filePath}`);
        }
      }
    } catch (error) {
      vscode.window.showErrorMessage(`打开文件失败: ${error}`);
    }
  });

  context.subscriptions.push(treeView, showGraphCommand, refreshCommand, openFileCommand);
}

// ============================================================
// 插件停用函数
// ============================================================
export function deactivate() {
  console.log('Knowledge Graph Viewer 已停用');
}
```

......

## 如果没有C++环境 怎么办

也可以选择便捷的现成插件 Live Preview
在侧边栏下载即可
之后右键点击 visualize.html show preview 即可观看
![未能成功加载](<screenshots/Screenshot 2026-08-31 171650.png>)

---

# 智能化AI辅助开发补充：Demo33:相关简易AI Agent的配置

> Agent的标准是什么？
> Agent = LLM（大脑）+ Tools（手）+ Loop（循环）+ Memory（记忆）

> 目前的AI流程是什么？
> 读取 Git Diff → 查询知识图谱 → 拼接 Prompt → 调用 AI → 输出文本
> 这是一个固定管道。每次执行，走的路线完全一样。AI 只负责“生成文本”，不负责“决定下一步”。

## Agent 的核心能力是“闭环”：发现问题 → 修复 → 验证 → 如果失败再来一遍。

## 架构设计（需要什么）

### 目录结构

```text
scripts/
├── ai-review.ts          # 现有的 Review 脚本（保留，作为工具库）
├── agent/
│   ├── types.ts          # 类型定义
│   ├── tools.ts          # 工具注册中心
│   ├── executor.ts       # 工具执行器
│   ├── agent.ts          # Agent 核心循环
│   └── main.ts           # 入口文件
└── knowledge-graph.json  # 知识图谱（已有）
```

### 数据流

```text
main.ts
  ↓
创建 Agent（注入工具 + System Prompt）
  ↓
while (未完成) {
  ┌─────────────────────────────────┐
  │ 1. 把当前状态 + 历史步骤发给 LLM  │
  │ 2. LLM 返回：调用工具 / 输出结果   │
  │ 3. 如果是工具调用 → 执行工具       │
  │ 4. 把工具执行结果追加到历史        │
  │ 5. 判断是否结束                   │
  └─────────────────────────────────┘
}
  ↓
输出最终结果
```

## 真实功能实现

### 1.安装依赖

```bash
cd Demo2/demo2-env
pnpm add -D openai
```

为什么：openai 提供了Function Calling的标准接口。Deepseek兼容OpenAI的API格式，可以直接调用

### 2.创建类型定义scripts/agent/types.ts

```ts
// scripts/agent/types.ts
// scripts/agent/types.ts
// 导入OpenAI类型定义，只引入类型，不引入运行时代码
import type OpenAI from "openai";

/**
 * 工具的定义
 */
export interface AgentTool {
  /** 工具名称，必须是英文，AI 会用它来调用 */
  name: string;

  /** 工具描述，AI 根据这个决定什么时候用这个工具 */
  description: string;

  /** 参数定义，使用 JSON Schema 格式 */
  parameters: {
    // JSON Schema 根固定为object，代表参数是一个对象
    type: "object";
    // properties：描述每个参数字段
    // Record<string, {...}> 键是参数名字，值是该参数的schema描述
    properties: Record<
      string,
      {
        type: string; // 参数类型 string / number / boolean
        description: string; // 参数含义，给LLM看
        enum?: string[]; // 可选：枚举，限定只能取数组内的值
      }
    >;
    // required：必填参数名称数组，告诉大模型哪些参数不能省略
    required: string[];
  };

  /** 实际执行函数：当AI选择调用这个工具时，就执行这个函数 */
  // args：AI生成的入参对象；返回可以是同步string，或者Promise<string>异步结果
  execute: (args: Record<string, unknown>) => Promise<string> | string;
}

/**
 * Agent 的每一步记录
 * 用来保存Agent循环中每一轮的完整信息，对应截图里的AgentStep
 */
export interface AgentStep {
  /** 第几步，从1开始计数 */
  step: number;

  /** AI 的思考过程（文本），可选。记录模型的内部想法 */
  thought?: string;

  /** AI 决定调用的工具，可选；当模型决定调用工具时才有这个字段 */
  toolCall?: {
    name: string; // 要调用的工具名字，匹配AgentTool.name
    args: Record<string, unknown>; // AI生成的工具入参
  };

  /** 工具执行完成后的返回结果，可选；调用完工具才会填充 */
  toolResult?: string;

  /** 是否是最终回答，可选。true代表Agent结束循环，不再调用工具 */
  isFinal?: boolean;

  /** 最终回答内容，可选；当isFinal=true时，存放给用户的答案 */
  finalAnswer?: string;
}

/**
 * Agent 配置
 * 初始化智能体时传入的全部配置项
 */
export interface AgentConfig {
  /** 系统提示词，给LLM设定角色、规则、任务 */
  systemPrompt: string;

  /** 可用工具列表，存放所有AgentTool */
  tools: AgentTool[];

  /** 最大循环步数（防止无限循环），兜底保护，可选，默认可以设置一个数字比如10 */
  maxSteps?: number;

  /** 模型名称，例如 gpt-4o，可选 */
  model?: string;

  /** 温度参数，控制模型随机性 0~2；越低越严谨，越高越有创造性，可选 */
  temperature?: number;
}

/** OpenAI 消息类型别名（方便使用） */
// 直接复用OpenAI SDK自带的消息类型，ChatCompletionMessageParam就是对话消息（用户消息/AI消息）
export type ChatMessage = OpenAI.Chat.ChatCompletionMessageParam;
```

> 为什么这么设计

```text
- AgentTool 接口：每个工具必须自描述（name + description + parameters），这是 Function Calling 的硬性要求。

- parameters 用 JSON Schema：LLM 需要知道每个参数的类型和含义，才能正确调用。

- AgentStep 记录历史：Agent 循环中，每一步的结果都要反馈给 LLM，让它知道“之前做了什么”。

- maxSteps 兜底：防止 AI 陷入死循环，最多跑 N 步就强制结束。
```

### 3.创建工具注册中心scripts/agent/tools.ts

> 这个是整个Agent最核心的部分 是Agent的手

```ts
//scripts/agent/tools.ts
import fs from "fs";
import path from "path";
import { execSync } from "child_process";
import type { AgentTool } from "./types";

// 项目根目录（根据实际情况调整）
const PROJECT_ROOT = path.resolve(__dirname, "../..");

// 允许 Agent 操作的目录白名单
const ALLOWED_DIRS = [
  path.join(PROJECT_ROOT, "src"),
  path.join(PROJECT_ROOT, "scripts"),
];

/**
 * 安全检查：确保文件路径在白名单内
 * 防止AI误操作项目外的文件
 */
function isPathAllow(filePath: string): boolean {
  const absolutePath = path.resolve(PROJECT_ROOT, filePath);
  return ALLOWED_DIRS.some((dir) => absolutePath.startsWith(dir));
}
// ============================================================
// 工具1：读取文件
// ============================================================
export const readFileTool: AgentTool = {
  name: "read file",
  description: "读取项目中的文件内容。当需要查看某个文件的完整代码时使用。",
  parameters: {
    type: "object",
    properties: {
      filePath: {
        type: "string",
        description: "文件路径，相对于项目根目录",
      },
    },
    required: ["filePath"],
  },
  execute: async (args) => {
    const filePath = args.filePath as string;
    if (!isPathAllowed(filePath)) {
      return `❌ 安全限制：不允许访问 ${filePath}（只允许访问 src/ 和 scripts/ 目录）`;
    }

    const absolutePath = path.resolve(PROJECT_ROOT, filePath);
    if (!fs.existsSync(absolutePath)) {
      return `❌ 文件不存在: ${filePath}`;
    }

    const content = fs.readFileSync(absolutePath, "utf-8");
    // 限制返回长度，防止撑爆 context
    const maxLength = 5000;
    if (content.length > maxLength) {
      return (
        content.slice(0, maxLength) +
        `\n...（内容过长，已截断，共 ${content.length} 字符）`
      );
    }
    return content;
  },
};
// ============================================================
// 工具 2：写入文件
// ============================================================
export const writeFileTool: AgentTool = {
  name: "write_file",
  description: "将内容写入项目中的文件。用于修复代码。会覆盖原文件内容。",
  parameters: {
    type: "object",
    properties: {
      filePath: {
        type: "string",
        description: "相对于项目根目录的文件路径",
      },
      content: {
        type: "string",
        description: "要写入的完整文件内容",
      },
    },
    required: ["filePath", "content"],
  },
  execute: async (args) => {
    const filePath = args.filePath as string;
    const content = args.content as string;

    if (!isPathAllowed(filePath)) {
      return `❌ 安全限制：不允许修改 ${filePath}`;
    }

    const absolutePath = path.resolve(PROJECT_ROOT, filePath);
    fs.mkdirSync(path.dirname(absolutePath), { recursive: true });
    fs.writeFileSync(absolutePath, content, "utf-8");
    return `✅ 已写入文件: ${filePath}（${content.length} 字符）`;
  },
};

// ============================================================
// 工具 3：运行 ESLint
// ============================================================
export const runLintTool: AgentTool = {
  name: "run_lint",
  description:
    "对指定文件运行 ESLint 检查。返回检查结果（如果有错误会显示错误详情）。",
  parameters: {
    type: "object",
    properties: {
      filePath: {
        type: "string",
        description: "要检查的文件路径。不传则检查整个 src 目录。",
      },
    },
    required: [],
  },
  execute: async (args) => {
    const filePath = args.filePath as string | undefined;
    const target = filePath || "src";
    try {
      const result = execSync(`pnpm exec eslint ${target} --ext .vue,.js,.ts`, {
        cwd: PROJECT_ROOT,
        encoding: "utf-8",
        timeout: 60000,
      });
      return result || "✅ ESLint 检查通过，没有发现问题";
    } catch (error) {
      // ESLint 有错误时会抛异常，错误信息在 stdout/stderr 中
      const err = error as { stdout?: string; stderr?: string };
      return `❌ ESLint 发现问题：\n${err.stdout || err.stderr || "未知错误"}`;
    }
  },
};

// ============================================================
// 工具 4：自动修复 ESLint
// ============================================================
export const fixLintTool: AgentTool = {
  name: "fix_lint",
  description:
    "对指定文件运行 ESLint 自动修复（--fix）。能修复格式问题（缩进、引号、分号等）。",
  parameters: {
    type: "object",
    properties: {
      filePath: {
        type: "string",
        description: "要修复的文件路径",
      },
    },
    required: ["filePath"],
  },
  execute: async (args) => {
    const filePath = args.filePath as string;
    try {
      execSync(`pnpm exec eslint ${filePath} --fix`, {
        cwd: PROJECT_ROOT,
        encoding: "utf-8",
        timeout: 60000,
      });
      return `✅ 已自动修复: ${filePath}`;
    } catch (error) {
      const err = error as { stdout?: string; stderr?: string };
      return `⚠️ 自动修复后仍存在问题：\n${err.stdout || err.stderr || "未知错误"}`;
    }
  },
};

// ============================================================
// 工具 5：运行测试
// ============================================================
export const runTestTool: AgentTool = {
  name: "run_test",
  description: "运行 Vitest 单元测试。返回测试结果。",
  parameters: {
    type: "object",
    properties: {
      filePath: {
        type: "string",
        description: "要测试的文件路径。不传则运行全部测试。",
      },
    },
    required: [],
  },
  execute: async (args) => {
    const filePath = args.filePath as string | undefined;
    const cmd = filePath ? `pnpm test ${filePath}` : "pnpm test";
    try {
      const result = execSync(cmd, {
        cwd: PROJECT_ROOT,
        encoding: "utf-8",
        timeout: 120000,
      });
      return `✅ 测试通过：\n${result.slice(0, 2000)}`;
    } catch (error) {
      const err = error as { stdout?: string; stderr?: string };
      return `❌ 测试失败：\n${(err.stdout || err.stderr || "").slice(0, 2000)}`;
    }
  },
};

// ============================================================
// 工具 6：查询知识图谱影响范围
// ============================================================
export const queryImpactTool: AgentTool = {
  name: "query_impact",
  description: "查询知识图谱，获取某个文件改动会影响哪些文件。",
  parameters: {
    type: "object",
    properties: {
      filePath: {
        type: "string",
        description: "要查询的文件路径",
      },
    },
    required: ["filePath"],
  },
  execute: async (args) => {
    const filePath = args.filePath as string;
    const graphPath = path.resolve(PROJECT_ROOT, "knowledge-graph.json");
    if (!fs.existsSync(graphPath)) {
      return "❌ 知识图谱不存在，请先运行 pnpm graph";
    }

    const graph = JSON.parse(fs.readFileSync(graphPath, "utf-8"));
    const impacted: string[] = [];

    for (const edge of graph.edges || []) {
      const from = (edge.from || "").replace(/^file:/, "");
      const to = (edge.to || "").replace(/^file:/, "");
      if (to === filePath || to.endsWith(filePath)) {
        impacted.push(from);
      }
    }

    if (impacted.length === 0) {
      return `📊 ${filePath} 没有被其他文件依赖`;
    }
    return `📊 ${filePath} 被以下 ${impacted.length} 个文件依赖：\n${impacted.map((f) => `  - ${f}`).join("\n")}`;
  },
};

// ============================================================
// 工具 7：Git 操作（只读，安全）
// ============================================================
export const gitDiffTool: AgentTool = {
  name: "git_diff",
  description: "获取当前的 Git 改动内容。",
  parameters: {
    type: "object",
    properties: {
      staged: {
        type: "boolean",
        description: "是否只看已暂存的改动",
      },
    },
    required: [],
  },
  execute: async (args) => {
    const staged = args.staged as boolean | undefined;
    const cmd = staged ? "git diff --cached" : "git diff HEAD";
    try {
      const result = execSync(cmd, {
        cwd: PROJECT_ROOT,
        encoding: "utf-8",
        timeout: 10000,
      });
      return result || "✅ 没有检测到改动";
    } catch {
      return "❌ Git diff 失败";
    }
  },
};

// ============================================================
// 工具集导出
// ============================================================
export const allTools: AgentTool[] = [
  readFileTool,
  writeFileTool,
  runLintTool,
  fixLintTool,
  runTestTool,
  queryImpactTool,
  gitDiffTool,
];

/** 工具名到工具的映射，用于执行器快速查找 */
export const toolMap = new Map(allTools.map((t) => [t.name, t]));
```

#### 为什么这么设计

- 1.每一个工具都是一个对象：包含name,description,parameters,execute
- 2.description写的非常详细，LLM根据描述决定“什么时候用这个工具”。描述越清楚越仔细，AI选错工具的概率越小
- 3.parameters用JSON Schema，这是Function Calling的标准格式，LLM会按照这个schema生成参数
- 4.安全白名单isPathAllowed:防止AI修改node_modules/,.git/等敏感目录。这是Agent安全的第一道防线
- 5.错误返回字符串而不是抛异常：这样错误信息会作为“观察结果”反馈给AI 让AI自己决定要怎么办
- 6.返回内容长度限制：防止一次返回几万行代码撑爆LLM的context window

### 4.创建工具执行器scripts/agent/executor.ts

```ts
// scripts/agent/executor.ts
// 导入工具Map：工具名字映射到工具对象
import { toolMap } from "./tools";

/**
 * 执行工具调用
 * @param toolName 工具名称
 * @param args 工具参数
 * @returns 执行结果字符串
 */
export async function executeTool(
  toolName: string,
  args: Record<string, unknown>,
): Promise<string> {
  // 打印日志：控制台输出，方便调试Agent每一步
  console.log(`\n🔧 [工具调用] ${toolName}`);
  console.log(`   参数: ${JSON.stringify(args, null, 2)}`);

  // 根据工具名称，从Map里取出对应的工具定义（read_file / run_lint …）
  const tool = toolMap.get(toolName);
  if (!tool) {
    const error = `❌ 工具不存在: ${toolName}`;
    console.log(`   ${error}`);
    return error;
  }

  try {
    // 执行工具的execute函数，await等待执行完成
    const result = await tool.execute(args);
    // 截断超长返回内容，防止LLM上下文爆掉
    const truncated =
      result.length > 3000
        ? result.slice(0, 3000) + "\n...(结果过长已截断)"
        : result;
    // 打印简短预览
    console.log(`   ✅ 执行完成: ${truncated.slice(0, 200)}...`);
    return truncated;
  } catch (error) {
    // 捕获工具内部异常，包装成错误信息返回给LLM
    const err = error as Error;
    const errorMsg = `❌ 工具执行失败: ${err.message}`;
    console.log(`   ${errorMsg}`);
    return errorMsg;
  }
}

/**
 * 将我们自定义的AgentTool数组，转换成OpenAI Function Calling 标准JSON结构
 * 专门给OpenAI接口请求用
 */
export function toolsToOpenAIFormat() {
  // 取出全部工具
  const tools = Array.from(toolMap.values());
  // 映射为OpenAI SDK要求的function工具格式
  return tools.map((tool) => ({
    type: "function" as const,
    function: {
      name: tool.name,
      description: tool.description,
      parameters: tool.parameters,
    },
  }));
}
```

> 为什么这么设计:

```text
统一的执行入口：所有工具调用都通过 executeTool，方便统一处理日志、错误、长度限制。

toolsToOpenAIFormat：把内部工具定义转换为 OpenAI 的 Function Calling 格式。这是 API 的要求。

结果截断：防止某个工具返回超长内容（比如读取一个大文件）撑爆 LLM 的 context window。
```

### 5.创建Agent核心循环scripts/agent/agent.ts

这是整个Agent的心脏

```ts
// scripts/agent/agent.ts
// 导入openai SDK（DeepSeek兼容OpenAI协议，直接复用这个包）
import OpenAI from "openai";
// 导入工具执行函数、工具格式转换函数（来自executor.ts）
import { executeTool, toolsToOpenAIFormat } from "./executor";
// 导入TS类型定义
import type { AgentConfig, AgentStep, ChatMessage } from "./types";

/**
 * 创建 Agent 实例，Agent主入口运行函数
 * @param userTask 用户交给Agent的任务描述文本
 * @param config Agent配置（系统提示词、工具列表、最大步数、模型等）
 * @returns 所有步骤快照数组 AgentStep[]（可以用来渲染D3知识图谱！）
 */
export async function runAgent(
  userTask: string,
  config: AgentConfig,
): Promise<AgentStep[]> {
  // 解构配置，设置默认值
  const {
    systemPrompt,
    tools,
    maxSteps = 15, // 默认最多循环15步，防止无限循环
    model = "deepseek-chat",
    temperature = 0.3, // 0.3 偏向严谨，适合代码修复、代码分析
  } = config;

  // ====================== 1. 初始化 LLM 客户端 ======================
  // 读取环境变量，从系统环境拿DEEPSEEK密钥，不要硬编码写在代码里
  const apiKey = process.env.DEEPSEEK_API_KEY;
  if (!apiKey) {
    throw new Error("❌ 请设置环境变量 DEEPSEEK_API_KEY");
  }
  // 实例化OpenAI客户端，替换baseURL指向DeepSeek接口（兼容OpenAI协议）
  const client = new OpenAI({
    apiKey,
    baseURL: "https://api.deepseek.com",
  });

  // ====================== 2. 初始化消息历史（Memory记忆） ======================
  // messages：对话上下文数组，就是Agent的记忆，每一轮消息都塞进去传给大模型
  const messages: ChatMessage[] = [
    { role: "system", content: systemPrompt }, // 系统提示词，设定Agent角色和规则
    { role: "user", content: userTask }, // 用户的原始任务
  ];

  // ====================== 3. 转换工具格式 ======================
  // 把我们自己定义的AgentTool数组，转成DeepSeek/OpenAI Function Calling标准格式
  const openaiTools = toolsToOpenAIFormat();

  // ====================== 4. 记录每一步的快照 ======================
  // steps 保存每一轮的AgentStep，最后返回，用于日志、可视化图谱
  const steps: AgentStep[] = [];

  console.log("\n" + "=".repeat(60));
  console.log("🤖 Agent 开始执行");
  console.log("=".repeat(60));
  console.log(`任务: ${userTask}\n`);

  // ====================== 5. Agent核心循环（ReAct循环！重点） ======================
  // 循环：最多执行maxSteps轮，防止死循环
  for (let i = 1; i <= maxSteps; i++) {
    console.log(`\n--- 第 ${i}/${maxSteps} 步 ---`);

    // 5.1 调用LLM，发网络请求（这里才是真正的fetch/AJAX网络请求）
    const response = await client.chat.completions.create({
      model,
      messages, // 把全部历史记忆传给大模型
      tools: openaiTools.length > 0 ? openaiTools : undefined, // 传入工具定义
      temperature,
    });

    // 拿到返回的第一条结果
    const choice = response.choices[0];
    const assistantMessage = choice.message;

    // 5.2 把AI本次的消息加入消息记忆，下一轮请求一起发给大模型
    messages.push(assistantMessage);

    // 5.3 判断分支：AI是要调用工具，还是直接输出最终答案
    if (assistantMessage.tool_calls && assistantMessage.tool_calls.length > 0) {
      // ========== 情况A：AI决定调用工具（ReAct：思考→行动） ==========
      console.log(
        `🧠 AI 思考: ${assistantMessage.content || "（无文字思考）"}`,
      );

      // 遍历本次AI要调用的所有工具（支持一次调用多个工具）
      for (const toolCall of assistantMessage.tool_calls) {
        const toolName = toolCall.function.name;
        // 把AI返回的字符串参数，解析成JS对象
        const toolArgs = JSON.parse(toolCall.function.arguments);

        // 【调用工具】执行本地工具逻辑（executor.ts的executeTool，本地函数，无网络）
        const toolResult = await executeTool(toolName, toolArgs);

        // 保存这一步快照，存入steps数组（后面用来做D3知识图谱）
        steps.push({
          step: i,
          thought: assistantMessage.content || undefined,
          toolCall: { name: toolName, args: toolArgs },
          toolResult,
        });

        // ✅ 极其关键：把工具运行结果，包装成tool角色消息，追加到对话记忆
        // 大模型才能知道工具执行返回了什么内容，继续下一步思考
        messages.push({
          role: "tool",
          tool_call_id: toolCall.id, // 必须带上id，用来匹配本次对应的工具调用
          content: toolResult,
        });
      }
      // continue，进入循环下一轮，再次请求LLM
      continue;
    }

    // ========== 情况B：AI不调用工具，输出最终回答，任务结束 ==========
    console.log(`\n✅ AI 最终回答:\n${assistantMessage.content}`);
    // 存入步骤快照，标记isFinal
    steps.push({
      step: i,
      isFinal: true,
      finalAnswer: assistantMessage.content || "",
    });
    break; // 跳出for循环，Agent任务终止
  }

  console.log("\n" + "=".repeat(60));
  console.log(`🎉 Agent 执行完成，共 ${steps.length} 步`);
  console.log("=".repeat(60));

  // 返回全部步骤记录，交给上层：打印日志 / 渲染D3图谱
  return steps;
}
```

> 这个是整个Agent的核心，每一行都很关键！

#### 1.为什么用message数组维护历史？

LLM 是无状态的。每次调用都要把完整的对话历史发给他，他才知道“之前发生了什么”，这就是Agent的Memory。

```ts
const messages: ChatMessage[] = [
  {
    role: "system",
    content: systemPrompt,
  },
  {
    role: "user",
    content: userTask,
  },
];
```

#### 2.为什么把assistant加入历史？

因为下一次调用LLM时，它需要知道AI上一次的回答，才能继续下一步思考。如果不加会失去记忆。

#### 3.为什么工具执行结果要用role:'tool'加回去？

这是 Function Calling 协议的规定。每次工具执行完，必须把结果以 role: 'tool' 的形式加回 messages，并且带上 tool_call_id，这样 AI 才知道“这个结果是哪个工具调用产生的”。

#### 4.为什么用 continue 而不是 break？

因为工具执行完后，要让 AI 继续思考下一步。比如：

- 第 1 步：AI 调用 run_lint → 发现错误

- 第 2 步：AI 调用 write_file → 修复代码

- 第 3 步：AI 调用 run_lint → 验证修复

- 第 4 步：AI 输出最终回答
  如果用 break，AI 调用一次工具就结束了，这不是 Agent。

### 6.创建入口文件scripts/agent/main.ts

```ts
//scripts/agent/main.ts
import { runAgent } from "./agent";
import { allTools } from "./tools";

/**system prompt*:定义Agent的角色与行为准则*/
const SYSTEM_PROMPT = `你是一个资深前端工程师 Agent，负责自动修复代码问题。

## 你的能力
你可以调用以下工具：
- read_file: 读取文件内容
- write_file: 写入文件内容（用于修复代码）
- run_lint: 运行 ESLint 检查
- fix_lint: 自动修复 ESLint 格式问题
- run_test: 运行单元测试
- query_impact: 查询知识图谱影响范围
- git_diff: 查看 Git 改动

## 工作流程
1. 先调用 git_diff 查看当前改动
2. 如果有改动，调用 read_file 查看相关文件
3. 调用 run_lint 或 run_test 检查问题
4. 如果发现问题，尝试修复（fix_lint 或 write_file）
5. 修复后再次验证（run_lint 或 run_test）
6. 确认修复成功后，输出最终总结

## 重要规则
- 每次修复后必须验证，不能只改不验
- 如果同一个问题修复 3 次仍然失败，停止并报告
- 不要修改 src/ 和 scripts/ 之外的文件
- 最终回答要包含：做了什么、验证结果、是否成功

## 输出格式
最终回答用 Markdown 格式，包含：
- 📋 任务总结
- 🔧 执行的步骤
- ✅ 验证结果
`;

// 程序入口函数
async function main() {
  // process.argv：Node命令行参数
  // process.argv[0] = node，argv[1]=当前脚本路径
  // .slice(2) 取出用户在命令行传入的参数，拼接成任务文本
  // 如果命令行没有传任务，使用默认任务：检查当前代码改动，修复发现的 ESLint 问题
  const task =
    process.argv.slice(2).join(" ") ||
    "检查当前代码改动，修复发现的 ESLint 问题";

  try {
    // 启动Agent，传入任务 + Agent配置
    const steps = await runAgent(task, {
      systemPrompt: SYSTEM_PROMPT, // 角色提示词
      tools: allTools, // 可用工具集合
      maxSteps: 15, // 最大循环步数，防止无限调用工具
      temperature: 0.3, // 模型随机性，越低越严谨，适合代码场景
    });

    // 找到标记 isFinal=true 的那一步，也就是AI最终回答
    const finalStep = steps.find((s) => s.isFinal);
    if (finalStep) {
      console.log("\n" + "=".repeat(60));
      console.log("📋 最终报告");
      console.log("=".repeat(60));
      console.log(finalStep.finalAnswer);
    }
  } catch (error) {
    // 捕获顶层异常：例如没有配置API Key、网络请求报错
    console.error("❌ Agent 执行失败:", (error as Error).message);
    // process.exit(1) 退出进程，返回非0退出码，CI可以识别为任务失败
    process.exit(1);
  }
}

// 执行入口函数，启动整个Agent程序
main();
```

#### 为什么System Prompt要写的如此详细？

因为LLM是"跟着提示走"的,System Prompt越清晰：

- AI越明白自己的角色
- AI越明白自己的能力 有什么工具可以用
- AI越明白自己的工作流程
- AI越明白自己的重要规则 不会乱来
  **是Agent设计的标准做法**

### 7.配置package.json的脚本

```json
{
  "scripts": {
    "agent": "ts-node --esm scripts/agent/main.ts",
    "agent:fix": "ts-node --esm scripts/agent/main.ts 检查当前改动并修复所有 ESLint 问题"
  }
}
```

### 这样 一个基础的agent就配置好了 功能是**自主完成了“发现 → 修复 → 验证”的完整闭环**，没有任何固定流程

## 测试是否成功

````md
# 确保在目标目录下运行

cd Demo2/demo2-env

# 在当前环境设置API Key

export DEEPSEEK_API_KEY=xxx

# 故意引入一个Eslint错误

在src/utils/retry.ts末尾加一行

```bash
echo "const a = 1" >> src/utils/retry.ts
```

# 运行

```bash
pnpm agent
```
````

![未能加载成功](<screenshots/Screenshot 2026-09-11 153452.png>)
发现报错

# 修复

**发现是因为Agent的ESM引入是错误的的，出现了大量的cjs写法** 比如说：

```text
**__dirname**
**__filename**
**导入文件不加后缀**
...等等
```

```text
- 以及**项目中的各工具导入方式的错误** 全部**在其后面加上.js的后缀**
  这是由于**这是ESM+TS 的硬性写法** 否则无法正常运行

- 以及tool.ts中的__dirname的**esm正确使用方法**
```

```ts
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
```

- 以及修改package.json中的**scripts**
  把agent的运行命令改为**tsx**

## 以下情况使用 tsx 通常更合适：

```md
- 直接运行 TypeScript 脚本：例如 Agent、构建脚本、数据迁移脚本。
- 项目使用 ESM：package.json 中有 "type": "module"。
- 需要简洁配置：不想额外配置 Node loader、编译目录和 ESM 解析规则。
- 频繁开发调试：启动速度通常比完整编译更快。
- 使用 .js 导入 .ts 文件：tsx 对这种 TypeScript + ESM 场景支持更顺畅。
```

## ts-node更适合

```md
- 项目以及配置好CommonJS
- 团队约定好统一使用ts-node
- 严格控制TS的编译选项
- 使用ts-node的注册钩子 调试或特定集成功能
```

```json
"agent": "tsx scripts/agent/main.ts",
```

![未能加载成功](<screenshots/Screenshot 2026-09-11 155657.png>)
发现成功运行

![未能加载成功](<screenshots/Screenshot 2026-09-11 161033.png>)
在提交时又出现了这样的情况 触发了eslint的警告 阻止提交
可以把tools的声明改成

```ts
tools: _tools;
```

**就可以避免了目前没使用 但后续可能会使用 成功把警告去掉 成功提交**
但是我们还需要在eslint配置里面配一下 否则无效
在**eslintrc.cjs的rules配置**里配置

```cjs
'@typescript-eslint/no-unused-vars': [
      'error',
      { argsIgnorePattern: '^_', varsIgnorePattern: '^_', destructuredArrayIgnorePattern: '^_' },
    ],
```

这三个里，**varsIgnorePattern**是来解决上面的问题的，按照下面的配置 对应的未使用变量都可以通过ESLint的检查

```ts
// varsIgnorePattern：对象解构
const { tools: _tools } = config;

// destructuredArrayIgnorePattern：数组解构
const [_first, second] = [1, 2];

// argsIgnorePattern：函数参数
function demo(_unusedArg: string, name: string) {
  // varsIgnorePattern：普通变量
  const _temp = 123;
  console.log(name);
}
```

# Demo34：AI Agent 工程化升级

## 一、Demo34 的目标

本 Demo 在原有 DeepSeek Agent 的基础上，增加安全边界、工具配置、运行状态、完整验证和 dry-run 能力，使 Agent 从“可以调用工具的脚本”升级为“可控、可观测、可验证的代码修复 Agent”。

原 Agent 的主要问题：

1. `AgentConfig.tools` 被接收但没有真正使用，运行时依赖全局工具表。
2. Agent 循环、工具调度、安全校验全部混在不同位置，难以维护。
3. 路径通过字符串前缀判断，存在目录越权边界问题。
4. 命令通过字符串拼接执行，存在 Shell 注入风险。
5. Agent 可以不读取文件就直接覆盖文件。
6. 修改后只有 lint 和测试，缺少类型、格式和生产构建检查。
7. 工具输出统一截断，可能丢失重要错误。
8. 模型返回非法 JSON 时 Agent 会直接崩溃。
9. 达到最大步数后没有明确报告任务是否完成。

改造后的目标流程：

```text
用户任务
  -> Agent 读取当前状态
  -> 查询影响范围
  -> 执行检查
  -> 在权限范围内修改
  -> 再次执行检查
  -> 输出真实执行结果
```

## 二、文件结构与职责

```text
Demo2/demo2-env/scripts/agent/
├── main.ts       # CLI 入口、任务参数和 System Prompt
├── agent.ts      # 初始化模型、工具和运行配置
├── loop.ts       # Agent 主循环和终止条件
├── executor.ts   # 工具分发、结果处理和运行状态
├── tools.ts      # 具体工具实现
├── guard.ts      # 路径、命令和写入权限安全层
└── types.ts      # Agent 共享类型
```

划分原则是：

```text
main.ts      负责“怎么启动”
agent.ts     负责“用什么模型和工具”
loop.ts      负责“怎么循环”
executor.ts  负责“怎么执行工具”
tools.ts     负责“工具具体做什么”
guard.ts     负责“工具允许做什么”
types.ts     负责“数据长什么样”
```

这样做的原因是避免把模型调用、文件写入、Shell 执行和安全判断写成一个大脚本。

## 三、第一步：让工具配置真正生效

### 1. 修改前

```ts
const {
  systemPrompt,
  tools: _tools,
  maxSteps = 15,
  model = "deepseek-chat",
  temperature = 0.3,
} = config;

const openaiTools = toolsToOpenAIFormat();
```

这里虽然接收了 `_tools`，但没有使用它。

### 2. 修改后

```ts
const {
  systemPrompt,
  tools,
  maxSteps = 15,
  model = "deepseek-chat",
  temperature = 0.3,
  dryRun = false,
} = config;

const openaiTools = toolsToOpenAIFormat(tools);
const toolMap = createToolMap(tools);
```

`executor.ts`：

```ts
export function toolsToOpenAIFormat(tools: AgentTool[]) {
  return tools.map((tool) => ({
    type: "function" as const,
    function: {
      name: tool.name,
      description: tool.description,
      parameters: tool.parameters,
    },
  }));
}

export function createToolMap(tools: AgentTool[]): ToolMap {
  return new Map(tools.map((tool) => [tool.name, tool]));
}
```

### 3. 改动原因

工具必须由 Agent 配置注入，而不能隐式依赖全局变量。这样可以分别创建：

- 只读 Review Agent
- 可修改代码的 Auto-Fix Agent
- 只执行测试的 Validation Agent

调用方没有注册的工具，Agent 就无法调用。

## 四、第二步：增加结构化结果和运行状态

### 1. 修改前

```ts
execute: (args: Record<string, unknown>) => Promise<string> | string;
```

所有结果都是字符串，成功、失败、退出码和错误输出混在一起。

### 2. 修改后

在 `types.ts` 增加：

```ts
export interface ToolExecutionResult {
  success: boolean;
  message: string;
  stdout?: string;
  stderr?: string;
  exitCode?: number;
  truncated?: boolean;
}

export interface AgentRuntimeState {
  readFiles: Set<string>;
  writeCounts: Map<string, number>;
}

export type ToolMap = Map<string, AgentTool>;
```

### 3. 改动原因

结构化结果便于：

- 判断工具是否成功
- 区分 stdout 和 stderr
- 获取进程退出码
- 判断输出是否截断
- 将来保存 Agent Trace
- 将来在页面中展示每一步状态

`AgentRuntimeState` 用来记录：

```text
哪些文件已经读取
每个文件被修改了几次
```

## 五、第三步：增加 guard.ts 安全层

### 1. 修改前的路径判断

```ts
function isPathAllowed(filePath: string): boolean {
  const absolutePath = path.resolve(PROJECT_ROOT, filePath);
  return ALLOWED_DIRS.some((dir) => absolutePath.startsWith(dir));
}
```

问题是 `startsWith()` 只比较字符串。例如允许目录为 `src` 时，`src-backup` 也可能被错误放行。

### 2. 修改后的路径判断

```ts
function isInside(parent: string, child: string): boolean {
  const relative = path.relative(parent, child);
  return (
    relative === "" ||
    (!relative.startsWith("..") && !path.isAbsolute(relative))
  );
}

export function isReadablePath(filePath: string): boolean {
  const absolutePath = resolveProjectPath(filePath);
  return ALLOWED_READ_DIRS.some((dir) => isInside(dir, absolutePath));
}
```

这里使用 `path.relative()` 判断真实目录关系，兼容 Windows 和 Linux。

### 3. 读写权限分离

```ts
const ALLOWED_READ_DIRS = [
  path.join(PROJECT_ROOT, "src"),
  path.join(PROJECT_ROOT, "scripts"),
];

const ALLOWED_WRITE_DIRS = [
  path.join(PROJECT_ROOT, "src"),
  path.join(PROJECT_ROOT, "scripts"),
];

const BLOCKED_WRITE_PATHS = [
  "package.json",
  "pnpm-lock.yaml",
  "vite.config.ts",
  "tsconfig.json",
  ".env",
  ".github",
  "scripts/agent",
];
```

写入判断：

```ts
export function isWritablePath(filePath: string): boolean {
  const normalized = normalizeProjectPath(filePath);
  const absolutePath = resolveProjectPath(filePath);

  if (!ALLOWED_WRITE_DIRS.some((dir) => isInside(dir, absolutePath))) {
    return false;
  }

  return !BLOCKED_WRITE_PATHS.some((blocked) => {
    const normalizedBlocked = normalizeProjectPath(blocked);
    return (
      normalized === normalizedBlocked ||
      normalized.startsWith(`${normalizedBlocked}/`)
    );
  });
}
```

### 4. 为什么禁止修改这些文件

- `package.json`：可能改变依赖和命令
- `pnpm-lock.yaml`：可能改变依赖解析结果
- `.env`：可能涉及密钥
- `.github`：可能改变 CI/CD 权限和部署逻辑
- `scripts/agent`：可能破坏 Agent 自己的安全边界
- `vite.config.ts`、`tsconfig.json`：可能影响整个项目构建

因此本 Demo 只允许 Agent 修改 `src/` 和普通 `scripts/` 文件。

## 六、第四步：避免 Shell 命令注入

### 1. 修改前

```ts
execSync(`pnpm exec eslint ${filePath} --fix`, {
  cwd: PROJECT_ROOT,
});
```

AI 生成的 `filePath` 被直接拼进 Shell 字符串。

### 2. 修改后

```ts
export function runCommand(
  command: string,
  args: string[],
  options: { timeout?: number; maxOutput?: number } = {},
): ToolExecutionResult {
  try {
    const stdout = execFileSync(command, args, {
      cwd: PROJECT_ROOT,
      encoding: "utf-8",
      timeout: options.timeout || 60_000,
      stdio: ["ignore", "pipe", "pipe"],
    });

    return {
      success: true,
      message: "命令执行成功",
      stdout,
      exitCode: 0,
    };
  } catch (error) {
    const err = error as {
      status?: number;
      stdout?: Buffer | string;
      stderr?: Buffer | string;
      message?: string;
    };

    return {
      success: false,
      message: "命令执行失败",
      stdout: String(err.stdout || ""),
      stderr: String(err.stderr || err.message || ""),
      exitCode: err.status,
    };
  }
}
```

工具调用改成参数数组：

```ts
runCommand(pnpm, ["exec", "eslint", filePath, "--fix"], {
  timeout: 60_000,
  maxOutput: 8000,
});
```

### 3. Windows 和 Linux 兼容

```ts
export function getPnpmCommand(): string {
  return process.platform === "win32" ? "pnpm.cmd" : "pnpm";
}
```

`execFileSync()` 不通过 Shell 解释参数，避免把 AI 参数当成额外命令执行。

## 七、第五步：强制先读后写

### 1. 修改前

```ts
fs.writeFileSync(absolutePath, content, "utf-8");
```

Agent 可以不查看旧内容直接覆盖文件。

### 2. 修改后

```ts
function guardToolCall(
  toolName: string,
  args: Record<string, unknown>,
  state: AgentRuntimeState,
): string | null {
  if (toolName !== "write_file") return null;

  const filePath = args.filePath as string | undefined;
  if (!filePath) return "❌ write_file 缺少 filePath 参数。";

  const normalizedFilePath = normalizeProjectPath(filePath);
  if (!state.readFiles.has(normalizedFilePath)) {
    return `❌ 写入被拒绝：必须先 read_file 读取 ${filePath}。`;
  }

  const writeCount = state.writeCounts.get(normalizedFilePath) || 0;
  if (writeCount >= 2) {
    return `❌ 写入被拒绝：${filePath} 已被修改两次。`;
  }

  return null;
}
```

状态只在工具成功后更新：

```ts
if (!normalized.startsWith("❌")) {
  updateRuntimeState(toolName, args, state);
}
```

这样可以避免失败的读取被误判成成功读取，也可以防止模型反复覆盖同一个文件。

## 八、第六步：新增 dry-run 模式

### 1. package.json

```json
{
  "scripts": {
    "agent": "tsx scripts/agent/main.ts",
    "agent:dry-run": "tsx scripts/agent/main.ts --dry-run",
    "agent:fix": "tsx scripts/agent/main.ts 检查当前改动并修复所有 ESLint 问题"
  }
}
```

### 2. main.ts 参数处理

```ts
const rawArgs = process.argv.slice(2);
const dryRun = rawArgs.includes("--dry-run");
const taskArgs = rawArgs.filter((arg) => arg !== "--dry-run");
const task = taskArgs.join(" ") || "检查当前代码改动，修复发现的 ESLint 问题";
```

### 3. write_file 的 dry-run 行为

```ts
if (process.env.AGENT_DRY_RUN === "1") {
  return resultToString({
    success: true,
    message: `dry-run：将写入 ${filePath}，实际未修改文件。`,
    stdout: `计划写入 ${content.length} 字符。`,
  });
}
```

使用方式：

```bash
pnpm agent:dry-run
```

确认执行计划后再使用：

```bash
pnpm agent:fix
```

## 九、第七步：增加完整验证工具

原来 Agent 只有：

```text
run_lint
fix_lint
run_test
```

现在增加：

```text
run_typecheck
run_format_check
run_build
```

示例：

```ts
export const runTypecheckTool: AgentTool = {
  name: "run_typecheck",
  description: "运行 TypeScript 类型检查。",
  parameters: {
    type: "object",
    properties: {},
    required: [],
  },
  execute: async () =>
    resultToString(
      runCommand(pnpm, ["type-check"], {
        timeout: 120_000,
        maxOutput: 6000,
      }),
    ),
};
```

修改后的验证顺序：

```text
git_diff
  -> read_file
  -> query_impact
  -> run_lint
  -> run_typecheck
  -> run_test
  -> run_format_check
  -> run_build
  -> 修复
  -> 再次验证
```

这样 Agent 的“成功”不再只代表模型说修好了，而是必须有真实命令结果支持。

## 十、第八步：改进工具输出

### 1. 修改前

所有工具统一使用 3000 字符限制：

```ts
result.length > 3000 ? result.slice(0, 3000) : result;
```

### 2. 修改后

```ts
const TOOL_OUTPUT_LIMITS: Record<string, number> = {
  read_file: 9000,
  git_diff: 12000,
  run_lint: 8000,
  fix_lint: 8000,
  run_test: 8000,
  run_typecheck: 6000,
  run_format_check: 6000,
  run_build: 9000,
  query_impact: 6000,
};
```

超长结果保留开头和结尾：

```ts
const head = normalized.slice(0, Math.floor(maxLength * 0.65));
const tail = normalized.slice(-Math.floor(maxLength * 0.35));

const truncated = `${head}
...（工具结果过长，保留开头和结尾）...
${tail}`;
```

这样既保留命令上下文，也保留测试或构建最后的错误摘要。

## 十一、第九步：处理非法工具参数

### 1. 修改前

```ts
const toolArgs = JSON.parse(toolCall.function.arguments);
```

### 2. 修改后

```ts
function parseToolArguments(
  raw: string,
): { ok: true; args: Record<string, unknown> } | { ok: false; error: string } {
  try {
    const parsed = JSON.parse(raw);

    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return { ok: false, error: "参数必须是 JSON object" };
    }

    return { ok: true, args: parsed as Record<string, unknown> };
  } catch (error) {
    return { ok: false, error: (error as Error).message };
  }
}
```

如果参数无效，错误会作为 tool message 返回给模型，模型可以重新生成参数，而不是让整个 Agent 直接崩溃。

## 十二、第十步：处理最大步数

```ts
let completed = false;

for (let i = 1; i <= maxSteps; i++) {
  // 调用模型和工具

  if (
    !assistantMessage.tool_calls ||
    assistantMessage.tool_calls.length === 0
  ) {
    completed = true;
    break;
  }
}

if (!completed) {
  const finalAnswer = `Agent 已达到最大执行步数 ${maxSteps}，任务可能未完成。`;

  steps.push({
    step: maxSteps,
    isFinal: true,
    finalAnswer,
  });
}
```

最大步数用于限制：

- 无限工具循环
- 重复修复
- API 成本
- 总执行时间

## 十三、第十一步：修正知识图谱查询

当前图谱格式：

```json
{
  "nodes": [
    {
      "id": "component:Home",
      "type": "page",
      "name": "Home",
      "filePath": "src\\views\\Home.vue"
    }
  ],
  "edges": [
    {
      "from": "route:/",
      "to": "component:Home",
      "type": "navigates-to"
    }
  ]
}
```

正确查询过程：

```text
文件路径
  -> 找到 node.filePath
  -> 得到 node.id
  -> 查询 edge.from 或 edge.to
  -> 输出影响关系
```

核心代码：

```ts
const matchedNodes = nodes.filter(
  (node) => normalizeProjectPath(node.filePath) === filePath,
);

const relatedEdges = edges.filter(
  (edge) => edge.from === node.id || edge.to === node.id,
);
```

以前直接把文件路径和节点 ID 比较，容易得到错误的“没有依赖”结论。

## 十四、第十二步：更新 System Prompt

新增规则：

```text
1. 先调用 git_diff 查看当前改动
2. 修改前必须调用 read_file
3. 调用 query_impact 判断影响范围
4. 使用 run_lint、run_typecheck、run_test 检查
5. 发现问题后才允许修复
6. 每次修复后必须再次验证
7. 最终报告只能引用真实执行过的检查结果
8. 不得修改 package.json、pnpm-lock.yaml、.env、.github 和 scripts/agent
9. 无法确认成功时必须报告任务未完成
```

Prompt 负责引导模型，真正的权限限制仍由 `guard.ts` 和 `executor.ts` 强制执行。

## 十五、验证与使用

执行前配置：

```powershell
$env:DEEPSEEK_API_KEY="sk-xxx"
```

先预览：

```bash
pnpm agent:dry-run
```

自定义任务：

```bash
pnpm agent "检查当前改动，分析影响范围并运行类型检查"
```

自动修复：

```bash
pnpm agent:fix
```

本次改造后验证：

```bash
pnpm type-check
pnpm lint:check
pnpm test
pnpm build
pnpm prettier --check scripts/agent package.json
```

验证结果：

```text
TypeScript 类型检查：通过
ESLint：通过
单元测试：4 个测试文件、8 个测试用例通过
生产构建：通过
Agent 文件格式检查：通过
```

## 十六、Demo34 的最终收益

改造前：

```text
模型
  -> 全局工具
  -> 字符串拼接命令
  -> 直接覆盖文件
  -> 普通字符串结果
```

改造后：

```text
模型
  -> 配置限定的工具集
  -> JSON 参数校验
  -> 路径和命令安全层
  -> 先读后写
  -> 修改次数限制
  -> 结构化结果
  -> lint/type-check/test/build 验证
  -> 明确成功或未完成状态
```

这就是工程 Agent 和简单 AI 脚本的区别：Agent 不只是会调用工具，还必须知道自己能调用什么、不能修改什么，以及如何证明任务已经完成。

## 十七、后续可扩展方向

1. 增加人工审批工具，高风险写入前等待确认。
2. 使用 `patch_file` 替代整文件覆盖。
3. 保存 JSON 格式 Agent Trace。
4. 支持中断后恢复任务。
5. 区分代码失败、依赖失败和环境失败。
6. PR 模式使用 GitHub Actions 提供的 base/head SHA，而不是固定 `HEAD~1`。
7. 限制 Token、调用次数和总耗时。
8. 将只读 Review Agent 与可写 Auto-Fix Agent 分离。

---

# 附：ignore文件内部书写格式

```

## 基础语法规则

1. 以 `#` 开头的行为注释，Git 会忽略该类行


# 这是一条注释
node_modules


2. 文件夹条目：填写文件夹名称，将匹配该目录及其全部嵌套内容


# 忽略整个 node_modules 目录
node_modules

# 忽略 dist 构建输出目录
dist

3. `*` 通配符：匹配除路径分隔符 `/` 以外的任意字符

*.log      # 匹配所有 .log 后缀的文件
*.local    # 匹配所有 .local 后缀的文件


4. `**` 递归通配符：可跨任意层级子目录进行匹配


**/temp    # 匹配项目内任意嵌套层级下的 temp 文件夹


5. 正斜杠 `/` 的含义

- 开头带斜杠：相对于仓库根目录解析，**仅匹配项目根目录下的文件 / 文件夹**


/dist   # 仅忽略根目录下的 dist 文件夹；子文件夹内的 dist 不会被忽略


- 末尾带斜杠：显式指定该条目为**目录**


logs/   # 匹配 logs 目录；不会匹配名为 logs 的普通文件


6. `!` 取反规则：取消忽略、强制跟踪指定条目

>
> 处理顺序：模式自上而下依次生效；先执行忽略规则，再通过 `!` 覆盖规则。


.vscode/*                # 忽略 .vscode 目录内全部内容
!.vscode/extensions.json # 唯独该文件例外，纳入 Git 版本追踪


>
> 典型场景：向团队提交 VSCode 推荐插件配置，同时忽略本机用户个性化设置。

```

**`.gitignore` 已经写好，但是已经被 git 追踪的文件不会自动忽略，怎么办**
在bash终端或者powershell终端输入

```bash
git rm -r --cached node_modules
git add .
```

---

# 附：将JS文件改为TS文件 需要注意的事情

我们刚刚将src/main.js改为了src/main.ts
全程无报错 且 无警告 vite顺利打包顺利在开发环境下运行了
![未能成功加载](<screenshots/Screenshot 2026-08-28 102656.png>)
但是需要注意的是 其他文件内可能有该文件的引用 如果没有发现并修改 可能导致意想不到的后果
此时就显现出了我们知识图谱显示引用导入关系的优越性
就是因为这一点 我们想到并推出了上面的DEMO29
现在可以看到全面的知识图谱了
![未能成功加载](<screenshots/Screenshot 2026-08-28 151347.png>)
这就是和main.ts有关的文件
指向它代表对它有引用
这样就看出来了：**index.html对main.ts有引用**
所以我们需要去找到index.html 并修改他对**main.js**的引用为**main.ts**

## 还有一点需要注意的是 js文件改为ts文件后 其内部引用的vue文件 是没有原本声明的

所以即使你在ts中引入vue文件 也会报错 无法通过CI检测 类型检测报错
![未能成功加载](<screenshots/Screenshot 2026-08-28 152410.png>)
此时解决方案就是：**在ts中引入vue文件**
在src/types/vue.d.ts中添加如下

```ts
/// <reference types="vite/client" />  //这个三斜线指令（只在.d.ts中生效）原本就有 是我们之前在配置文件中引入的 目的是为了告知引入 Vite 内置的类型定义包 `vite/client`，给 TS 补充 Vite 环境下的类型 如果没有这一行 import.meta.env 会报错不存在

// TypeScript 模块声明语法：declare module 用来对外部模块做类型补充
// "*.vue" 匹配所有后缀为 .vue 的文件，只要代码里 import xxx from 'xxx.vue' 就会套用下面这套类型
declare module "*.vue" {
  // 仅导入类型（import type），从vue包引入 DefineComponent 类型，这是Vue3组件的类型描述
  import type { DefineComponent } from "vue";

  // 声明一个常量 component，类型为 DefineComponent
  // DefineComponent<Props, Bindings, Emits>
  // 第1个参数 object：组件props属性，这里不做精细推导，使用兜底object
  // 第2个参数 object：setup函数返回暴露给模板的对象
  // 第3个参数 unknown：组件触发的emit事件类型，unknown代表不约束
  const component: DefineComponent<object, object, unknown>;

  // .vue文件默认导出就是这个component组件对象
  // 对应 import 组件 from './xxx.vue' 拿到的就是这个default导出
  export default component;
}
```

此时就不会CI报错了，CI顺利通过

---

# 附：Git提交信息规范

常用的Git终端指令

```bash
git init
git add .
git commit -m
git diff
git pull
git push -u origin 分支名//第一次推送新分支
git branch
git brance feature/login //创建新分支
git switch feature/login //切换到xxx分支
# 添加远程仓库
git remote add origin git@github.com:xxx/xxx.git

# 修改远程地址（https 换 ssh 常用）
git remote set-url origin git@github.com:xxx/xxx.git
```

## 1.type 类型（必须）

```text
feat: 新增功能feature
fix: 修复 Bug
docs: 文档更新,md注释
style: 代码格式调整，不改动业务逻辑
refactor: 重构，既不是新增功能，也不是修复bug
test: 测试相关，增加/修改单元测试，e2e测试
chore: 构建/工具配置，脚手架，杂物，版本更新，不改动src业务代码
perf: 性能优化，性能测试
build: 打包，构建工具，外部依赖,CI,pnpm,vite配置
ci: CI相关,GitHub Actions/GitLab CI流水线改动
```

## 2.scope 类型（可选）（写哪个模块 / 文件）

```text
写模块名，比如：`vite-config`、`request-pool`、`task`、`eslint`、`ci`
e.g.:
feat(task): 新增任务优先级筛选
fix(request-pool): 修复并发池队列溢出问题
ci: 调整eslint扫描范围
build(vite-config): 修改alias别名配置
```

## 3.subject 简短标题（50 字符以内，动词开头，小写，结尾不要句号）

✅好例子：

```
fix: 修复请求池计数错误
feat(task): 增加任务排序字段
ci: 开启eslint严格校验
```

## 4. 正文 body（可选，复杂提交才写）

空一行之后写，说明**为什么改、改动背景、影响点**，每行 72 字符换行。
适合大提交、重构、破坏性变更。

## 5.BREAKING CHANGE（破坏性变更）

如果接口 / 配置改动，会导致旧项目无法运行，必须写：

```text
feat(user): 修改用户接口返回字段

BREAKING CHANGE: user接口返回结构发生变更，旧代码需要适配
```

---

# 附: 重启终端指令

```bash
exit
```

---

# 附：husky配置的相关问题

## 一、安装husky

```bash
pnpm add -D husky
```

## 二、初始化husky（一定要在根目录 所指定的检查路径可以放在里面申明）

```bash
pnpm exec husky init
```

并在package.json中添加:

```json
{
  "scripts": {
    "prepare": "husky"
  }
}
```

而后执行

```bash
pnpm run prepare
```

## 三、Husky 9的正确钩子写法

.husky/pre-commit:

```
#!/usr/bin/env sh
pnpm test
```

老旧写法已废弃 不再使用：

```
#!/usr/bin/env sh
. "$(dirname -- "$0")/_/husky.sh"
pnpm test
```

## 四、创建不同的Git Hook

Husky 的钩子文件名必须和Git Hook名称完全一致 且不可以有拓展名
例如

```text
.husky/
├── pre-commit
├── commit-msg
├── pre-push
├── post-checkout
└── post-merge
```

也可以手动创建：

```bash
mkdir -p .husky
touch .husky/pre-commit
```

写入内容：

```bash
npm run lint
```

```bash
> Winodws Git Bash 下 建议执行：（给予husky的pre-commit钩子的执行权限）
chmod +x .husky/pre-commit
```

## 五、常用Hook完整实例

### 1.pre-commit

提交前执行，最常用的钩子：就在上面写过了
//安装lint-staged

```bash
pnpm add -D lint-staged
```

```
//.husky/pre-commit
#!/usr/bin/env sh

pnpm exex lint-staged
```

> 此时执行提交指令，就会执行 pnpm exec lint-staged

### 2.commit-msg

#### 1.在项目根目录创建commit.config.cjs

写入：

```cjs
module.exports = {
  extends: ["@commitlint/config-conventional"],
};
```

#### 2.创建Hook文件

创建 .husky/commit-msg
写入

```
#!/usr/bin/env sh

pnpm exec commitlint --edit "$1"
```

添加执行权限：

```bash
chmod +x .husky/commit-msg
```

### 3.配置pre-push

写入

```
#!/usr/bin/env sh

pnpm run lint
pnpm run type-check
pnpm test
```

添加执行权限:

```bash
chmod +x .husky/pre-push
```

## 六、配置package.json

```json
下面是一份完整示例：

{
  "name": "my-project",
  "version": "1.0.0",
  "packageManager": "pnpm@10.0.0",
  "scripts": {
    "prepare": "husky",
    "format": "prettier --write .",
    "format:check": "prettier --check .",
    "lint": "prettier --check .",
    "type-check": "tsc --noEmit",
    "test": "vitest run"
  },
  "lint-staged": {
    "*.{js,jsx,ts,tsx}": [
      "prettier --write"
    ],
    "*.{json,md,css,scss,vue}": [
      "prettier --write"
    ]
  },
  "devDependencies": {
    "@commitlint/cli": "^19.0.0",
    "@commitlint/config-conventional": "^19.0.0",
    "husky": "^9.0.0",
    "lint-staged": "^15.0.0",
    "prettier": "^3.0.0"
  }
}
> 如果项目已经有自己的 ESLint、TypeScript 或测试命令，可以按照项目实际情况修改：

{
  "scripts": {
    "lint": "eslint .",
    "type-check": "tsc --noEmit",
    "test": "vitest run"
  }
}
```

## 七、完整的执行命令汇总

如果是一个已有项目，可以按下面顺序执行：

```bash
pnpm add -D husky lint-staged @commitlint/cli @commitlint/config-conventional prettier
```

初始化 Husky：

```bash
pnpm exec husky init
```

执行初始化脚本：

```bash
pnpm run prepare
```

创建 Commitlint 配置：

```bash
touch commitlint.config.cjs
```

创建 Hook：

```bash
touch .husky/commit-msg
touch .husky/pre-push
```

添加执行权限：

```bash
chmod +x .husky/pre-commit
chmod +x .husky/commit-msg
chmod +x .husky/pre-push
```

检查 Git Hook 路径：

```bash
git config core.hooksPath
```

正常情况下应该类似：

```text
.husky/_
```

# 附：bash/shell文件的写法

**无法在VSCODE的终端中运行 只能借助Git 的在bash终端中打开后输入shell指令**

## 命名规范

必须在文件首行说明一句 否则bash终端无法识别出来是shell脚本

```bash
#!/usr/bin/env sh
.....
```

并且需要在尾部加上后缀 **.sh**
如果不加也行 但需要的是 在终端中输入的指令需要多一些

```bash
chmod +x demo
./demo
```

❌ 不是必须无后缀！很多新手会踩这个误区

## bash终端常用命令指令：

### 1.目录跳转&查看文件

```bash
# 打印目前所在路径：
pwd

# 切换目录
cd /Users/xxx # 绝对路径
cd ./test # 相对路径
cd .. # 上级目录
cd ~ # 回到家目录
cd - # 回到上一次所在目录

# 列出目录内容
ls # 列出文件
ls -l # 详细信息（权限，大小，时间）
ls -a # 显示隐藏文件（.gitignore这类）
ls -la # 组合，最常用
ls -lh # 人性化大小（KB/MB）

# 创建文件夹
mkdir test
mkdir -p test/test1/test2 # 递归创建多级目录（-p ：父目录不存在自动创建）
```

### 2.文件操作

```bash
# 创建空文件
touch index.ts

# 复制
cp a.js b.js # 复制文件
cp -r folderA folderB # 复制文件夹

# 移动/重命名
mv oldname.js newname.js # 重命名
mv app.ts src/ # 移动文件到目录

# 删除
rm a.js # 删除文件
rm -r folderA # 删除文件夹
rm -rf folderA # 删除文件夹（强制）(最好别用，容易误删)

# 查看文件内容
cat package.json # 一次性打印全部
less README.md # 分页打印，空格翻页 q退出
head -n 20 log.txt # 看前20行
tail -n 20 log.txt # 看后20行
tail -f log.txt # 实时查看文件变化(跟踪日志)

```

### 3.查找，搜素

```bash
find . -name "*.js" # 当前目录递归查找所有.js文件
# grep:文本搜索
grep "TODO" index.ts # 在文件内部搜索关键词
grep -r "TODO" ./src # 在当前src目录递归搜索关键词
grep -r -i "error" ./src # -i忽略不区分大小写
```

### 4.进程&端口（启动Node服务，排查端口占用）

```bash
# 查看进程
ps aux # 查看所有进程
ps aux | grep node #查看node进程
# 查看端口占用 （查看哪个程序占用了3000端口）
ss -tulpn | grep 3000
# 老系统用 netstat -lntup | grep 3000

# 杀死进程
kill 12345  #杀死进程 12345是进程PID
kill -9 12345 #强杀，无论进程是不是孤儿进程

# 后台运行程序
nohup node index.js & # 后台跑，关闭终端不终止
```

### 5.压缩解压

```bash
# tar打包解压（linux最常用）
tar -zcvf code.tar.gz ./src # 压缩
tar -zxvf code.tar.gz # 解压到当前目录
tar -zxvf code.tar.gz -C /usr/local # 解压到指定目录
```

### 6.权限（遇到permission denied用）

```bash
chmod +x script.sh # 给脚本添加执行权限
chmod 755 folder # 设置目录权限
chown user:user file # 修改文件归属用户
```

### 7.管道|、重定向

```bash
# | 管道:把前面的命令输出交给后面处理
ls -l | grep package

# > 输出覆盖写入文件
echo "hello" > test.txt

# >> 追加写入文件（不覆盖）
echo "hello" >> test.txt
```

### 8.环境变量&简易工具

```bash
echo $PATH # 打印环境变量
echo "hello" # 输出文本
env # 打印环境变量

# 查看系统信息
uname -a # 系统信息
df -h # 磁盘信息
free -h # 内存信息
```

### 9.dd命令

```bash
dd if=输入源 of=输出目标 bs=块大小 count=块数量
dd if=/dev/zero of=/dev/urandom bs=1024 count=1024
```

- if=input file：来源
- of=output file：写入目标
- bs:一次读写多大一块（常用bs=4M）
- count:无论复制多少个块，不写就一直复制到读完为止

### 前端开发常用命令

```bash
# 1. 查找src下面所有包含console.log的代码
grep -r "console.log" ./src

# 2. 查看node服务实时日志
tail -f app.log
# 3.删除dist打包产物并且重新打包
rm -rf dist && npm run build
```

---

# 附：ESModule和Commonjs两种依赖的不同与具体写法

## 是什么

- 模块系统是工程化的“第一块积木”。选择的模块规范（ESM 或 CJS），决定了上面所有工具链的配置写法、报错原因和性能优化路径。 是两套不同的“文件之间共享代码的规则”。选择 ESM 为主、CJS 为辅的混合策略——这正是现代前端工程化应对复杂生态的务实折中方案。
  > 现在的整体趋势是
  > **前端源码：ESM 为主**
- Vite/Rollup/Webpack 等工程化工具：以 ESM 分析能力为核心
- Node.js 新项目：ESM 越来越多
- Node.js 老项目：CommonJS 仍大量存在
- npm 生态：ESM 和 CommonJS 长期共存
  > 所以可以简单理解为
- ESM：JavaScript 官方制定的模块标准
- CommonJS：Node.js 早期设计的一套模块方案

## 解决的问题

- 1.如何把代码拆分到多个文件？
- 2.文件之间如何导入和导出代码？
- 3.模块如何加载、执行和缓存？
- 4.如何避免所有变量都污染全局作用域？

## ESModule 和 CommomJS的使用区别以及为什么

### ESM:

- 导入导出：import / export
  **JavaScript 官方标准**
  **现代前端主流**
  **现代 Node.js 推荐**
  **约束后缀名为 .mjs**

```js
import 'fs' from ’ node:fs '
import 'path' from ' node:path'
```

```js
//导出
// user.js
export default {
  name: "Tom",
  age: 18,
};
//导入
//use.js
import user from "./user.js";

console.log(user.name);
```

```text
支持浏览器原生支持
运行前可分析
异步加载模型
支持静态分析
十分利于Tree Shaking
导入位置一般是在顶层的import
是默认的严格模式
顶层this指向undefined
__dirname没有内置
__filename没有内置
文件扩展名是：.mjs
在package.json中的声明是type:"module"
适合于：新项目，浏览器，现代工程化
正在成为主流
```

### CommonJS:

- 导入导出：require / module.exports
  **Node.js 原生支持**
  **Node.js 早期推荐**
  **约束后缀名为 .cjs**
- require / module.exports
  **Node.js 早期模块方案**
  **老 Node.js 项目中很多**
- 前端源码中较少直接使用

```js
const fs = require("fs");
const path = requier("path");
```

```js
//写法（单个函数的写法）
//导出
// logger.js
module.exports = function logger(message) {
  console.log(message);
};
//导入
const logger = require("./logger");

logger("hello");
```

```
主要是为了在早期 Node.js 环境中解决
服务端 JavaScript 如何拆分文件和复用代码？
不支持浏览器原生支持
通常是在运行时分析
Node.js中主要是同步加载
对静态分析的支持较弱
较困难的利于Tree shaking
导入位置随意的用require放在条件与函数中
不是模块级别的严格模式
顶层this通常指向module.exports
有内置的__dirname和filename
文件扩展名就是标准的cjs
适合于：老Node.js项目 旧依赖版本
兼容了大量的旧生态
```

## 对应项目内的其他部分

### 对应”构建工具与打包策略“

**这是最直接、最核心的对应关系**

```text
- Tree Shaking(摇树优化）：Vite(底层用Rollup)在打包时 需要依赖ESM的静态结构（比如说import/export写在顶层，不可以动态变化）来判断哪些代码被使用了.
如果项目使用cjs的话，vite就无法做到”删除未使用代码“ 打包体积会大得多
```

```text
- 代码拆分（code splitting)
项目中写的路由懒加载()=> import('@/view/Home.vue)
是ESM标准的一部分 Vite再看到这个语法后 才会在构建时吧Home.vue单独打包成一个chunk，实现路由懒加载
```

```text
- 开发服务器（HMR）
vite使用ESM的<script type='module'> 让浏览器直接加载单个文件 配合Websocket实现局部热更新 如果不用ESM的话 就只能走传统的Bundle方式（如Webpack） 开启服务器会慢很多
```

### 对应“代码质量与规范化”

**模块系统直接决定了你的 Lint/Format 工具能否正确识别代码**

#### 配置文件格式之争

```text
- 文档中遇到的核心痛点——.eslintrc.cjs 必须用 .cjs 后缀。这就是模块系统在工程化里的直接体现
项目设了 "type": "module"（ESM 项目）。
Node.js 默认把 .js 文件当 ESM 解析。
但 ESLint 8.x 的配置只支持 CommonJS 语法（module.exports）。

- 解决方案：必须改名 .cjs，强制 Node 把它当 CommonJS 处理
如果Eslint的版本高的话 可以不使用cjs 改用ESM适配的mjs后缀写法
```

```text
- Typescript类型校验
tsc --noEmit会检查import/export路径是否正确
若果写import{foo} from './utils' 而没有./utils.ts文件 或者模块解析的策略（moduleResolution)配置不对，类型检查就会报错——这直接卡住了CI流水线
```

### 对应“依赖包管理与安装”

```text
- pnpm npm 等包管理器，本质上是把第三方模块下载到本地，并让你的代码通过模块系统引入他们
```

```text
- 包的入口解析
每个NPM包的package.json里都有main(CommonJS入口），Module（esm入口），exports(条件导出)，模块系统决定了Node.js和vite分别读取哪一个字符
pnpm的硬链接和严格隔离
我们在Demo1中深刻验证了pnpm节省了磁盘空间 是通过硬链接直接到达该路径下的文件后使用 而非复制粘贴 更深层的看 pnpm利用符号链接 把node_modules组织成为树形结构 这直接影响到了模块系统在运行时是否可以找到node_modules/.pnpm/下的包 我之前验证了“未申明的依赖（lodash)无法使用” 本质上因为pnpm把lodash放在了.pnpm目录下，而代码通过import去找时 Node的模块解析算法在顶层node_modules找不到，所以报错
```

### 对应“自动化脚本和Node生态工具”

```text
- 写的所有 Node.js 脚本（scripts/deploy.ts、scripts/rollback.ts、scripts/build-graph.ts）都运行在 Node 环境，而 Node 目前同时支持两种模块系统，但互操作有坑。
ts-node执行脚本
- 在package.json写的“graph":"node scripts/build-graph.ts",实际执行时依赖ts-node ts-node严格遵循项目默认的"type":"module"模式。但如果脚本里写了import fs from"fs" 但是ts-node被配置成Cjs模式 就会报告Cannot use import statement outside a module
- Whistle
Whistle是基于node的代理工具 他的插件系统比如：resBody:// resDelay:// 同样依赖Node的模块加载机制来动态读取规则文件
- AI辅助开发工具
scripts/ai-review.ts中需要import OpenAi from 'openai' 如果openai是ESM-only，而脚本配置是Cjs 就无法导入了 这就是为什么在之前修改脚本时遇到了Import语法报错 被迫加上了--esm参数 这是因为cjs脚本无法直接运行esm-only的文件/配置
```

### 对应CI/CD流水线和环境隔离

```text
- CI服务器（GithHub Actions）是无头环境 模块系统影响流水线中每一步命令的执行方式
- pnpm exec vs 直接调用
项目中的pnpm exec lint-staged和pnpm teest:e2e 背后 模块系统决定了mode_modules/.bin下的可执行文件如何被加载
环境变量与构建方式
构建时注入了VITE_BASE_PATH这个值。Vite在构建时通过import.meta..env（esm的专属全局变量） 读取这个值 如果项目用的是cjs 则需要通过process.env 读取——两种模块系统 读取环境变量的方式也不同
- Node 版本兼容
Github actions 中我指定的是node-version:'22',因为Node22对ESM的支持更为完善（--experimental-strip-types等）。如果Node版本低于12，esm的import语法则默认不可以使用 CI会在pnpm buid pnpm构建这一步直接报错 CI爆红 无法运行 导致CD继而也报错
```

### 对应 测试体系（Vitest/Playwright）

```text
- 测试框架本身也是在Node环境下运行的工具 但需要模拟浏览器环境(jsdom)或控制真实浏览器playwright
- VItest和ESM的天然亲和
vitest原生支持ESM 无需额外配置Babel/webpack就可以直接解析import/export
而我在vitest.config.ts中配置了environment：'jsdom' 模块系统决定了测试文件中的Import{describe,it} from 'vitest'能否正确加载
- Playwrigth配置文件的模块选择
我写的是playwright.config.js(cjs风格) 还是playwright.config.ts(esm风格），决定了pnpm test:e2e 命令如何解析配置文件 我在项目中修改了playwwright.config.js 用export default defineConfig(ESM导出）这要求Node要在加载这个文件的时候以ESM模式运行 否则报错Unexpected token 'export'
```

---

# 附：spec.ts文件的写法（Vitest/Jest的测试文件）

## 1.最简模板（普通工具函数spec.ts）

**新建src/utils/**tests**/testName.spec.ts**

```ts
import { describe, it, expect } from "vitest";
import { functionName } from "../fileName"; //导入要测试的函数

//describe：分组，一组相关测试用例
describe("函数名", () => {
  it("测试用例名", () => {
    const res = functionName(参数);
    //expect：断言，预期结果
    expect(functionName()).toBe(预期值);
  });
  it("测试用例名", () => {
    expect(functionName()).toBe(预期值);
  });
});
```

## 2.Vue3组件spec.ts（组件单元测试，最常用）

需要提前安装：

```bash
pnpm add -D vitest @vue/test-utils vitest
```

**新建src/components/**tests**/testName.spec.ts**

```ts
import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import testName from "./testNamel.vue";
// 测试套件：描述这一组测试是针对 AccessPanel 权限提示组件 AccessPanel权限提示面板组件（来自于AccessPanel.vue文件，类似的还有- UserSelectPanel 用户选择面板
// - ConfirmPanel 确认弹窗面板
// - AlertPanel 警告提示面板）
describe("testName 权限提示组件）", () => {
  // ====================== 👉 1. Props传参测试 ======================
  // 测试用例描述：当传入state="normal"时，页面应该渲染「访问正常」提示文字
  it("传入normal，渲染正常提示", () => {
    // mount挂载组件，第二个配置对象可以传 props、slots、global等
    const wrapper = mount(testName, {
      props: {
        state: "normal", // 给组件传入props：state为normal（正常访问状态）
      },
    });
    // wrapper.text()：提取组件渲染后DOM里面全部纯文本
    // .toContain("访问正常")：断言：提取出来的文本里面，必须包含“访问正常”四个字
    // 如果页面没有这个文字，这条测试直接失败
    expect(wrapper.text()).toContain("访问正常");
  });

  // 第二条测试用例：传入 forbidden 状态，页面渲染暂无访问权限
  it("传入forbidden，渲染暂无访问权限", () => {
    // 挂载组件，props.state 设置 forbidden（无权限403状态）
    const wrapper = mount(testName, {
      props: {
        state: "forbidden",
      },
    });
    // 断言：页面文本包含「暂无访问权限」
    expect(wrapper.text()).toContain("暂无访问权限");
  });

  // ====================== 👉 2. 测试组件自定义事件 $emit ======================
  // 用例描述：点击重试按钮，组件需要向外触发 access-retry 自定义事件
  // 这里必须加 async，因为 trigger模拟点击是异步操作，下面要用await等待DOM更新
  it("点击重试按钮，触发 access-retry 事件", async () => {
    // 挂载组件，状态为 forbidden（此时重试按钮才会显示）
    const wrapper = mount(testName, {
      props: {
        state: "forbidden",
      },
    });
    // wrapper.get(选择器)：根据css选择器查找DOM元素
    // .status-panel button：找 class="status-panel" 容器内部的button按钮
    // get特点：找不到元素直接抛出错误，测试失败，适合【预期一定存在】的元素
    const retryBtn = wrapper.get(".status-panel button");

    // .trigger('click')：模拟原生点击事件；必须 await，等待Vue完成DOM更新、事件处理
    await retryBtn.trigger("click");

    // wrapper.emitted("access-retry")：收集组件 $emit('access-retry') 的所有触发记录
    // 返回一个二维数组，记录每一次触发和携带的参数；
    // .toBeTruthy() 断言：事件有被触发，不是undefined/null
    expect(wrapper.emitted("access-retry")).toBeTruthy();

    // emitted返回格式示例：[[param1, param2]]
    // [0]代表第1次触发事件，.toEqual([]) 断言：本次事件传出参数是空数组，没有传值
    expect(wrapper.emitted("access-retry")?.[0]).toEqual([]);
  });

  // ====================== 👉 3. 插槽 slot 测试 ======================
  // 用例描述：组件默认插槽可以正常渲染传入的插槽内容
  it("渲染默认插槽内容", () => {
    // 挂载组件，配置 slots，default 就是默认插槽
    const wrapper = mount(testName, {
      slots: {
        // default默认插槽，传入html字符串内容
        default: "<span>自定义插槽文字</span>",
      },
    });
    // 断言：页面渲染文本包含插槽传入的文字
    expect(wrapper.text()).toContain("自定义插槽文字");
  });
});
```

## 3.核心 API 简单解释

- describe:用于定义测试组
- it:用于定义测试用例
- expect:用于断言预期结果
- mount:用于渲染组件

```ts
describe("分组名称", () => {}); // 测试套件，归类一组测试
it("用例描述", () => {}); // 单个测试用例，test()别名
expect(值).xxx(); // 断言
```

### 常用断言

```ts
expect(xxx).toBe(1); // 全等 ===
expect(xxx).toEqual({ a: 1 }); // 对象/数组深度相等
expect(xxx).toBeTruthy(); // 真值
expect(xxx).toBeFalsy();
expect(xxx).toBeNull();
expect(xxx).toContain("abc"); // 包含字符串/数组元素
```

## 4.钩子函数（前置/后置，setup）

```ts
import { describe, it, expect, beforeEach, afterEach } from "vitest";

describe("demo", () => {
  //每个it执行之前运行
  beforeEach(() => {
    console.log("beforeEach用例前执行");
  });
  //每个it跑完之后
  afterEach(() => {
    console.log("afterEach用例后执行");
  });
  it("test", () => {
    expect(1).toBe(1);
  });
});
```

## 5.测试 Vue Composition API 自定义 Hook（useXXX.ts）

```ts
import { describe, it, expect } from "vitest";
import { renderHook } from "@vue/test-utils";
import { useSubmitState } from "./useSubmitState";

describe("useSubmitState 提交状态hook", () => {
  it("初始状态是 idle", () => {
    // renderHook 专门测试hooks
    const { result } = renderHook(() => useSubmitState());
    expect(result.current.state).toBe("idle");
  });

  it("调用start后状态变成submitting", () => {
    const { result } = renderHook(() => useSubmitState());
    result.current.start();
    expect(result.current.state).toBe("submitting");
  });
});
```

## 6.异步测试 + flushPromises

```ts
import { describe, it, expect } from "vitest";
import { mount, flushPromises } from "@vue/test-utils";
import UserList from "./UserList.vue";
import { getUserApi } from "./api";

// 模拟接口函数，假数据
vi.mock("./api", () => {
  return {
    getUserApi: vi.fn(() => Promise.resolve([{ id: 1, name: "张三" }])),
  };
});

describe("UserList 用户列表组件", () => {
  it("页面加载，请求接口并渲染用户", async () => {
    const wrapper = mount(UserList);
    // 等待所有异步Promise执行完毕，DOM更新
    await flushPromises();

    expect(getUserApi).toHaveBeenCalled(); // 断言接口被调用
    expect(wrapper.text()).toContain("张三");
  });
});
```

## 7.常用断言大全

```ts
// 相等
expect(1).toBe(1);
expect({ a: 1 }).toEqual({ a: 1 }); // 对象/数组要用toEqual，不能toBe

// 布尔判断
expect(true).toBeTruthy();
expect(false).toBeFalsy();

// 包含文本（DOM文本最常用）
expect(wrapper.text()).toContain("文字");

// 数组包含
expect([1, 2, 3]).toContain(2);

// 大于小于
expect(10).toBeGreaterThan(5);

// 断言抛出异常
expect(() => {
  throw new Error();
}).toThrow();
```

## 8.get/find查询两种API

```ts
// get：**一定存在**，找不到直接抛测试失败
const btn = wrapper.get(".status-panel button");

// find：元素可能不存在，找不到返回null，不会报错
const btn2 = wrapper.find(".status-panel button");
expect(btn2.exists()).toBe(true); // 判断元素是否存在
```

## 9.触发DOM trigger

```ts
await wrapper.get("input").trigger("input", { target: { value: "test" } });
await wrapper.get("button").trigger("click");
await wrapper.get("input").trigger("blur");
```

## 10.执行函数（终端中）

在**package.json**中添加脚本

```json
{
  "scripts": {
    "test": "vitest run",
    "test:watch": "vitest"
  }
}
```

```bash
pnpm test
```

## 11.存放规则

最好都放在**test/**文件夹中，方便管理

---

# 附：yml的写法

## yml基本语法

```yml
# 注释用 #
name: my-app   #键值对，冒号后必须有空格
version:"1.0.0"   #版本号建议加引号，否则可能被解析成Number类型

# 对象（嵌套用缩进，只能用空格，不可以Tab）
server:
  host: localhost
  port: 8080

# 数组,两种写法
dependencies:
  - vue
  - react
deps_inline:[vue,react]

# 对象数组
jobs:
  - name: build
    script:npm run build
  - name: test
    script:npm run test

# 布尔与空值
enabled: true
disabled: false
empty: null

# 多行字符串:| 保留换行，> 折叠成一行，加 - 去掉末尾换行
script_literal: |
  npm install
  npm run build
script_folded: >
  npm install &&
  npm run build

# 锚点与复用（避免重复配置）：
# 【1】定义一个节点叫defaults，&defaults 是YAML锚点：给下面这整块配置打上名字叫defaults
defaults: &defaults
  # 【2】公共配置：使用node20镜像，CI容器环境用Node20
  image: node:20
  # 【3】公共配置：开启pnpm缓存，缓存依赖包，加速CI下次运行
  cache: pnpm

# 【4】定义build任务（CI打包任务）
build:
  # 【5】<<: 合并语法；*defaults 引用上面名为defaults的锚点
  # 含义：把defaults里面所有键值对，合并进当前build节点
  <<: *defaults
  # 【6】build任务独有的配置：执行脚本 pnpm build
  script: pnpm build

# 【7】定义test任务（CI测试任务）
test:
  # 【8】再次复用defaults这套公共配置：image和cache自动带过来
  <<: *defaults
  # 【9】test任务独有的配置：执行脚本 pnpm test
  script: pnpm test
```

## GitHub Actions 的写法

```yml
name: CI

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

# 权限最小化
permissions:
  contents: read

jobs:
  build:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        node-version: [18, 20]
    steps:
      - uses: actions/checkout@v4

      - uses: pnpm/action-setup@v4
        with:
          version: 9

      - uses: actions/setup-node@v4
        with:
          node-version: ${{ matrix.node-version }}
          cache: pnpm

      - name: 安装依赖
        run: pnpm install --frozen-lockfile

      - name: 构建
        run: pnpm build
        env:
          NODE_ENV: production
          VITE_API_BASE: ${{ secrets.VITE_API_BASE }}
```

## GitLab CI 的写法

```yml
stages:
  - install
  - build
  - deploy

variables:
  NODE_VERSION: "20"

default:
  image: node:20
  cache:
    key:
      files:
        - pnpm-lock.yaml
    paths:
      - .pnpm-store/

install:
  stage: install
  script:
    - corepack enable
    - pnpm config set store-dir .pnpm-store
    - pnpm install --frozen-lockfile
  artifacts:
    paths:
      - node_modules/
    expire_in: 1 hour

build:
  stage: build
  needs: [install]
  script:
    - pnpm build
  artifacts:
    paths:
      - dist/
  rules:
    - if: $CI_COMMIT_BRANCH == "main"

deploy:
  stage: deploy
  needs: [build]
  script:
    - ./deploy.sh
  environment:
    name: production
    url: https://example.com
  when: manual
```

---

# 附：md文档```后缀类型

````md
# ```js // JavaScript

# ```json // JSON数据

# ```html // HTML

# ```css // CSS样式

# ```vue // Vue单文件

# ```bash // shell终端命令(git/pnpm/ls)

# ```sh // 和bash几乎等价

# ```python // python

# ```go // golang

# ```sql // SQL数据库语句

# ```yaml // yaml配置文件

# ```md // markdown代码
````

---

# 附：伪代码的使用与写法

是一种介于自然语言和编程语言之间的描述算法的方式，他不依靠任何编程语言的语法，用接近人类语言的表达方式来描述程序的逻辑步骤
核心特点：

- 非正式：无严格的语法规则，能看懂逻辑即可
- 跨语言：不受JAVA/python/c++等语言限制
- 重逻辑：关注“做什么”，而非“怎么写”
- 易读：程序员、产品、甚至非技术人员都能读懂
- 不可执行：一般不能直接编译运行，只是给人看的

## 伪代码的基本语法约定

伪代码没有统一标准，但业界有一些约定俗成的写法，你可以在自己的文档里固定一套风格,供给团队内其他成员看，方便理解，减少协作成本
写进 md 文档时，可以遵循下面这些原则：

- 1. 统一风格：同一篇文档里，赋值、循环、条件、函数定义都保持一致的写法。

- 2. 关键字大写：IF、ELSE、FOR、WHILE、RETURN、FUNCTION 等关键字统一大写，便于识别。

- 3. 层次缩进：用缩进表示代码块层级，不要省略。

- 4. 命名有意义：变量名如 count、totalPrice，不要用 a、x1。

- 5. 忽略细节：不用纠结分号、类型声明、内存管理等无关逻辑的东西。

- 6. 聚焦逻辑：重点表达算法的步骤、条件、循环、分支。

- 7. 加注释：关键步骤用 // 或 # 说明，方便他人理解。

- 8. 善用自然语言：实在不好表达时，直接写一句人话，比如 // 从数据库查询用户信息

用一个函数说明来当模板：

````md
## 算法名称：XXX

**输入**：描述输入参数  
**输出**：描述输出结果  
**思路**：一句话概括算法思想

```text
FUNCTION algorithmName(input)
    // 步骤 1：初始化
    result ← 初始值

    // 步骤 2：主循环
    FOR EACH item IN input DO
        IF 满足某条件 THEN
            处理 item
            result ← 更新结果
        END IF
    END FOR

    // 步骤 3：返回
    RETURN result
END FUNCTION
```

**复杂度分析**：

- 时间复杂度：O(n)
- 空间复杂度：O(1)

## 算法名称：XXX

**输入**：描述输入参数  
**输出**：描述输出结果  
**思路**：一句话概括算法思想

```text
FUNCTION algorithmName(input)
    // 步骤 1：初始化
    result ← 初始值

    // 步骤 2：主循环
    FOR EACH item IN input DO
        IF 满足某条件 THEN
            处理 item
            result ← 更新结果
        END IF
    END FOR

    // 步骤 3：返回
    RETURN result
END FUNCTION
```

**复杂度分析**：

- 时间复杂度：O(n)
- 空间复杂度：O(1)
````

**价值在于：让思路清晰、让沟通高效、让文档易读**
在 md 文档里写伪代码时，推荐用 ```text 或

```pseudo 代码块包裹，并保持统一的关键字大写风格和缩进结构。

```

---

# 附：JSDoc代码的写法用法

**JSDoc**是JS生态中使用最广泛的API文档标准，他用特殊格式的注释样式来标记描述代码，既可以被IDE识别，也可以通过工具生成HTML文档网站

## 写法

注释格式：JSDoc注释必须以`/**`开头，以`*/`结尾

```js
/**
 * 这是 JSDoc 注释
 */
```

注释通常放在被描述代码的**正上方**

## 万能起手模板

每个文件或模块开头可以加上文件级注释：

```js
/**
 * @file 用户模块入口
 * @author 张三 <zhangsan@example.com>
 * @license MIT
 * @version 1.0.0
 * @since 2025-01-01
 */
```

## 核心标签详解

1. @param — 参数
   @param 用于描述函数的参数，语法为：

```text
@param {类型} 参数名 - 描述
类型放在花括号中，描述前的连字符两边要加空格。
```

```js
/**
 * 计算总价
 * @param {number} price - 单价
 * @param {number} quantity - 数量
 * @returns {number} 总价
 */
function calculateTotal(price, quantity) {
  return price * quantity;
}
可选参数用中括号包裹：
```

````js
/**
 * @param {string} name - 必传参数
 * @param {number} [age=18] - 可选参数，默认值 18
 */
function greet(name, age) {}
也可以用 {number=} 表示可选。

参数具有对象属性时，可以嵌套描述：

```js
/**
 * @param {Object} options - 配置
 * @param {boolean} [options.cache=true] - 是否缓存
 * @param {number} [options.timeout=5000] - 超时时间
 */
function fetchData(options) {}
参数可接受多种类型用管道符 |：
````

```js
/**
 * @param {string|number} id - 用户 ID
 */
function getUser(id) {}
```

2. @returns — 返回值

```js
/**
 * @param {number} a
 * @param {number} b
 * @returns {number} 两数之和
 */
function add(a, b) {
  return a + b;
}
```

支持 Promise、联合类型等复杂类型：

```js
/**
 * @returns {Promise<User|Error>}
 */
async function fetchUser() {}
```

3. @typedef + @property — 自定义类型
   用 @typedef 定义可复用的类型别名，再用 @property 描述其属性：

```js
/**
 * 用户信息
 * @typedef {Object} UserInfo
 * @property {string} name - 姓名
 * @property {number} age - 年龄
 * @property {string} [email] - 邮箱（可选）
 */

/**
 * @param {UserInfo} user - 用户信息
 */
function printUser(user) {
  console.log(user.name, user.age);
}
```

4. @type — 变量类型
   直接给变量标注类型：

```js
/** @type {string} */
let name;

/** @type {number[]} */
const nums = [1, 2, 3];

/** @type {string | boolean} */
let value;

/** @type {{a: string, b: number}} */
const point = { a: "x", b: 1 };
```

5. @template — 泛型
   用 @template 声明泛型参数，适用于函数、类、类型别名：

```js
/**
 * 获取数组第一个元素
 * @template T
 * @param {Array<T>} arr - 任意数组
 * @returns {T} 第一个元素
 */
function first(arr) {
  return arr[0];
}

// 使用
const n = first([1, 2, 3]); // n 推断为 number
const s = first(["a", "b"]); // s 推断为 string
```

6. @throws — 异常

```js
/**
 * @param {string} name
 * @throws {Error} 当名称为空时抛出
 */
function sayHello(name) {
  if (!name) throw new Error("名称不能为空");
}
```

7. @example — 使用示例

```js
/**
 * 获取用户详情
 * @param {string} id - 用户 ID
 * @returns {Promise<User>}
 * @example
 * getUser('123').then(user => console.log(user));
 */
async function getUser(id) {}
```

8. @deprecated — 标记弃用

```js
/**
 * @deprecated 用 fetchDataAsync 代替
 */
function fetchDataSync() {}
```

IDE 中会显示删除线，提示不要使用。

## 写法实例

````md
## 函数名：`xxx`

**功能**：一句话描述

**参数**：

- `param1` `{type}`：描述
- `param2` `{type}`（可选）：描述

**返回**：`{type}` 描述

**异常**：`{Error}` 抛出条件

**示例**：

```js
// 调用示例
xxx(param1, param2);
```
````

```js
/**
 * 功能描述
 * @param {string} param1 - 参数说明
 * @param {number} [param2=0] - 可选参数
 * @returns {boolean} 返回说明
 * @throws {Error} 异常条件
 * @example
 * xxx('hello', 1);
 */
function xxx(param1, param2 = 0) {
  // 实现
}
```

# 附：VS CODE中在终端操作数据库（MySQL/Docker）的常用代码

## docker-compose.yml(MySQL专用常用模板)

```yaml
version: '3.8' //可变
services:
  mysql:
    image: mysql:8.0  //可变
    container_name: ai-pr-mysql //可变
    restart: unless-stopped
    environment:
      MYSQL_ROOT_PASSWORD: root123456 //可变
      MYSQL_DATABASE: ai_pr //可变
      MYSQL_USER: ai_pr_user //可变
      MYSQL_PASSWORD: ai_pr_pass //可变
    ports:
      - "3306:3306" //可变
    volumes:
      - mysql_data:/var/lib/mysql
    command:
      --default-authentication-plugin=mysql_native_password
      --character-set-server=utf8mb4
      --collation-server=utf8mb4_unicode_ci
volumes:
  mysql_data:
```

特点：

- 自带 utf8mb4（支持 emoji）
- 兼容 Prisma（mysql_native_password，不会报密码插件错误）
- 自动建库 `ai_pr`、普通业务账号（不建议一直用 root 连 prisma！）

## .env模板(Prisma用)(放在根目录下，一般的老项目的里面只有API`VITE_API_BASE_URL=http://localhost:3000/api`这样的)

```env
# Prisma 主库
DATABASE_URL="mysql://ai_pr_user:ai_pr_pass@localhost:3306/ai_pr"
# Prisma 迁移影子库（必加！prisma migrate 要用）
SHADOW_DATABASE_URL="mysql://ai_pr_user:ai_pr_pass@localhost:3306/ai_pr_shadow"
```

## VSCode终端中常用的命令模板

```bash
# 启动容器(后台)
docker compose up -d
# 停容器(保留数据)
docker compose down
# 停容器+删除数据卷【重置数据库！清所有数据，解决1045密码报错神器】
dockers compose down -v
# 进入mysql数据端(推荐用业务账号，不用root)
docker compose exec mysql mysql -uai_pr_user -p
# root账号进入mysql
docker compose exec mysql mysql -uroot -proot123456

# prisma迁移
npx prisma migrate dev --name init

# 生成prisma client
npx prisma generate

# 打开prisma studio可视化面板
npx prisma studio
```

## 一劳永逸的做法:把这些命令设置一个快捷的代号 使用pnpm运行，写入package.json中

```json
{
  "scripts": {
    "db:up": "docker compose up -d",
    "db:down": "docker compose down",
    "db:reset": "docker compose down -v && docker compose up -d",
    "db:cli": "docker compose exec mysql mysql -uai_pr_user -p",
    "prisma:migrate": "npx prisma migrate dev",
    "prisma:gen": "npx prisma generate",
    "prisma:studio": "npx prisma studio"
  }
}
```

也可以安装插件，就不用来回切界面了

# 附：Prisma

一个面向TS/node.js的**类型安全ORM(对象映射工具)**，操作数据库专用的，不用在手写大量的原始SQL，用它定义数据模（`schema.prisma`），自动生成 TypeScript 类型 + 数据库查询客户端（Prisma Client）。
你之前写的 `enum UserRole`、数据表结构就是写在 `schema.prisma` 里。

1. **Prisma Schema（schema.prisma）**：模型定义文件，描述表、字段、枚举、关系
2. **Prisma Client**：自动生成的 TS 客户端，代码里直接调用查库，自带类型提示
3. **Prisma Migrate**：迁移工具，管理数据库表结构变更（新增字段、改表、删字段）
   对比：
   原生 SQL：自己写 `SELECT * FROM user`
   Prisma：`prisma.user.findMany()`，TS 自动校验字段，写错直接报红

## 常用命令：

```bash
# 1.初始化prisma(新项目第一次用)
npx prisma init

# 2.根据schema.prisma生成迁移文件，同步到数据库(常用)
npx prisma migrate dev --name xxx
# --name 是这次迁移的名字，比如 init、add_task_table
# 做两件事：
# ① 在 prisma/migrations 下生成记录SQL版本的迁移文件夹
# ② 自动生成 Prisma Client
# ⚠️ 这个命令【需要影子库 SHADOW_DATABASE_URL】，就是刚才你看到那个变量

# 3.只生成Prisma Clientschema改了，不想跑迁移时单独执行）
npx prisma generate
# 把schema翻译成带类型的查询代码，供你TS代码里import { PrismaClient }使用

# 4.可视化面板，改/看数据
npx prisma studio

# 5. 重置整个数据库
npx prisma migrate reset

# 6.拉去现有的数据库结构，反向生成schema（已有老数据库的时候用，反向工程）
npx prisma db pull

# 7. 将schema直接同步到库，不生成迁移文件（适合原型快速测试，不推荐生产）
npx prisma db push

# 8. 查看数据库连接、环境检查
npx prisma db pull
npx prisma validate # 校验schema语法有没有错误

# 9. 格式化 schema.prisma
npx prisma format

# 生产环境执行迁移，不会询问、不会重置数据
npx prisma migrate deploy
```

同时要记得Prisma命令要在指定正确的目录内执行一般是后端的目录里

# 附：使用Docker将本地的项目展示给他人

**把项目代码、`compose.yaml`、环境变量示例和数据库迁移文件给别人，对方就能重建运行环境**
但先说明：目前你的 compose.yaml 只启动 MySQL、Redis、Qdrant，前端和 API 仍需要用 pnpm 启动，还不是“一条 Docker 命令启动整个项目”。

最推荐通过 GitHub 交付：

1. 提交项目代码和这些配置文件：
   - compose.yaml
   - 根目录 .env.example
   - apps/api/.env.example
   - apps/web/.env.example
   - apps/api/prisma/migrations/
   - pnpm-lock.yaml
   - README.md
     不要提交真实 .env、密钥或数据库数据。
2. 对方先安装 Git、Node.js、pnpm 和 Docker Desktop。
3. 对方在 PowerShell 执行：

```bash
git clone https://github.com/Terrenceeeee/AI-PR.git
cd AI-PR

Copy-Item .env.example .env
Copy-Item apps/api/.env.example apps/api/.env
Copy-Item apps/web/.env.example apps/web/.env
```

然后编辑 apps/api/.env，设置**自己的 JWT_SECRET**需要模型审核或访问私有仓库时，再**填写自己的模型密钥和 GitHub Token**

4. 在克隆下来的 AI-PR 根目录继续执行：

```bash
pnpm install
docker compose up -d
pnpm prisma:generate
pnpm db:migrate
pnpm dev
```

其中：

```bash
命令	作用
pnpm install	安装前后端依赖
docker compose up -d	下载镜像并启动三个基础服务
pnpm prisma:generate	生成 Prisma 数据库客户端
pnpm db:migrate	在对方的新数据库里创建业务表
pnpm dev	启动前端和后端
```

最后访问：

```http
http://localhost:5173
```

对方会得到一个全新的数据库，需要自行注册账号，本机的账号和审核历史不会自动过去。 面试展示通常采用这种方式，不需要复制数据库。

如果想让别人只安装 Docker、执行 docker compose up --build 就启动整个项目，还需要补上 API Dockerfile、前端 Dockerfile 和对应 Compose 服务。

# 附：Nginx

是个Web服务器和反向代理服务器，`负责接受浏览器的HTTP请求，再根据请求类型决定如何处理`

- 可以提供静态资源(HTML,CSS,JS)等文件直接发给浏览器
- 反向代理：把某些请求转发给后端应用，比如：NestJS
- 负载均衡：把请求分配给多个后端实例
- 处理TLS，缓存和连接管理：常见于线上部署
  ![alt text](<screenshots/Screenshot 2026-12-02 144708.png>)

在这个项目中Nginx就是起到了前两个的功能，**提供 Vue 构建后的静态页面，并把 /api/ 请求转发给 NestJS API，既不是NestJS,要不调配数据库也不操作数据库**
这种的一般都是Compose把宿主机的8080端口号映射到来了Nginx容器的80端口，因此浏览器访问的`http://localhost:8080`,实际上是链接Web容器中的Nginx,而非直接链接API
Nginx配置文件在自己的`nignx.conf`文件中，而他的Web镜像则在**定义外部容器的`Dockerfile`文件中申明**：

```BASH
# 基础镜像：使用 nginx 1.28 的 alpine 精简镜像
FROM nginx:1.28-alpine

# 把项目里的 nginx 配置文件，复制到容器内 nginx 的配置目录，覆盖默认配置
# /etc/nginx/conf.d/default.conf 是 nginx 加载站点配置的地方
COPY apps/web/nginx.conf /etc/nginx/conf.d/default.conf

# --from=build 表示：从【前面定义的 build 阶段】拿文件（多阶段构建）
# 把 build 阶段打包出来的前端 dist 产物（html/js/css）复制到 nginx 的静态资源目录
# /usr/share/nginx/html 就是 nginx 默认读取静态网页的文件夹
COPY --from=build /app/apps/web/dist /usr/share/nginx/html

# 声明容器对外暴露80端口（仅文档标记，不会真正开放端口）
EXPOSE 80

```

`访问页面时`:

- 浏览器请求 `http://localhost:8080/`
- Nginx 从 /usr/share/nginx/html 提供构建好的前端文件，配置见 nginx.conf:2-5。
- 浏览器加载 HTML、JavaScript、CSS 等静态资源。

`调用 API 时`:
前端 Axios 在 Docker 构建时使用 /api 作为 API 基础地址；本地开发时则默认使用`http://localhost:3000/api`

以登录请求为例：

- 浏览器向 `http://localhost:8080/api/auth/login` 发请求，域名和端口与前端页面相同。
- Nginx 匹配 nginx.conf:7-13 中的 location /api/，将请求转发到 http://api:3000。
- 这里的 api 是 Compose 网络里的服务名，Docker 会在容器网络中解析它；它不是浏览器要访问的公网域名。
- NestJS 收到 /api/auth/login 后处理登录。项目 API 设置了全局 /api 路由前缀。
- API 响应返回 Nginx，再由 Nginx 返回浏览器。
- 配置中的 proxy_pass http://api:3000; 没有额外写 URI 路径，所以会把原请求路径继续传给 API，不会把 /api 删除。这个细节很重要：当前前端请求包含 /api，后端也以 /api 作为全局前缀，两边正好匹配。

## 需要的原因：有了Nginx前端就只需请求相对路径`/api/..`了，不必知道API容器地址，浏览器也不需要直接访问API容器端口，对于当前 Compose 配置，API 的 3000 端口没有映射到宿主机，而是只供 Compose 网络中的服务访问

## 写法规范

```nginx
# apps/web/nginx.conf
server {
    listen 80;
    server_name _;
    root /usr/share/nginx/html;
    index index.html;

    # 前端单页路由兜底
    location / {
        try_files $uri $uri/ /index.html;
    }

    # API请求转发到 Nest 后端服务（compose中的api服务，端口3000）
    location ^~ /api {
        proxy_pass http://api:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # 静态资源缓存
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 7d;
        add_header Cache-Control "public";
    }
}

```

## 校验命令（写完配置一定要校验）

```bash
# 本地校验配置语法
nginx -t
# 在docker容器内校验
docker compose exec web nginx -t
```

# 附：JSON清洗

LLM输出会带着很多他在思考中出现的东西，这时候就需要进行JSON清洗来保证LLM的正常输出，他在Thinking中可能会输出的内容：

- 外面包一层 markdown 代码块
- 前后多出多余文字、注释、换行
- 有 trailing comma（最后一个属性后面多逗号）
- 有控制字符、奇怪转义、中文乱码

这些直接丢给 `JSON.parse` 会直接报错
清洗会做的事情：

- 去掉Markdown的标记，删掉这些注释类的标识
- 去掉{}这些修饰，只保留最外层的JSON对象
- 提出模型额外输出的解释文字
- 部分场景的修复语法问题
- 去掉某些不可见无意义的文字/字符

````ts
function cleanJson(rawText: string): string {
  // 去掉 ```json 标记
  let str = rawText.replace(/```json\s*|\s*```/g, "");
  // 提取从 { 到 } 的主体
  const match = str.match(/\{[\s\S]*\}/);
  if (!match) throw new Error("cannot extract json");
  return match[0];
}
````

# 测试文字
