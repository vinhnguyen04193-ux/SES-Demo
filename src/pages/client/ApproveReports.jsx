import { useState } from 'react'
import { mockWorkReports } from '../../data/mockData'
import { 
  Search, Eye, CheckCircle, XCircle, Clock, Download, Calendar
} from 'lucide-react'
import { formatDate, formatCurrency, getStatusColor, getStatusLabel } from '../../utils/helpers'

function ApproveReports() {
  const [searchTerm, setSearchTerm] = useState('')
  const [monthFilter, setMonthFilter] = useState('all')
  const [showDetailModal, setShowDetailModal] = useState(false)
  const [selectedReport, setSelectedReport] = useState(null)

  const filteredReports = mockWorkReports.filter(report => {
    const matchesSearch = report.projectName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         report.engineerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         report.id.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesMonth = monthFilter === 'all' || report.month === monthFilter
    return matchesSearch && matchesMonth && 
           (report.status === 'pending_approval' || report.status === 'approved' || report.status === 'rejected')
  })

  const handleViewDetail = (report) => {
    setSelectedReport(report)
    setShowDetailModal(true)
  }

  const handleApprove = (reportId) => {
    if (confirm('この作業報告書を承認しますか？')) {
      alert(`${reportId} を承認しました`)
      setShowDetailModal(false)
    }
  }

  const handleReject = (reportId) => {
    const reason = prompt('差戻しの理由を入力してください:')
    if (reason) {
      alert(`${reportId} を差戻しました\n理由: ${reason}`)
      setShowDetailModal(false)
    }
  }

  const stats = {
    pending: mockWorkReports.filter(r => r.status === 'pending_approval').length,
    approved: mockWorkReports.filter(r => r.status === 'approved').length
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">作業報告書承認</h1>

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
              <h3 className="font-bold text-yellow-900 mb-2">承認待ちの作業報告書</h3>
              <p className="text-sm text-yellow-700">
                {stats.pending}件の作業報告書が承認待ちです。内容を確認して承認または差戻しを行ってください。
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="card mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-gray-600" />
            <select
              value={monthFilter}
              onChange={(e) => setMonthFilter(e.target.value)}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">全期間</option>
              <option value="2024-11">2024年11月</option>
              <option value="2024-10">2024年10月</option>
              <option value="2024-09">2024年9月</option>
            </select>
          </div>
        </div>
      </div>

      {/* Reports Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">報告書ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">対象月</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">稼働者</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">プロジェクト</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">稼働時間</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">提出日</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">ステータス</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">操作</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredReports.map((report) => (
                <tr key={report.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">{report.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">{report.month}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">{report.engineerName}</td>
                  <td className="px-6 py-4 text-sm">{report.projectName}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm">
                      <p className="font-bold">{report.totalHours}h</p>
                      <p className="text-xs text-gray-500">予定: {report.scheduledHours}h</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {report.submittedAt ? formatDate(report.submittedAt) : '-'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(report.status)}`}>
                      {getStatusLabel(report.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button
                      onClick={() => handleViewDetail(report)}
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
      {showDetailModal && selectedReport && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
              <h2 className="text-xl font-bold">作業報告書詳細</h2>
              <button onClick={() => setShowDetailModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-gray-600 mb-1">報告書ID</p>
                  <p className="text-lg font-bold">{selectedReport.id}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">ステータス</p>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedReport.status)}`}>
                    {getStatusLabel(selectedReport.status)}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-gray-600 mb-1">対象月</p>
                  <p className="font-medium">{selectedReport.month}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">稼働者</p>
                  <p className="font-medium">{selectedReport.engineerName}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">プロジェクト</p>
                  <p className="font-medium">{selectedReport.projectName}</p>
                </div>
              </div>

              <div className="card bg-blue-50 border border-blue-200">
                <h3 className="font-bold mb-3">稼働時間サマリー</h3>
                <div className="grid grid-cols-4 gap-4">
                  <div>
                    <p className="text-sm text-blue-700">総稼働時間</p>
                    <p className="text-2xl font-bold text-blue-900">{selectedReport.totalHours}h</p>
                  </div>
                  <div>
                    <p className="text-sm text-blue-700">予定時間</p>
                    <p className="text-2xl font-bold text-blue-900">{selectedReport.scheduledHours}h</p>
                  </div>
                  <div>
                    <p className="text-sm text-blue-700">残業時間</p>
                    <p className="text-2xl font-bold text-red-900">{selectedReport.overtimeHours}h</p>
                  </div>
                  <div>
                    <p className="text-sm text-blue-700">勤務日数</p>
                    <p className="text-2xl font-bold text-blue-900">{selectedReport.workDays}日</p>
                  </div>
                </div>
              </div>

              {selectedReport.expenses > 0 && (
                <div>
                  <p className="text-sm text-gray-600 mb-1">立替精算</p>
                  <p className="text-lg font-bold text-green-600">{formatCurrency(selectedReport.expenses)}</p>
                </div>
              )}

              {selectedReport.remarks && (
                <div>
                  <p className="text-sm text-gray-600 mb-1">備考</p>
                  <p className="text-sm bg-gray-50 p-3 rounded-lg">{selectedReport.remarks}</p>
                </div>
              )}
            </div>

            <div className="sticky bottom-0 bg-gray-50 px-6 py-4 flex justify-end gap-3">
              <button onClick={() => setShowDetailModal(false)} className="btn-secondary">
                閉じる
              </button>
              {selectedReport.status === 'pending_approval' && (
                <>
                  <button 
                    onClick={() => handleReject(selectedReport.id)}
                    className="btn-secondary text-red-600 border-red-300 hover:bg-red-50 flex items-center gap-2"
                  >
                    <XCircle className="w-4 h-4" />
                    差戻し
                  </button>
                  <button 
                    onClick={() => handleApprove(selectedReport.id)}
                    className="btn-primary bg-green-600 hover:bg-green-700 flex items-center gap-2"
                  >
                    <CheckCircle className="w-4 h-4" />
                    承認
                  </button>
                </>
              )}
              {selectedReport.status === 'approved' && (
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

export default ApproveReports
