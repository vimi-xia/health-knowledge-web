# 健康知识科普平台

一个基于 React + Express 的全栈 Web 应用，帮助用户了解日常常见小疾病的完整病程知识，支持症状反向查询。

## 功能

- **疾病知识库** — 收录 15 种常见小疾病，支撑按分类浏览和关键词搜索
- **病程阶段展示** — 每种疾病按时间线展示从潜伏期到恢复期的完整过程
- **症状自查** — 选择当前症状，系统反向匹配可能的疾病并显示匹配度
- **治疗方案** — 一般处理 + 常用药物 + 家庭疗法
- **饮食建议** — 推荐/禁忌食物，科学饮食指导
- **就医指引** — 需要及时就医的危险信号

## 技术栈

| 前端 | 后端 |
|------|------|
| React 19 | Express 5 |
| React Router 7 | CORS |
| Vite 6 | dotenv |
| Axios | |

## 项目结构

```
├── client/                  # React 前端
│   ├── src/
│   │   ├── components/      # 通用组件（DiseaseCard、StageTimeline、SymptomSelector）
│   │   ├── pages/           # 页面（Home、DiseaseList、DiseaseDetail、SymptomSearch）
│   │   └── services/        # API 封装
│   └── vite.config.js
├── server/                  # Express 后端
│   └── src/
│       ├── data/            # 15种疾病完整数据集
│       ├── routes/          # API 路由
│       └── controllers/     # 控制器（列表、详情、症状匹配、分类）
└── .gitignore
```

## 快速开始

```bash
# 1. 安装依赖
cd client && npm install
cd ../server && npm install

# 2. 启动后端（端口 5000）
cd server && npm run dev

# 3. 启动前端（端口 3000）
cd client && npm run dev
```

浏览器打开 `http://localhost:3000` 即可使用。

## API 端点

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/api/diseases` | 疾病列表（支持 `?query=` `?category=` `?symptom=`） |
| GET | `/api/diseases/categories` | 分类及下属疾病 |
| GET | `/api/diseases/symptoms` | 全部症状标签 |
| GET | `/api/diseases/search/symptoms?symptoms=头痛,乏力` | 症状反向匹配 |
| GET | `/api/diseases/:id` | 疾病详情 |
| GET | `/api/health` | 健康检查 |

## 收录疾病

| 分类 | 疾病 |
|------|------|
| 呼吸系统 | 普通感冒、流行性感冒 |
| 五官科 | 过敏性鼻炎、急性咽炎、急性结膜炎 |
| 消化系统 | 急性胃肠炎、功能性便秘 |
| 皮肤科 | 湿疹、荨麻疹、寻常痤疮 |
| 神经系统 | 偏头痛、失眠 |
| 运动系统 | 踝关节扭伤 |
| 口腔科 | 口腔溃疡 |
| 内分泌/代谢 | 低血糖反应 |

## 免责声明

本站内容仅供参考和学习，不构成医疗建议。如有身体不适，请及时就医。
