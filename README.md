# TestMine — 心理测评平台

> 一个基于 Vue 3 + Vite 构建的「极夜风格」心理测评 Web 应用，内置 11 套专业级测评模块，支持一键生成结果分享海报。

---

## 🚀 快速开始

### 本地开发

```bash
# 安装依赖
pnpm install

# 启动开发服务器
pnpm run dev
```

访问 `http://localhost:5173`

### 打包构建 & 部署

```bash
# 一键打包（推荐）
bash deploy.sh
```

构建产物输出至 `./dist` 目录，即可上传服务器部署。

> **Nginx 配置要点**：由于使用 Vue Router history 模式，需配置 `try_files $uri $uri/ /index.html;` 来支持刷新页面不 404。

---

## 📋 测评模块列表

| # | 测评名称 | 路径 | 维度 |
|---|---------|------|------|
| 1 | 🔮 荣格八维性格深度映射 (MBTI Ultimate) | `/test/mbti-ultimate` | 外倾/内倾、直觉/感知、思维/情感、判断/知觉 |
| 2 | 🦑 深渊物种心理侧写 | `/test/deep-sea-ultimate` | 社交驱动力、危机响应、能量内核 |
| 3 | 🏚️ 原生家庭羁绊图谱 | `/test/family-tie-ultimate` | 依恋创伤、代际传递、边界意识 |
| 4 | 🏢 生死局职场生态位探测 | `/test/office-animal-ultimate` | 向上管理、背锅护甲、变现执行力 |
| 5 | 🔮 九型人格深层潜意识解码 | `/test/enneagram-ultimate` | 核心恐惧、防御机制、成长方向 |
| 6 | 🗡️ 暗黑三角人格极夜测写 | `/test/dark-triad-ultimate` | 马基雅维利主义、自恋、精神病态 |
| 7 | 🪫 深度职业倦怠濒死度透析 | `/test/burnout-ultimate` | 情绪耗竭、去人格化、成就感缺失 |
| 8 | 💕 五大爱语硬核解析 | `/test/love-languages-ultimate` | 肯定言语、精心时刻、礼物接收、服务行为、肢体接触 |
| 9 | 🎭 极致冒充者穿透 | `/test/imposter-syndrome-ultimate` | 能力否定、欺诈恐慌、过劳防卫 |
| 10 | 🌊 高敏感人群终极测写 | `/test/high-sensitivity-ultimate` | 感官超载、深度共情、过度加工内耗 |
| 11 | 🧠 心理年龄测试 | `/test/mental-age` | 探索好奇心、抗压韧性、世界观成熟度 |

---

## 🏗️ 项目结构

```
TestMine/
├── src/
│   ├── router/           # 全局路由配置
│   ├── views/
│   │   └── Home.vue      # 首页测评列表
│   ├── assets/
│   │   └── styles/       # 全局样式 & CSS 变量
│   └── tests/            # 各测评模块（独立目录）
│       ├── mbti-ultimate/
│       ├── dark-triad-ultimate/
│       ├── mental-age/
│       │   ├── data.js       # 题库 & 计分逻辑
│       │   ├── index.js      # 路由注册
│       │   └── views/
│       │       ├── Intro.vue
│       │       ├── Question.vue
│       │       └── Result.vue
│       └── ...（其余模块同结构）
├── docs/
│   ├── module_spec_template.md   # 测评规范模板
│   └── tests/                    # 各模块设计文档
├── deploy.sh             # 一键打包部署脚本
├── index.html
├── vite.config.js
└── package.json
```

---

## 🛠️ 技术栈

| 技术 | 版本 | 用途 |
|------|------|------|
| Vue 3 | ^3.5 | 前端框架（Composition API） |
| Vite | ^7.3 | 构建工具 & 开发服务器 |
| Vue Router | ^5.0 | SPA 路由（history 模式） |
| html2canvas | ^1.4 | 结果海报截图生成 |
| Vanilla CSS | — | 全局样式，无 UI 框架依赖 |

---

## 📝 添加新测评模块

1. 在 `src/tests/` 下新建目录，例如 `my-test/`
2. 创建 `data.js`（遵循 `docs/module_spec_template.md` 格式）
3. 创建 `index.js` 注册路由
4. 创建 `views/Intro.vue`、`Question.vue`、`Result.vue`
5. 在 `src/router/index.js` 中引入并注册路由
6. 在 `src/views/Home.vue` 的 `tests` 数组中添加入口卡片

---

## 📄 License

MIT
