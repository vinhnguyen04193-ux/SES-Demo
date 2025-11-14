import { useState } from 'react'
import { mockWorkInstructions } from '../../data/mockData'
import { 
  Search, Eye, CheckCircle, XCircle, Clock, AlertCircle, Download
} from 'lucide-react'
import { formatDate, formatCurrency, getStatusColor, getStatusLabel } from '../../utils/helpers'

function ApproveInstructions() {
  const [searchTerm, setSearchTerm] = useState('')
  const [showDetailModal, setShowDetailModal] = useState(false)
  const [selectedInstruction, setSelectedInstruction] = useState(null)

  // Filter only instructions pending client approval
  const pendingInstructions = mockWorkInstructions.filter(
    i => i.status === 'pending_client' || i.status === 'approved'
  ).filter(instruction => 
    instruction.projectName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    instruction.engineerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    instruction.id.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleViewDetail = (instruction) => {
    setSelectedInstruction(instruction)
    setShowDetailModal(true)
  }

  const handleApprove = (instructionId) => {
    if (confirm('この作業指示書を承認しますか？')) {
      alert(`${instructionId} を承認しました`)
      setShowDetailModal(false)
    }
  }

  const handleReject = (instructionId) => {
    const reason = prompt('差戻しの理由を入力してください:')
    if (reason) {
      alert(`${instructionId} を差戻しました\n理由: ${reason}`)
      setShowDetailModal(false)
    }
  }

  const stats = {
    pending: pendingInstructions.filter(i => i.status === 'pending_client').length,
    approved: pendingInstructions.filter(i => i.status === 'approved').length
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">作業指示書承認</h1>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="card bg-yellow-50 border border-yellow-200">
          <p className="text-sm text-yellow-700 mb-1">承認待ち</p>
          <p className="text-3xl font-bold text-yellow-900">{stats.pending}</p>
        </div>
        <div className="card bg-green-50 border border-green-200">
          <p className="text-sm text-green-700 mb-1">承認済み</p>
          <p className="text-3xl font-bold text-green-900">{stats.approved}</p>
        </div>
      </div>

      {/* Pending Alert */}
      {stats.pending > 0 && (
        <div className="card mb-6 bg-yellow-50 border border-yellow-200">
          <div className="flex items-start gap-3">
            <Clock className="w-6 h-6 text-yellow-600 mt-1" />
            <div>
              <h3 className="font-bold text-yellow-900 mb-2">承認待ちの作業指示書</h3>
              <p className="text-sm text-yellow-700">
                {stats.pending}件の作業指示書が承認待ちです。内容を確認して承認または差戻しを行ってください。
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

      {/* Instructions Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">指示書ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">プロジェクト名</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">稼働者</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">期間</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">単価</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">ステータス</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">操作</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {pendingInstructions.map((instruction) => (
                <tr key={instruction.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">{instruction.id}</td>
                  <td className="px-6 py-4 text-sm">{instruction.projectName}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">{instruction.engineerName}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {formatDate(instruction.startDate)} 〜 {formatDate(instruction.endDate)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    {formatCurrency(instruction.unitPrice)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(instruction.status)}`}>
                      {getStatusLabel(instruction.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button
                      onClick={() => handleViewDetail(instruction)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                      title="詳細"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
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
                  <p className="text-sm text-gray-600 mb-1">ステータス</p>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedInstruction.status)}`}>
                    {getStatusLabel(selectedInstruction.status)}
                  </span>
                </div>
              </div>

              <div>
                <h3 className="font-bold mb-3">基本情報</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">プロジェクト名</p>
                    <p className="font-medium">{selectedInstruction.projectName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">稼働者</p>
                    <p className="font-medium">{selectedInstruction.engineerName}</p>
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
                <h3 className="font-bold mb-3">契約期間・条件</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">開始日</p>
                    <p className="font-medium">{formatDate(selectedInstruction.startDate)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">終了日</p>
                    <p className="font-medium">{formatDate(selectedInstruction.endDate)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">月額単価</p>
                    <p className="text-xl font-bold text-primary-600">{formatCurrency(selectedInstruction.unitPrice)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">残業単価倍率</p>
                    <p className="font-medium">{selectedInstruction.overtimeRate}倍</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-bold mb-3">作業内容</h3>
                <div className="bg-gray-50 p-4 rounded-lg whitespace-pre-line">
                  {selectedInstruction.workContent}
                </div>
              </div>
            </div>

            <div className="sticky bottom-0 bg-gray-50 px-6 py-4 flex justify-end gap-3">
              <button onClick={() => setShowDetailModal(false)} className="btn-secondary">
                閉じる
              </button>
              {selectedInstruction.status === 'pending_client' && (
                <>
                  <button 
                    onClick={() => handleReject(selectedInstruction.id)}
                    className="btn-secondary text-red-600 border-red-300 hover:bg-red-50 flex items-center gap-2"
                  >
                    <XCircle className="w-4 h-4" />
                    差戻し
                  </button>
                  <button 
                    onClick={() => handleApprove(selectedInstruction.id)}
                    className="btn-primary bg-green-600 hover:bg-green-700 flex items-center gap-2"
                  >
                    <CheckCircle className="w-4 h-4" />
                    承認
                  </button>
                </>
              )}
              {selectedInstruction.status === 'approved' && (
                <button className="btn-primary bg-green-600 hover:bg-green-700 flex items-center gap-2">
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

export default ApproveInstructions
