import { useState } from 'react'
import { mockContracts, mockEngineers } from '../../data/mockData'
import { 
  Search, Filter, FileText, Eye, Download, CheckCircle, 
  XCircle, Clock, Plus, Edit, AlertTriangle, Calendar, TrendingUp
} from 'lucide-react'
import { formatDate, formatCurrency, getStatusColor, getStatusLabel } from '../../utils/helpers'

function Contracts() {
  const [searchTerm, setSearchTerm] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [showDetailModal, setShowDetailModal] = useState(false)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [selectedContract, setSelectedContract] = useState(null)
  const [contractType, setContractType] = useState('basic') // basic or individual

  const [formData, setFormData] = useState({
    type: 'basic',
    title: '',
    clientId: '',
    clientName: '',
    engineerId: '',
    engineerName: '',
    contractDate: '',
    startDate: '',
    endDate: '',
    monthlyAmount: '',
    autoRenewal: false,
    terms: ''
  })

  const filteredContracts = mockContracts.filter(contract => {
    const matchesSearch = contract.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         contract.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         contract.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (contract.engineerName && contract.engineerName.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesType = typeFilter === 'all' || contract.type === typeFilter
    const matchesStatus = statusFilter === 'all' || contract.status === statusFilter
    return matchesSearch && matchesType && matchesStatus
  })

  const handleViewDetail = (contract) => {
    setSelectedContract(contract)
    setShowDetailModal(true)
  }

  const handleDownloadPDF = (contractId) => {
    alert(`${contractId} のPDFをダウンロードしています...`)
  }

  const handleCreateNew = (type) => {
    setContractType(type)
    setFormData({
      ...formData,
      type: type,
      title: type === 'basic' ? '基本契約書' : '個別契約書'
    })
    setShowCreateModal(true)
  }

  const handleSubmit = () => {
    alert(`${formData.type === 'basic' ? '基本' : '個別'}契約書を作成しました`)
    setShowCreateModal(false)
  }

  const handleRenewContract = (contractId) => {
    if (confirm('この契約を更新しますか？')) {
      alert(`${contractId} の契約を1年延長しました`)
    }
  }

  const handleTerminateContract = (contractId) => {
    const reason = prompt('契約終了の理由を入力してください:')
    if (reason) {
      alert(`${contractId} の契約を終了しました\n理由: ${reason}`)
    }
  }

  // Calculate expiring contracts (within 3 months)
  const today = new Date()
  const threeMonthsLater = new Date(today.getFullYear(), today.getMonth() + 3, today.getDate())
  const expiringContracts = mockContracts.filter(c => {
    const endDate = new Date(c.endDate)
    return c.status === 'active' && !c.autoRenewal && endDate <= threeMonthsLater && endDate >= today
  })

  const stats = {
    total: mockContracts.length,
    basic: mockContracts.filter(c => c.type === 'basic').length,
    individual: mockContracts.filter(c => c.type === 'individual').length,
    active: mockContracts.filter(c => c.status === 'active').length,
    expiring: expiringContracts.length
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">契約管理</h1>
        <div className="flex gap-3">
          <button 
            onClick={() => handleCreateNew('basic')}
            className="btn-primary flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            基本契約書作成
          </button>
          <button 
            onClick={() => handleCreateNew('individual')}
            className="btn-primary bg-purple-600 hover:bg-purple-700 flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            個別契約書作成
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
        <div className="card bg-blue-50 border border-blue-200">
          <p className="text-sm text-blue-700 mb-1">総契約数</p>
          <p className="text-3xl font-bold text-blue-900">{stats.total}</p>
        </div>
        <div className="card bg-green-50 border border-green-200">
          <p className="text-sm text-green-700 mb-1">基本契約</p>
          <p className="text-3xl font-bold text-green-900">{stats.basic}</p>
        </div>
        <div className="card bg-purple-50 border border-purple-200">
          <p className="text-sm text-purple-700 mb-1">個別契約</p>
          <p className="text-3xl font-bold text-purple-900">{stats.individual}</p>
        </div>
        <div className="card bg-teal-50 border border-teal-200">
          <p className="text-sm text-teal-700 mb-1">有効契約</p>
          <p className="text-3xl font-bold text-teal-900">{stats.active}</p>
        </div>
        <div className="card bg-orange-50 border border-orange-200">
          <p className="text-sm text-orange-700 mb-1">期限迫る</p>
          <p className="text-3xl font-bold text-orange-900">{stats.expiring}</p>
        </div>
      </div>

      {/* Expiring Contracts Alert */}
      {expiringContracts.length > 0 && (
        <div className="card mb-6 bg-orange-50 border border-orange-200">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-6 h-6 text-orange-600 mt-1" />
            <div className="flex-1">
              <h3 className="font-bold text-orange-900 mb-2">契約期限が近づいています</h3>
              <p className="text-sm text-orange-700 mb-3">
                {expiringContracts.length}件の契約が3ヶ月以内に期限を迎えます。更新手続きをご確認ください。
              </p>
              <div className="space-y-2">
                {expiringContracts.map(contract => (
                  <div key={contract.id} className="flex items-center justify-between p-3 bg-white rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">{contract.title}</p>
                      <p className="text-sm text-gray-600">{contract.clientName}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-orange-700 font-medium">
                        期限: {formatDate(contract.endDate)}
                      </p>
                      <button
                        onClick={() => handleRenewContract(contract.id)}
                        className="text-sm text-primary-600 hover:underline"
                      >
                        更新する
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="card mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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

          {/* Type Filter */}
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="all">全契約タイプ</option>
            <option value="basic">基本契約</option>
            <option value="individual">個別契約</option>
          </select>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="all">全ステータス</option>
            <option value="draft">下書き</option>
            <option value="active">有効</option>
            <option value="pending">承認待ち</option>
            <option value="expired">期限切れ</option>
            <option value="terminated">終了</option>
          </select>
        </div>
      </div>

      {/* Contracts Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  契約ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  契約タイプ
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  契約名
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  クライアント
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  稼働者
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  契約期間
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  金額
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
              {filteredContracts.map((contract) => {
                const isExpiringSoon = expiringContracts.some(c => c.id === contract.id)
                
                return (
                  <tr key={contract.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {contract.id}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        contract.type === 'basic' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-purple-100 text-purple-800'
                      }`}>
                        {contract.type === 'basic' ? '基本契約' : '個別契約'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {contract.title}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {contract.clientName}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {contract.engineerName ? (
                        <div className="flex items-center">
                          <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                            {contract.engineerName.charAt(0)}
                          </div>
                          <span className="ml-2 text-sm font-medium text-gray-900">
                            {contract.engineerName}
                          </span>
                        </div>
                      ) : (
                        <span className="text-gray-400">-</span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      <div>
                        <p>{formatDate(contract.startDate)}</p>
                        <p className="text-xs text-gray-500 flex items-center gap-1">
                          〜 {formatDate(contract.endDate)}
                          {contract.autoRenewal && (
                            <span className="text-blue-600" title="自動更新">🔄</span>
                          )}
                          {isExpiringSoon && (
                            <AlertTriangle className="w-3 h-3 text-orange-500" />
                          )}
                        </p>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {contract.monthlyAmount ? formatCurrency(contract.monthlyAmount) : '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(contract.status)}`}>
                        {getStatusLabel(contract.status)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleViewDetail(contract)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="詳細"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        {contract.status === 'active' && contract.filePath && (
                          <button
                            onClick={() => handleDownloadPDF(contract.id)}
                            className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                            title="PDF"
                          >
                            <Download className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {filteredContracts.length === 0 && (
          <div className="text-center py-12">
            <FileText className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-500">該当する契約が見つかりません</p>
          </div>
        )}
      </div>

      {/* Create Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
              <h2 className="text-xl font-bold">
                {contractType === 'basic' ? '基本契約書' : '個別契約書'}作成
              </h2>
              <button 
                onClick={() => setShowCreateModal(false)} 
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  契約タイトル <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  className="input-field"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  クライアント名 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.clientName}
                  onChange={(e) => setFormData({...formData, clientName: e.target.value})}
                  className="input-field"
                  required
                />
              </div>

              {contractType === 'individual' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    稼働者 <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.engineerId}
                    onChange={(e) => {
                      const engineer = mockEngineers.find(eng => eng.id === parseInt(e.target.value))
                      setFormData({
                        ...formData, 
                        engineerId: e.target.value,
                        engineerName: engineer?.name || ''
                      })
                    }}
                    className="input-field"
                    required
                  >
                    <option value="">選択してください</option>
                    {mockEngineers.filter(e => e.status === 'active').map(eng => (
                      <option key={eng.id} value={eng.id}>{eng.name}</option>
                    ))}
                  </select>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    契約日 <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    value={formData.contractDate}
                    onChange={(e) => setFormData({...formData, contractDate: e.target.value})}
                    className="input-field"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    開始日 <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                    className="input-field"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    終了日 <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => setFormData({...formData, endDate: e.target.value})}
                    className="input-field"
                    required
                  />
                </div>
              </div>

              {contractType === 'individual' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    月額金額 <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    value={formData.monthlyAmount}
                    onChange={(e) => setFormData({...formData, monthlyAmount: e.target.value})}
                    className="input-field"
                    placeholder="800000"
                    required
                  />
                </div>
              )}

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="autoRenewal"
                  checked={formData.autoRenewal}
                  onChange={(e) => setFormData({...formData, autoRenewal: e.target.checked})}
                  className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                />
                <label htmlFor="autoRenewal" className="text-sm text-gray-700">
                  自動更新
                </label>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  契約条項
                </label>
                <textarea
                  value={formData.terms}
                  onChange={(e) => setFormData({...formData, terms: e.target.value})}
                  className="input-field"
                  rows="5"
                  placeholder="契約の主要条項を記載してください"
                />
              </div>
            </div>

            <div className="sticky bottom-0 bg-gray-50 px-6 py-4 flex justify-end gap-3">
              <button 
                onClick={() => setShowCreateModal(false)} 
                className="btn-secondary"
              >
                キャンセル
              </button>
              <button 
                onClick={handleSubmit}
                className="btn-primary"
              >
                作成
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {showDetailModal && selectedContract && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
              <h2 className="text-xl font-bold">契約詳細</h2>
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
                  <p className="text-sm text-gray-600 mb-1">契約ID</p>
                  <p className="text-lg font-bold">{selectedContract.id}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">ステータス</p>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedContract.status)}`}>
                    {getStatusLabel(selectedContract.status)}
                  </span>
                </div>
              </div>

              {/* Basic Info */}
              <div>
                <h3 className="font-bold mb-3">基本情報</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">契約タイプ</p>
                    <p className="font-medium">
                      {selectedContract.type === 'basic' ? '基本契約' : '個別契約'}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">契約タイトル</p>
                    <p className="font-medium">{selectedContract.title}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">クライアント</p>
                    <p className="font-medium">{selectedContract.clientName}</p>
                  </div>
                  {selectedContract.engineerName && (
                    <div>
                      <p className="text-sm text-gray-600">稼働者</p>
                      <p className="font-medium">{selectedContract.engineerName}</p>
                    </div>
                  )}
                  {selectedContract.workInstructionId && (
                    <div>
                      <p className="text-sm text-gray-600">関連作業指示書</p>
                      <p className="font-medium text-primary-600">{selectedContract.workInstructionId}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Contract Period */}
              <div>
                <h3 className="font-bold mb-3">契約期間</h3>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">契約日</p>
                    <p className="font-medium">{formatDate(selectedContract.contractDate)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">開始日</p>
                    <p className="font-medium">{formatDate(selectedContract.startDate)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">終了日</p>
                    <p className="font-medium">{formatDate(selectedContract.endDate)}</p>
                  </div>
                </div>
                {selectedContract.autoRenewal && (
                  <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-sm text-blue-700">
                      <CheckCircle className="w-4 h-4 inline mr-2" />
                      この契約は自動更新されます
                    </p>
                  </div>
                )}
              </div>

              {/* Financial Terms */}
              {selectedContract.monthlyAmount && (
                <div>
                  <h3 className="font-bold mb-3">契約金額</h3>
                  <div className="card bg-green-50 border border-green-200">
                    <p className="text-sm text-green-700">月額金額</p>
                    <p className="text-3xl font-bold text-green-900">
                      {formatCurrency(selectedContract.monthlyAmount)}
                    </p>
                  </div>
                </div>
              )}

              {/* Contract Terms */}
              <div>
                <h3 className="font-bold mb-3">契約条項</h3>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-700 whitespace-pre-line">
                    {selectedContract.terms}
                  </p>
                </div>
              </div>
            </div>

            <div className="sticky bottom-0 bg-gray-50 px-6 py-4 flex justify-end gap-3">
              <button 
                onClick={() => setShowDetailModal(false)} 
                className="btn-secondary"
              >
                閉じる
              </button>
              {selectedContract.status === 'active' && (
                <>
                  {selectedContract.filePath && (
                    <button 
                      onClick={() => handleDownloadPDF(selectedContract.id)}
                      className="btn-primary bg-green-600 hover:bg-green-700 flex items-center gap-2"
                    >
                      <Download className="w-4 h-4" />
                      PDFダウンロード
                    </button>
                  )}
                  <button 
                    onClick={() => handleRenewContract(selectedContract.id)}
                    className="btn-primary bg-blue-600 hover:bg-blue-700 flex items-center gap-2"
                  >
                    <Calendar className="w-4 h-4" />
                    契約更新
                  </button>
                  <button 
                    onClick={() => handleTerminateContract(selectedContract.id)}
                    className="btn-secondary text-red-600 border-red-300 hover:bg-red-50"
                  >
                    契約終了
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

export default Contracts
