import React from 'react'

const App: React.FC = () => (
  <div style={{padding: '20px', color: 'white', textAlign: 'center'}}>
    <h1>👤 用户服务</h1>
    <div style={{background: 'rgba(255,255,255,0.1)', borderRadius: '16px', padding: '30px', margin: '20px auto', maxWidth: '400px'}}>
      <div style={{fontSize: '3rem', marginBottom: '20px'}}>🎮</div>
      <h2>游戏玩家档案</h2>
      <div style={{display: 'grid', gap: '10px', marginTop: '20px'}}>
        <div>🏆 等级: 25</div>
        <div>⭐ 积分: 18,450</div>
        <div>🎯 成就: 47/100</div>
        <div>🕹️ 游戏时间: 127小时</div>
      </div>
      <button style={{marginTop: '20px', padding: '10px 20px', background: '#4CAF50', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer'}}>
        编辑资料
      </button>
    </div>
    <div style={{fontSize: '14px', opacity: 0.8}}>⚡ Rsbuild User Service</div>
  </div>
)

export default App