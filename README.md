# SpeakUp Backend

英语学习平台后端 - NestJS + TypeORM + PostgreSQL + Redis + Docker

## 技术栈

- **框架**: NestJS 10 + TypeScript
- **数据库**: PostgreSQL 16
- **缓存**: Redis 7
- **ORM**: TypeORM
- **认证**: JWT + Passport
- **文档**: Swagger (OpenAPI)
- **容器化**: Docker + docker-compose

## 快速启动 (Docker)

```bash
# 1. 复制环境变量
cp .env.example .env

# 2. 启动全套服务 (API + PostgreSQL + Redis + Adminer)
docker compose up -d --build

# 3. 查看日志
docker compose logs -f api
```

服务地址:
- **API**: http://localhost:3000/api/v1
- **Swagger 文档**: http://localhost:3000/api/v1/docs
- **Adminer (数据库管理)**: http://localhost:8080
- **PostgreSQL**: localhost:5432
- **Redis**: localhost:6379

## 本地开发

```bash
npm install
npm run start:dev
```

## 目录结构

```
src/
├── main.ts                    # 应用入口
├── app.module.ts              # 根模块
├── config/                    # 配置(app, database)
├── common/                    # 通用层
│   ├── decorators/            # @Public, @CurrentUser
│   ├── filters/               # HttpExceptionFilter
│   ├── guards/                # JwtAuthGuard
│   ├── interceptors/          # TransformInterceptor
│   └── dto/                   # PaginationDto
└── modules/
    ├── auth/                  # 注册/登录/JWT
    ├── users/                 # 用户信息、英语等级、学习目标
    ├── assessment/            # 英语水平测评
    ├── courses/               # 课程 + 课时
    ├── speaking/              # 口语题库 + 录音 + AI 评分(核心)
    ├── listening/             # 听力材料 + 答题
    ├── reading/               # 阅读文章 + 答题
    ├── vocabulary/            # 单词本 + 艾宾浩斯间隔记忆
    ├── ai-coach/              # AI 口语陪练会话
    └── reports/               # 学习报告聚合
```

## 核心 API 模块

| 模块 | 路径 | 说明 |
|------|------|------|
| Auth | `/api/v1/auth/*` | register, login, refresh |
| Users | `/api/v1/users/*` | me, 设置学习目标 |
| Assessment | `/api/v1/assessment/*` | 提交测评, 获取最近测评 |
| Courses | `/api/v1/courses/*` | 课程列表/详情, 课时详情 |
| Speaking | `/api/v1/speaking/*` | 题库, 录音上传, 提交记录 |
| Listening | `/api/v1/listening/*` | 听力材料, 提交答题 |
| Reading | `/api/v1/reading/*` | 阅读文章, 提交答题 |
| Vocabulary | `/api/v1/vocabulary/*` | 单词列表, 单词本, 复习 |
| AI Coach | `/api/v1/ai-coach/*` | 会话创建, 发消息, 综合反馈 |
| Reports | `/api/v1/reports/*` | 今日数据, 周报告 |

## 统一响应格式

成功:
```json
{
  "code": 200,
  "success": true,
  "message": "OK",
  "data": { ... },
  "timestamp": "2026-05-24T..."
}
```

失败:
```json
{
  "code": 401,
  "success": false,
  "message": "Unauthorized",
  "timestamp": "...",
  "path": "/api/v1/users/me"
}
```

## 认证

除了 `@Public()` 装饰的路由(注册/登录/刷新),所有接口都需要在 Header 携带:

```
Authorization: Bearer <accessToken>
```

## 注册邮箱验证码

注册验证码使用 Resend 发送。后端接口为:

- `POST /api/v1/auth/register-code` 发送 6 位验证码
- `POST /api/v1/auth/register` 注册时提交 `code`

环境变量:

```env
AUTH_EMAIL_DEV_MODE=true
RESEND_API_KEY=你的_resend_api_key
AUTH_EMAIL_FROM=SpeakUp <verify@your-domain.com>
```

本地开发时设置 `AUTH_EMAIL_DEV_MODE=true`,可以先不配置 `RESEND_API_KEY`;后端会把验证码打印到日志并返回给前端,方便联调。生产环境必须关闭开发模式、配置 Resend API Key,并在 Resend 后台验证发信域名后再使用 `AUTH_EMAIL_FROM`。

## 待对接的外部服务

业务模块已留出接入点,生产环境需要补充:

1. **ASR(语音转文字)** — `speaking` 模块,补充音频转写
2. **AI 评分** — `speaking` 模块的雅思 4 项评分(可调用 LLM)
3. **LLM 对话** — `ai-coach` 模块的 mock 替换为 OpenAI/Anthropic
4. **TTS** — 单词/句子标准发音
5. **文件存储** — `speaking.controller.ts:uploadAudio` 替换为 S3/OSS

## 数据库初始化

开发环境 `DB_SYNCHRONIZE=true` 会自动建表;生产环境请改为 `false` 并使用迁移:

```bash
npm run migration:generate -- src/database/migrations/Init
npm run migration:run
```

## 下一步

- [ ] 完善 ai-coach 接入真实 LLM
- [ ] speaking 录音上传接入 OSS / S3
- [ ] 写作模块(`writing`)
- [ ] 管理后台模块(`admin`)
- [ ] 会员订阅模块(`subscription`)
