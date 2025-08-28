// User服务专用API客户端
// 演示身份认证、用户管理和社交功能的API调用

// @ts-ignore - Module Federation运行时类型
import { createApiClient } from 'sharedLib/apiClient'
// @ts-ignore - Module Federation运行时类型
import type { 
  User, 
  UserPreferences, 
  Friend, 
  Achievement, 
  Notification,
  UserGameProgress 
} from 'sharedLib/types'

// 用户认证状态
interface AuthState {
  isAuthenticated: boolean
  user: User | null
  token: string | null
}

// User服务API类
class UserApiService {
  private apiClient = createApiClient('user')
  private authState: AuthState = {
    isAuthenticated: false,
    user: null,
    token: null
  }

  // 初始化 - 从本地存储恢复认证状态
  constructor() {
    this.restoreAuthState()
  }

  // 恢复认证状态
  private restoreAuthState() {
    try {
      const token = localStorage.getItem('auth_token')
      const userStr = localStorage.getItem('auth_user')
      
      if (token && userStr) {
        const user = JSON.parse(userStr)
        this.authState = {
          isAuthenticated: true,
          user,
          token
        }
        this.apiClient.setAuthToken(token)
      }
    } catch (error) {
      console.error('❌ Failed to restore auth state:', error)
      this.clearAuthState()
    }
  }

  // 清除认证状态
  private clearAuthState() {
    this.authState = {
      isAuthenticated: false,
      user: null,
      token: null
    }
    localStorage.removeItem('auth_token')
    localStorage.removeItem('auth_user')
    this.apiClient.clearAuthToken()
  }

  // 用户登录
  async login(email: string, password: string): Promise<User> {
    try {
      console.log(`👤 Logging in user: ${email}`)
      
      // 实际API调用
      // const response = await this.apiClient.post<{ user: User; token: string }>('/auth/login', {
      //   email,
      //   password
      // })
      
      // 模拟登录延迟
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // 模拟登录成功
      const mockUser: User = {
        id: 'user-001',
        username: 'GamerPro2024',
        email,
        avatar: '/avatars/user-001.png',
        level: 25,
        xp: 12450,
        createdAt: '2024-01-15T10:30:00Z',
        lastLoginAt: new Date().toISOString()
      }
      
      const mockToken = `jwt.token.${Date.now()}.${Math.random().toString(36).substr(2, 9)}`
      
      // 保存认证状态
      this.authState = {
        isAuthenticated: true,
        user: mockUser,
        token: mockToken
      }
      
      localStorage.setItem('auth_token', mockToken)
      localStorage.setItem('auth_user', JSON.stringify(mockUser))
      this.apiClient.setAuthToken(mockToken)
      
      console.log('✅ Login successful')
      return mockUser
    } catch (error) {
      console.error('❌ Login failed:', error)
      throw error
    }
  }

  // 用户注册
  async register(userData: {
    username: string
    email: string
    password: string
  }): Promise<User> {
    try {
      console.log(`📝 Registering user: ${userData.email}`)
      
      // 模拟注册延迟
      await new Promise(resolve => setTimeout(resolve, 1200))
      
      const newUser: User = {
        id: `user-${Date.now()}`,
        username: userData.username,
        email: userData.email,
        level: 1,
        xp: 0,
        createdAt: new Date().toISOString(),
        lastLoginAt: new Date().toISOString()
      }
      
      console.log('✅ Registration successful')
      return newUser
    } catch (error) {
      console.error('❌ Registration failed:', error)
      throw error
    }
  }

  // 用户登出
  async logout(): Promise<void> {
    try {
      console.log('👋 Logging out user')
      
      // 实际项目中可能需要调用服务器端登出API
      // await this.apiClient.post('/auth/logout')
      
      this.clearAuthState()
      console.log('✅ Logout successful')
    } catch (error) {
      console.error('❌ Logout failed:', error)
      // 即使API调用失败，也要清除本地状态
      this.clearAuthState()
    }
  }

  // 获取当前用户信息
  getCurrentUser(): User | null {
    return this.authState.user
  }

  // 检查是否已认证
  isAuthenticated(): boolean {
    return this.authState.isAuthenticated
  }

  // 获取用户详细信息
  async getUserProfile(userId?: string): Promise<User> {
    try {
      const targetUserId = userId || this.authState.user?.id
      if (!targetUserId) {
        throw new Error('User ID is required')
      }
      
      console.log(`👤 Fetching profile for user: ${targetUserId}`)
      
      // 如果获取当前用户信息，直接返回缓存
      if (targetUserId === this.authState.user?.id && this.authState.user) {
        return this.authState.user
      }
      
      // 模拟API调用
      await new Promise(resolve => setTimeout(resolve, 300))
      
      return {
        id: targetUserId,
        username: `User${targetUserId.slice(-3)}`,
        email: `user${targetUserId.slice(-3)}@gaming-platform.com`,
        level: Math.floor(Math.random() * 50) + 1,
        xp: Math.floor(Math.random() * 10000),
        createdAt: '2024-01-01T00:00:00Z',
        lastLoginAt: new Date().toISOString()
      }
    } catch (error) {
      console.error('❌ Failed to fetch user profile:', error)
      throw error
    }
  }

  // 更新用户资料
  async updateProfile(updates: Partial<User>): Promise<User> {
    try {
      if (!this.authState.user) {
        throw new Error('User not authenticated')
      }
      
      console.log('📝 Updating user profile:', updates)
      
      // 实际API调用
      // const updatedUser = await this.apiClient.put<User>('/user/profile', updates)
      
      await new Promise(resolve => setTimeout(resolve, 400))
      
      const updatedUser = { ...this.authState.user, ...updates }
      
      // 更新本地状态
      this.authState.user = updatedUser
      localStorage.setItem('auth_user', JSON.stringify(updatedUser))
      
      console.log('✅ Profile updated successfully')
      return updatedUser
    } catch (error) {
      console.error('❌ Failed to update profile:', error)
      throw error
    }
  }

  // 获取用户偏好设置
  async getUserPreferences(): Promise<UserPreferences> {
    try {
      if (!this.authState.isAuthenticated) {
        throw new Error('User not authenticated')
      }
      
      console.log('⚙️ Fetching user preferences')
      
      await new Promise(resolve => setTimeout(resolve, 200))
      
      return {
        theme: 'dark',
        language: 'zh-CN',
        notifications: {
          game: true,
          achievement: true,
          social: false
        },
        privacy: {
          showProfile: true,
          showStats: true,
          allowFriendRequests: true
        }
      }
    } catch (error) {
      console.error('❌ Failed to fetch preferences:', error)
      throw error
    }
  }

  // 更新用户偏好设置
  async updatePreferences(preferences: UserPreferences): Promise<UserPreferences> {
    try {
      if (!this.authState.isAuthenticated) {
        throw new Error('User not authenticated')
      }
      
      console.log('💾 Updating user preferences:', preferences)
      
      await new Promise(resolve => setTimeout(resolve, 300))
      
      return preferences
    } catch (error) {
      console.error('❌ Failed to update preferences:', error)
      throw error
    }
  }

  // 获取好友列表
  async getFriends(): Promise<Friend[]> {
    try {
      if (!this.authState.isAuthenticated) {
        throw new Error('User not authenticated')
      }
      
      console.log('👥 Fetching friends list')
      
      await new Promise(resolve => setTimeout(resolve, 250))
      
      return [
        {
          id: 'friend-001',
          username: 'GameMaster',
          avatar: '/avatars/friend-001.png',
          status: 'online',
          currentGame: '超级英雄大战',
          level: 32
        },
        {
          id: 'friend-002',
          username: 'SpeedRacer',
          avatar: '/avatars/friend-002.png',
          status: 'offline',
          level: 28
        },
        {
          id: 'friend-003',
          username: 'StrategyKing',
          avatar: '/avatars/friend-003.png',
          status: 'away',
          currentGame: '星际战争',
          level: 45
        }
      ]
    } catch (error) {
      console.error('❌ Failed to fetch friends:', error)
      return []
    }
  }

  // 添加好友
  async addFriend(userId: string): Promise<boolean> {
    try {
      if (!this.authState.isAuthenticated) {
        throw new Error('User not authenticated')
      }
      
      console.log(`👥 Adding friend: ${userId}`)
      
      await new Promise(resolve => setTimeout(resolve, 400))
      
      console.log('✅ Friend request sent')
      return true
    } catch (error) {
      console.error('❌ Failed to add friend:', error)
      return false
    }
  }

  // 获取用户成就
  async getUserAchievements(): Promise<Achievement[]> {
    try {
      if (!this.authState.isAuthenticated) {
        throw new Error('User not authenticated')
      }
      
      console.log('🏅 Fetching user achievements')
      
      await new Promise(resolve => setTimeout(resolve, 350))
      
      return [
        {
          id: 'welcome',
          title: '欢迎新手',
          description: '完成新手教程',
          icon: '/icons/welcome.png',
          rarity: 'common',
          points: 10,
          unlockedAt: '2024-08-01T10:00:00Z'
        },
        {
          id: 'first_win',
          title: '首次胜利',
          description: '赢得第一场比赛',
          icon: '/icons/first-win.png',
          rarity: 'common',
          points: 20,
          unlockedAt: '2024-08-02T15:30:00Z'
        },
        {
          id: 'level_10',
          title: '经验丰富',
          description: '达到10级',
          icon: '/icons/level-10.png',
          rarity: 'rare',
          points: 50,
          unlockedAt: '2024-08-10T09:15:00Z'
        }
      ]
    } catch (error) {
      console.error('❌ Failed to fetch achievements:', error)
      return []
    }
  }

  // 获取用户通知
  async getNotifications(): Promise<Notification[]> {
    try {
      if (!this.authState.isAuthenticated) {
        throw new Error('User not authenticated')
      }
      
      console.log('🔔 Fetching notifications')
      
      await new Promise(resolve => setTimeout(resolve, 200))
      
      return [
        {
          id: 'notif-001',
          type: 'achievement',
          title: '新成就解锁！',
          message: '恭喜你获得"连击大师"成就',
          isRead: false,
          createdAt: new Date(Date.now() - 30 * 60 * 1000).toISOString()
        },
        {
          id: 'notif-002',
          type: 'friend_request',
          title: '好友请求',
          message: 'ProGamer想要添加你为好友',
          isRead: false,
          createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
        },
        {
          id: 'notif-003',
          type: 'system',
          title: '系统维护通知',
          message: '服务器将于今晚2-4点进行维护',
          isRead: true,
          createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()
        }
      ]
    } catch (error) {
      console.error('❌ Failed to fetch notifications:', error)
      return []
    }
  }

  // 标记通知为已读
  async markNotificationRead(notificationId: string): Promise<boolean> {
    try {
      console.log(`📖 Marking notification as read: ${notificationId}`)
      
      await new Promise(resolve => setTimeout(resolve, 100))
      return true
    } catch (error) {
      console.error('❌ Failed to mark notification as read:', error)
      return false
    }
  }

  // 服务健康检查
  async checkHealth(): Promise<boolean> {
    try {
      return await this.apiClient.healthCheck()
    } catch (error) {
      console.error('❌ User service health check failed:', error)
      return false
    }
  }

  // 获取服务信息
  getServiceInfo() {
    return {
      serviceName: 'User Service',
      version: '1.0.0',
      currentUser: this.authState.user?.username || 'Anonymous',
      isAuthenticated: this.authState.isAuthenticated,
      features: [
        'User Authentication',
        'Profile Management',
        'User Preferences',
        'Social Features (Friends)',
        'Achievement System',
        'Notification System',
        'Health Monitoring'
      ]
    }
  }
}

// 创建并导出服务实例
export const userApi = new UserApiService()

// React Hook封装
export const useUserApi = () => {
  return {
    login: (email: string, password: string) => userApi.login(email, password),
    register: (userData: { username: string; email: string; password: string }) => userApi.register(userData),
    logout: () => userApi.logout(),
    getCurrentUser: () => userApi.getCurrentUser(),
    isAuthenticated: () => userApi.isAuthenticated(),
    getProfile: (userId?: string) => userApi.getUserProfile(userId),
    updateProfile: (updates: Partial<User>) => userApi.updateProfile(updates),
    getPreferences: () => userApi.getUserPreferences(),
    updatePreferences: (preferences: UserPreferences) => userApi.updatePreferences(preferences),
    getFriends: () => userApi.getFriends(),
    addFriend: (userId: string) => userApi.addFriend(userId),
    getAchievements: () => userApi.getUserAchievements(),
    getNotifications: () => userApi.getNotifications(),
    markNotificationRead: (notificationId: string) => userApi.markNotificationRead(notificationId),
    serviceInfo: userApi.getServiceInfo()
  }
}