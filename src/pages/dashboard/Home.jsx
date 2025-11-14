import { Bell, Clock, AlertTriangle, Users, FileText, Briefcase } from 'lucide-react'

function Home() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">ダッシュボード</h1>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm text-gray-600 mb-1">稼働者数</h3>
              <p className="text-3xl font-bold text-primary-600">24</p>
            </div>
            <Users className="w-12 h-12 text-primary-200" />
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm text-gray-600 mb-1">契約数</h3>
              <p className="text-3xl font-bold text-primary-600">18</p>
            </div>
            <Briefcase className="w-12 h-12 text-primary-200" />
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm text-gray-600 mb-1">未承認報告書</h3>
              <p className="text-3xl font-bold text-orange-600">5</p>
            </div>
            <FileText className="w-12 h-12 text-orange-200" />
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm text-gray-600 mb-1">アラート</h3>
              <p className="text-3xl font-bold text-red-600">3</p>
            </div>
            <AlertTriangle className="w-12 h-12 text-red-200" />
          </div>
        </div>
      </div>

      {/* Alerts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="card">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <AlertTriangle className="w-6 h-6 text-red-600" />
            アラート
          </h2>
          <div className="space-y-3">
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-semibold text-red-900">残業時間超過</p>
                  <p className="text-sm text-red-700">山田太郎さんの今月の残業時間が規定を超えています</p>
                  <p className="text-xs text-red-600 mt-1">2024年11月14日 08:00</p>
                </div>
                <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded">警告</span>
              </div>
            </div>
            
            <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-semibold text-yellow-900">契約期限接近</p>
                  <p className="text-sm text-yellow-700">ABC株式会社との基本契約が3ヶ月後に期限を迎えます</p>
                  <p className="text-xs text-yellow-600 mt-1">2024年11月1日 00:00</p>
                </div>
                <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded">警告</span>
              </div>
            </div>
            
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-semibold text-red-900">勤怠未入力</p>
                  <p className="text-sm text-red-700">佐藤花子さんが3日間勤怠を入力していません</p>
                  <p className="text-xs text-red-600 mt-1">2024年11月14日 09:00</p>
                </div>
                <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded">エラー</span>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Bell className="w-6 h-6 text-blue-600" />
            通知
          </h2>
          <div className="space-y-3">
            <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="font-semibold text-blue-900">作業報告書の承認依頼</p>
              <p className="text-sm text-blue-700">山田太郎さんから11月分の作業報告書が提出されました</p>
              <p className="text-xs text-blue-600 mt-1">2024年11月14日 10:00</p>
            </div>
            
            <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
              <p className="font-semibold text-green-900">作業報告書が承認されました</p>
              <p className="text-sm text-green-700">ABC株式会社が10月分の作業報告書を承認しました</p>
              <p className="text-xs text-green-600 mt-1">2024年11月3日 14:30</p>
            </div>
            
            <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="font-semibold text-yellow-900">新しい作業指示書</p>
              <p className="text-sm text-yellow-700">業務システム改修プロジェクトの作業指示書が作成されました</p>
              <p className="text-xs text-yellow-600 mt-1">2024年11月10日 14:00</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card">
        <h2 className="text-xl font-bold mb-4">最近のアクティビティ</h2>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-gray-600" />
              <div>
                <p className="font-medium">山田太郎さんが勤怠を入力しました</p>
                <p className="text-sm text-gray-600">2024年11月14日 09:00</p>
              </div>
            </div>
            <span className="px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full">完了</span>
          </div>
          
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-gray-600" />
              <div>
                <p className="font-medium">佐藤花子さんが作業報告書を提出しました</p>
                <p className="text-sm text-gray-600">2024年11月13日 16:45</p>
              </div>
            </div>
            <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">承認待ち</span>
          </div>
          
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-3">
              <Briefcase className="w-5 h-5 text-gray-600" />
              <div>
                <p className="font-medium">新しい作業指示書を作成しました</p>
                <p className="text-sm text-gray-600">2024年11月10日 14:00</p>
              </div>
            </div>
            <span className="px-3 py-1 bg-yellow-100 text-yellow-800 text-sm rounded-full">承認待ち</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
