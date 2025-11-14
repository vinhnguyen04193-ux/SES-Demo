import { Routes, Route } from 'react-router-dom'
import Layout from '../../components/Layout'
import { Bell, Clock, AlertTriangle } from 'lucide-react'

function EngineerDashboard() {
  return (
    <Layout role="engineer">
      <Routes>
        <Route index element={<EngineerHome />} />
      </Routes>
    </Layout>
  )
}

function EngineerHome() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">エンジニアダッシュボード</h1>
      
      {/* Notifications */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="card bg-blue-50 border border-blue-200">
          <div className="flex items-start gap-3">
            <Bell className="w-6 h-6 text-blue-600 mt-1" />
            <div>
              <h3 className="font-semibold text-blue-900 mb-1">新しい通知</h3>
              <p className="text-sm text-blue-700">新しい作業指示書が届いています</p>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-start gap-3">
            <Clock className="w-6 h-6 text-gray-600 mt-1" />
            <div>
              <h3 className="font-semibold mb-1">今月の稼働時間</h3>
              <p className="text-2xl font-bold text-primary-600">152.5h</p>
              <p className="text-sm text-gray-600">目標: 160h</p>
            </div>
          </div>
        </div>
        
        <div className="card bg-yellow-50 border border-yellow-200">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-6 h-6 text-yellow-600 mt-1" />
            <div>
              <h3 className="font-semibold text-yellow-900 mb-1">アラート</h3>
              <p className="text-sm text-yellow-700">勤怠入力の締切が近づいています</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h2 className="text-xl font-bold mb-4">クイックアクション</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <button className="p-4 border-2 border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all">
            <div className="text-3xl mb-2">⏰</div>
            <div className="font-semibold">勤怠入力</div>
          </button>
          <button className="p-4 border-2 border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all">
            <div className="text-3xl mb-2">📝</div>
            <div className="font-semibold">作業報告書</div>
          </button>
          <button className="p-4 border-2 border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all">
            <div className="text-3xl mb-2">📋</div>
            <div className="font-semibold">作業指示書</div>
          </button>
          <button className="p-4 border-2 border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all">
            <div className="text-3xl mb-2">📄</div>
            <div className="font-semibold">契約書</div>
          </button>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card mt-6">
        <h2 className="text-xl font-bold mb-4">最近のアクティビティ</h2>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div>
              <p className="font-medium">作業指示書を受領しました</p>
              <p className="text-sm text-gray-600">2024年11月14日 09:30</p>
            </div>
            <span className="px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full">完了</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div>
              <p className="font-medium">10月分の作業報告書を提出</p>
              <p className="text-sm text-gray-600">2024年11月1日 16:45</p>
            </div>
            <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">承認待ち</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EngineerDashboard
