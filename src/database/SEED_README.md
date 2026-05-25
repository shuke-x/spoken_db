# 数据库种子数据 (Seed)

本目录的 seed 数据**全部为原创**,按市面常见雅思考试结构 / 新概念风格自创,不包含任何第三方版权材料。仅供开发测试和学习使用。

## 内容概览

| Seed 文件 | 数量 | 说明 |
|---|---|---|
| `seeds/speaking-topics.seed.ts` | ~80 | 雅思 Part 1/2/3 + 出国场景题 + 自由对话 |
| `seeds/lessons.seed.ts` | 12 课 + 8 课程 | A1-B2 梯度,新概念风格短文,带翻译/生词/语法点 |
| `seeds/listening.seed.ts` | 8 | A2-B2,对话+独白+讨论+讲座,含题目答案 |
| `seeds/reading.seed.ts` | 6 | A2-C1,雅思阅读风格,含多种题型 |
| `seeds/words.seed.ts` | ~60 | 雅思高频词汇,按话题分类,带音标和例句 |

## 内容分布

### 口语题库
- **Part 1** 日常问答 — hometown / work / hobbies / food / travel / technology / weather / music / reading / shopping(每个话题 2-3 题)
- **Part 2** 话题卡 15 题 — 地点/人物/技能/经历/物品等
- **Part 3** 深度讨论 15 题 — 科技/旅游/教育/工作/环境/文化
- **场景对话** 15 题 — 机场/酒店/餐厅/问路/银行/药店/医院/邮局/校园
- **自由对话** 4 题

### 课程结构
```
新概念进阶 · Stage 1 (A1)     → 2 课
新概念进阶 · Stage 2 (A2)     → 2 课
新概念进阶 · Stage 3 (B1)     → 3 课
新概念进阶 · Stage 4 (B2)     → 5 课
出国场景速成 · 14 天          → (用 speaking topics 关联)
雅思口语 Part 2 话题卡 30 篇  → (用 speaking topics 关联)
雅思听力题型专项              → (用 listening 关联)
职场英语沟通                  → 待补
```

## 如何运行

### Docker 环境

```bash
# 先确保 API 已启动
docker compose up -d

# 执行 seed
docker compose exec api npm run seed
```

### 本地环境

```bash
npm run seed
```

### 只导入某一类

```bash
npm run seed:speaking    # 只导入口语题
npm run seed:courses     # 只导入课程和课时
npm run seed:listening   # 只导入听力
npm run seed:reading     # 只导入阅读
npm run seed:words       # 只导入词汇
```

## 特性

- **幂等性**:重复运行不会插入重复数据,已存在的会跳过(基于唯一字段如 `title` / `question` / `word` 判重)
- **可单独导入**:用 `--only=xxx` 参数控制
- **日志清晰**:每类资源会输出"插入了几条 / 跳过了几条"

## 如何扩充内容

直接编辑对应 `seeds/*.seed.ts` 文件,加新条目,然后重跑 `npm run seed`。

由于幂等机制,旧数据不会被影响,只会插入新的。

如果想**重置**某一类数据,先在数据库里 `TRUNCATE` 对应表(用 Adminer 或 psql),再跑 seed。

## 后续可扩展方向

- 接入 LLM 批量自造更多题目(写 prompt + 调 API)
- 接入 Free Dictionary API 补充音标和发音音频
- 接入 TTS 服务为所有课文/对话生成跟读音频
- 让管理员通过后台直接录入新题
