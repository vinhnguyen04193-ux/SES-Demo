import { useState } from 'react'
import { mockWorkInstructions } from '../../data/mockData'
import { 
  Search, Eye, Download, CheckCircle, Clock, XCircle
} from 'lucide-react'
import { formatDate, formatCurrency, getStatusColor, getStatusLabel } from '../../utils/helpers'

function MyInstructions() {
  const [searchTerm, setSearchTerm] = useState('')
  const [showDetailModal, setShowDetailModal] = useState(false)
  const [selectedInstruction, setSelectedInstruction] = useState(null)

  // Filter instructions - simulating current user is 山田太郎 (engineerId: 3)
  const myInstructions = mockWorkInstructions.filter(i => i.engineerId === 3)
    .filter(instruction => 
      instruction.projectName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      instruction.id.toLowerCase().includes(searchTerm.toLowerCase())
    )

  const handleViewDetail = (instruction) => {
    setSelectedInstruction(instruction)
    setShowDetailModal(true)
  }

  const handleAccept = (instructionId) => {
    if (confirm('この作業指示書を受領しますか？')) {
      alert(`${instructionId} を受領しました`)
      setShowDetailModal(false)
    }
  }

  const stats = {
    total: myInstructions.length,
    pending: myInstructions.filter(i => !i.receivedByEngineer).length,
    received: myInstructions.filter(i => i.receivedByEngineer).length
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">マイ作業指示書</h1>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="card bg-blue-50 border border-blue-200">
          <p className="text-sm text-blue-700 mb-1">総指示書数</p>
          <p className="text-3xl font-bold text-blue-900">{stats.total}</p>
        </div>
        <div className="card bg-yellow-50 border border-yellow-200">
          <p className="text-sm text-yellow-700 mb-1">受領待ち</p>
          <p className="text-3xl font-bold text-yellow-900">{stats.pending}</p>
        </div>
        <div className="card bg-green-50 border border-green-200">
          <p className="text-sm text-green-700 mb-1">受領済み</p>
          <p className="text-3xl font-bold text-green-900">{stats.received}</p>
        </div>
      </div>

      {/* Pending Alert */}
      {stats.pending > 0 && (
        <div className="card mb-6 bg-yellow-50 border border-yellow-200">
          <div className="flex items-start gap-3">
            <Clock className="w-6 h-6 text-yellow-600 mt-1" />
            <div>
              <h3 className="font-bold text-yellow-900 mb-2">新しい作業指示書</h3>
              <p className="text-sm text-yellow-700">
                {stats.pending}件の作業指示書が届いています。内容を確認して受領確認を行ってください。
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Search */}
      <div className="card mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="検索..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
      </div>

      {/* Instructions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {myInstructions.map((instruction) => (
          <div key={instruction.id} className="card hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-sm text-gray-600">指示書ID</p>
                <p className="text-lg font-bold">{instruction.id}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                instruction.receivedByEngineer 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-yellow-100 text-yellow-800'
              }`}>
                {instruction.receivedByEngineer ? '受領済み' : '受領待ち'}
              </span>
            </div>

            <h3 className="font-bold text-lg mb-2">{instruction.projectName}</h3>
            <p className="text-sm text-gray-600 mb-4">{instruction.clientName}</p>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <div>
                <p className="text-xs text-gray-600">開始日</p>
                <p className="text-sm font-medium">{formatDate(instruction.startDate)}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600">終了日</p>
                <p className="text-sm font-medium">{formatDate(instruction.endDate)}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600">作業場所</p>
                <p className="text-sm font-medium">{instruction.workLocation}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600">就業時間</p>
                <p className="text-sm font-medium">{instruction.workingHours}</p>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => handleViewDetail(instruction)}
                className="flex-1 btn-secondary text-sm py-2 flex items-center justify-center gap-2"
              >
                <Eye className="w-4 h-4" />
                詳細
              </button>
              {instruction.status === 'approved' && (
                <button className="flex-1 btn-primary text-sm py-2 flex items-center justify-center gap-2">
                  <Download className="w-4 h-4" />
                  PDF
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Detail Modal */}
      {showDetailModal && selectedInstruction && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
              <h2 className="text-xl font-bold">作業指示書詳細</h2>
              <button onClick={() => setShowDetailModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-gray-600 mb-1">指示書ID</p>
                  <p className="text-lg font-bold">{selectedInstruction.id}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">受領状況</p>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    selectedInstruction.receivedByEngineer 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {selectedInstruction.receivedByEngineer ? '受領済み' : '受領待ち'}
                  </span>
                </div>
              </div>

              <div>
                <h3 className="font-bold mb-3">プロジェクト情報</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">プロジェクト名</p>
                    <p className="font-medium">{selectedInstruction.projectName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">クライアント</p>
                    <p className="font-medium">{selectedInstruction.clientName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">作業場所</p>
                    <p className="font-medium">{selectedInstruction.workLocation}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">就業時間</p>
                    <p className="font-medium">{selectedInstruction.workingHours}</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-bold mb-3">契約期間</h3>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">開始日</p>
                    <p className="font-medium">{formatDate(selectedInstruction.startDate)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">終了日</p>
                    <p className="font-medium">{formatDate(selectedInstruction.endDate)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">月間予定時間</p>
                    <p className="font-medium">{selectedInstruction.scheduledHours}時間</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-bold mb-3">作業内容</h3>
                <div className="bg-gray-50 p-4 rounded-lg whitespace-pre-line">
                  {selectedInstruction.workContent}
                </div>
              </div>

              {selectedInstruction.receivedByEngineer && (
                <div className="card bg-green-50 border border-green-200">
                  <p className="text-sm text-green-700">
                    <CheckCircle className="w-4 h-4 inline mr-2" />
                    受領日時: {formatDate(selectedInstruction.receivedAt)}
                  </p>
                </div>
              )}
            </div>

            <div className="sticky bottom-0 bg-gray-50 px-6 py-4 flex justify-end gap-3">
              <button onClick={() => setShowDetailModal(false)} className="btn-secondary">
                閉じる
              </button>
              {!selectedInstruction.receivedByEngineer && selectedInstruction.status === 'approved' && (
                <button 
                  onClick={() => handleAccept(selectedInstruction.id)}
                  className="btn-primary bg-green-600 hover:bg-green-700 flex items-center gap-2"
                >
                  <CheckCircle className="w-4 h-4" />
                  受領確認
                </button>
              )}
              {selectedInstruction.status === 'approved' && (
                <button className="btn-primary flex items-center gap-2">
                  <Download className="w-4 h-4" />
                  PDFダウンロード
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default MyInstructions
