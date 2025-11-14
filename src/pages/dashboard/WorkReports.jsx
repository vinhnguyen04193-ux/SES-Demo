import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { mockWorkReports, mockEngineers } from '../../data/mockData'
import { 
  Search, Filter, FileText, Eye, Download, CheckCircle, 
  XCircle, Clock, Calendar, AlertCircle, TrendingUp 
} from 'lucide-react'
import { formatDate, formatCurrency, getStatusColor, getStatusLabel } from '../../utils/helpers'

function WorkReports() {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [monthFilter, setMonthFilter] = useState('all')
  const [engineerFilter, setEngineerFilter] = useState('all')
  const [selectedReport, setSelectedReport] = useState(null)
  const [showDetailModal, setShowDetailModal] = useState(false)
  const navigate = useNavigate()

  const filteredReports = mockWorkReports.filter(report => {
    const matchesSearch = report.engineerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         report.projectName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         report.id.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || report.status === statusFilter
    const matchesMonth = monthFilter === 'all' || report.month === monthFilter
    const matchesEngineer = engineerFilter === 'all' || report.engineerId === parseInt(engineerFilter)
    return matchesSearch && matchesStatus && matchesMonth && matchesEngineer
  })

  const handleViewDetail = (report) => {
    setSelectedReport(report)
    setShowDetailModal(true)
  }

  const handleDownloadPDF = (reportId) => {
    alert(`${reportId} のPDFをダウンロードしています...`)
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
    total: mockWorkReports.length,
    pending: mockWorkReports.filter(r => r.status === 'pending_approval').length,
    approved: mockWorkReports.filter(r => r.status === 'approved').length,
    rejected: mockWorkReports.filter(r => r.status === 'rejected').length
  }

  return (
    <div>
      {/* Header */}
      <h1 className="text-3xl font-bold mb-6">作業報告書管理</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="card bg-blue-50 border border-blue-200">
          <p className="text-sm text-blue-700 mb-1">総報告書数</p>
          <p className="text-3xl font-bold text-blue-900">{stats.total}</p>
        </div>
        <div className="card bg-yellow-50 border border-yellow-200">
          <p className="text-sm text-yellow-700 mb-1">承認待ち</p>
          <p className="text-3xl font-bold text-yellow-900">{stats.pending}</p>
        </div>
        <div className="card bg-green-50 border border-green-200">
          <p className="text-sm text-green-700 mb-1">承認済み</p>
          <p className="text-3xl font-bold text-green-900">{stats.approved}</p>
        </div>
        <div className="card bg-red-50 border border-red-200">
          <p className="text-sm text-red-700 mb-1">差戻し</p>
          <p className="text-3xl font-bold text-red-900">{stats.rejected}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="card mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Search */}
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

          {/* Month Filter */}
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

          {/* Engineer Filter */}
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-gray-600" />
            <select
              value={engineerFilter}
              onChange={(e) => setEngineerFilter(e.target.value)}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">全稼働者</option>
              {mockEngineers.map(eng => (
                <option key={eng.id} value={eng.id}>{eng.name}</option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="all">全ステータス</option>
            <option value="draft">下書き</option>
            <option value="submitted">提出済み</option>
            <option value="pending_approval">承認待ち</option>
            <option value="approved">承認済み</option>
            <option value="rejected">差戻し</option>
          </select>
        </div>
      </div>

      {/* Reports Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  報告書ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  対象月
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  稼働者
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  プロジェクト
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  クライアント
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  稼働時間
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  提出日
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  ステータス
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  操作
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredReports.map((report) => (
                <tr key={report.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {report.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {report.month}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                        {report.engineerName.charAt(0)}
                      </div>
                      <span className="ml-2 text-sm font-medium text-gray-900">
                        {report.engineerName}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {report.projectName}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {report.clientName}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm">
                      <p className="font-bold text-gray-900">{report.totalHours}h</p>
                      <p className="text-xs text-gray-500">
                        予定: {report.scheduledHours}h
                        {report.overtimeHours > 0 && (
                          <span className="text-red-600 ml-1">(+{report.overtimeHours}h)</span>
                        )}
                      </p>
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
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleViewDetail(report)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="詳細"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      {report.status === 'approved' && (
                        <button
                          onClick={() => handleDownloadPDF(report.id)}
                          className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                          title="PDF"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredReports.length === 0 && (
          <div className="text-center py-12">
            <FileText className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-500">該当する作業報告書が見つかりません</p>
          </div>
        )}
      </div>

      {/* Pending Approval Alert */}
      {stats.pending > 0 && (
        <div className="card mt-6 bg-yellow-50 border border-yellow-200">
          <div className="flex items-start gap-3">
            <Clock className="w-6 h-6 text-yellow-600 mt-1" />
            <div>
              <h3 className="font-bold text-yellow-900 mb-2">承認待ち報告書</h3>
              <p className="text-sm text-yellow-700">
                {stats.pending}件の作業報告書が承認待ちです。内容を確認して承認または差戻しを行ってください。
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {showDetailModal && selectedReport && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
              <h2 className="text-xl font-bold">作業報告書詳細</h2>
              <button 
                onClick={() => setShowDetailModal(false)} 
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Header Info */}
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

              {/* Basic Info */}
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
                <div>
                  <p className="text-sm text-gray-600 mb-1">クライアント</p>
                  <p className="font-medium">{selectedReport.clientName}</p>
                </div>
              </div>

              {/* Working Hours Summary */}
              <div className="card bg-blue-50 border border-blue-200">
                <h3 className="font-bold mb-3 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-blue-600" />
                  稼働時間サマリー
                </h3>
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

              {/* Expenses */}
              {selectedReport.expenses > 0 && (
                <div>
                  <p className="text-sm text-gray-600 mb-1">立替精算</p>
                  <p className="text-lg font-bold text-green-600">{formatCurrency(selectedReport.expenses)}</p>
                </div>
              )}

              {/* Remarks */}
              {selectedReport.remarks && (
                <div>
                  <p className="text-sm text-gray-600 mb-1">備考</p>
                  <p className="text-sm text-gray-900 bg-gray-50 p-3 rounded-lg">{selectedReport.remarks}</p>
                </div>
              )}

              {/* Rejected Reason */}
              {selectedReport.rejectedReason && (
                <div className="card bg-red-50 border border-red-200">
                  <p className="text-sm text-red-700 font-medium mb-1">差戻し理由</p>
                  <p className="text-sm text-red-900">{selectedReport.rejectedReason}</p>
                </div>
              )}

              {/* Daily Reports Sample */}
              {selectedReport.dailyReports && selectedReport.dailyReports.length > 0 && (
                <div>
                  <h3 className="font-bold mb-3">日別作業報告（抜粋）</h3>
                  <div className="space-y-2">
                    {selectedReport.dailyReports.slice(0, 5).map((daily, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-medium">{formatDate(daily.date)}</p>
                          <p className="text-sm text-gray-600">{daily.workContent}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-primary-600">{daily.hours}h</p>
                          <p className="text-xs text-gray-500">
                            {daily.startTime} - {daily.endTime}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Timestamps */}
              <div className="grid grid-cols-2 gap-6 text-sm text-gray-600">
                {selectedReport.submittedAt && (
                  <div>
                    <p>提出日時</p>
                    <p className="font-medium text-gray-900">{formatDate(selectedReport.submittedAt)}</p>
                  </div>
                )}
                {selectedReport.approvedAt && (
                  <div>
                    <p>承認日時</p>
                    <p className="font-medium text-gray-900">{formatDate(selectedReport.approvedAt)}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="sticky bottom-0 bg-gray-50 px-6 py-4 flex justify-end gap-3">
              <button 
                onClick={() => setShowDetailModal(false)} 
                className="btn-secondary"
              >
                閉じる
              </button>
              {selectedReport.status === 'approved' && (
                <button 
                  onClick={() => handleDownloadPDF(selectedReport.id)}
                  className="btn-primary bg-green-600 hover:bg-green-700 flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  PDFダウンロード
                </button>
              )}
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
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default WorkReports
