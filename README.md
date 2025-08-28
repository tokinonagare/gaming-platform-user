# 👤 Gaming Platform User App

Gaming Platform的用户微应用，提供用户认证、个人中心和用户管理功能。

## 🎯 功能特性

### 🔐 用户认证
- **登录/注册**: 邮箱和用户名登录支持
- **JWT认证**: 安全的token管理
- **密码找回**: 邮箱验证码重置密码
- **第三方登录**: 支持社交账号登录 (可扩展)

### 👤 个人中心
- **个人资料**: 头像、昵称、个人信息管理
- **账户设置**: 密码修改、隐私设置
- **游戏记录**: 游戏历史和成就展示
- **好友系统**: 好友列表和社交功能

### 🔔 通知系统
- **消息中心**: 系统通知和用户消息
- **实时通知**: WebSocket实时消息推送
- **通知设置**: 个性化通知偏好
- **消息历史**: 消息记录和管理

## 🏗️ Module Federation 配置

### Remote应用设置
```typescript
name: 'userApp',
filename: 'remoteEntry.js',
exposes: {
  './App': './src/App.tsx'
},
shared: {
  'react': { singleton: true },
  'react-dom': { singleton: true }
}
```

### 认证状态管理
- **全局状态**: 跨微应用的用户状态同步
- **Token管理**: 自动刷新和过期处理
- **权限控制**: 基于角色的访问控制

## 📦 项目结构

```
src/
├── services/            # 业务逻辑层
│   └── userApi.ts          # 用户API服务 + 认证
├── App.tsx              # 应用主组件
├── index.html           # HTML模板
└── main.tsx             # 应用入口
```

## 🔌 核心服务

### UserAPI服务
```typescript
class UserApiService {
  private api = createApiClient('user')
  
  // 用户认证
  async login(email: string, password: string): Promise<User>
  async register(userData: RegisterData): Promise<User>
  async logout(): Promise<void>
  
  // 用户信息
  async getUserProfile(): Promise<User>
  async updateProfile(userData: Partial<User>): Promise<User>
  
  // 社交功能
  async getFriends(): Promise<Friend[]>
  async addFriend(userId: string): Promise<void>
  
  // 通知系统
  async getNotifications(): Promise<Notification[]>
  async markAsRead(notificationId: string): Promise<void>
}
```

## 🔐 安全特性

### 认证安全
- **JWT Token**: 安全的无状态认证
- **刷新Token**: 自动令牌更新机制
- **XSS防护**: 输入验证和输出编码
- **CSRF防护**: 跨站请求伪造防护

### 数据保护
- **敏感信息加密**: 密码哈希和敏感数据加密
- **权限验证**: 接口级权限校验
- **审计日志**: 用户操作记录
- **隐私保护**: GDPR合规的隐私设置

## 🚀 开发

### 本地开发
```bash
# 安装依赖
npm install

# 开发模式
npm run dev
# 访问: http://localhost:3003

# Module Federation模式
npm run build && npm run preview
```

---

**👤 用户微应用 - 安全可靠的用户体验！**
