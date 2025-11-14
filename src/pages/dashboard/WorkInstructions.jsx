import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { mockWorkInstructions, mockEngineers, mockProjects } from '../../data/mockData'
import { 
  Search, Filter, FileText, Eye, Download, CheckCircle, 
  XCircle, Clock, Plus, Edit, Send, AlertCircle, ArrowRight, ArrowLeft
} from 'lucide-react'
import { formatDate, formatCurrency, getStatusColor, getStatusLabel } from '../../utils/helpers'

// Mock Salesforce data
const mockSalesforceData = [
  { id: 'SF-001', name: 'ECサイト構築プロジェクト', client: 'ABC株式会社', status: '受注済' },
  { id: 'SF-002', name: '業務システム改修', client: 'ABC株式会社', status: '商談中' },
  { id: 'SF-003', name: 'モバイルアプリ開発', client: 'XYZ株式会社', status: '受注済' },
  { id: 'SF-004', name: 'データ分析基盤構築', client: 'DEF株式会社', status: '提案中' }
]

function WorkInstructions() {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showDetailModal, setShowDetailModal] = useState(false)
  const [selectedInstruction, setSelectedInstruction] = useState(null)
  const navigate = useNavigate()

  // Multi-step form state
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    // Step 1: Project Selection from Salesforce
    salesforceId: '',
    projectName: '',
    clientName: '',
    
    // Step 2: Engineer Selection
    engineerId: '',
    engineerName: '',
    
    // Step 3: Work Details
    startDate: '',
    endDate: '',
    workLocation: '',
    workContent: '',
    workingHours: '9:00-18:00',
    scheduledHours: 160,
    
    // Step 4: Contract Terms
    unitPrice: '',
    overtimeRate: 1.25,
    specialTerms: ''
  })

  const filteredInstructions = mockWorkInstructions.filter(instruction => {
    const matchesSearch = instruction.projectName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         instruction.engineerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         instruction.id.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || instruction.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const handleViewDetail = (instruction) => {
    setSelectedInstruction(instruction)
    setShowDetailModal(true)
  }

  const handleDownloadPDF = (instructionId) => {
    alert(`${instructionId} のPDFをダウンロードしています...`)
  }

  const handleSendToEngineer = (instructionId) => {
    if (confirm('この作業指示書を稼働者に送信しますか？')) {
      alert(`${instructionId} を稼働者に送信しました`)
    }
  }

  const handleCreateNew = () => {
    setFormData({
      salesforceId: '',
      projectName: '',
      clientName: '',
      engineerId: '',
      engineerName: '',
      startDate: '',
      endDate: '',
      workLocation: '',
      workContent: '',
      workingHours: '9:00-18:00',
      scheduledHours: 160,
      unitPrice: '',
      overtimeRate: 1.25,
      specialTerms: ''
    })
    setCurrentStep(1)
    setShowCreateModal(true)
  }

  const handleSalesforceSelect = (sf) => {
    setFormData({
      ...formData,
      salesforceId: sf.id,
      projectName: sf.name,
      clientName: sf.client
    })
  }

  const handleEngineerSelect = (engineer) => {
    setFormData({
      ...formData,
      engineerId: engineer.id,
      engineerName: engineer.name,
      unitPrice: engineer.monthlyRate || 800000
    })
  }

  const handleNextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = () => {
    alert('作業指示書を作成し、承認申請を送信しました')
    setShowCreateModal(false)
  }

  const stats = {
    total: mockWorkInstructions.length,
    draft: mockWorkInstructions.filter(i => i.status === 'draft').length,
    pending: mockWorkInstructions.filter(i => i.status === 'pending_manager' || i.status === 'pending_client').length,
    approved: mockWorkInstructions.filter(i => i.status === 'approved').length
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">作業指示書管理</h1>
        <button 
          onClick={handleCreateNew}
          className="btn-primary flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          新規作成
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="card bg-blue-50 border border-blue-200">
          <p className="text-sm text-blue-700 mb-1">総指示書数</p>
          <p className="text-3xl font-bold text-blue-900">{stats.total}</p>
        </div>
        <div className="card bg-gray-50 border border-gray-200">
          <p className="text-sm text-gray-700 mb-1">下書き</p>
          <p className="text-3xl font-bold text-gray-900">{stats.draft}</p>
        </div>
        <div className="card bg-yellow-50 border border-yellow-200">
          <p className="text-sm text-yellow-700 mb-1">承認待ち</p>
          <p className="text-3xl font-bold text-yellow-900">{stats.pending}</p>
        </div>
        <div className="card bg-green-50 border border-green-200">
          <p className="text-sm text-green-700 mb-1">承認済み</p>
          <p className="text-3xl font-bold text-green-900">{stats.approved}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="card mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="all">全ステータス</option>
            <option value="draft">下書き</option>
            <option value="pending_manager">上長承認待ち</option>
            <option value="pending_client">クライアント承認待ち</option>
            <option value="approved">承認済み</option>
            <option value="rejected">差戻し</option>
          </select>
        </div>
      </div>

      {/* Instructions Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  指示書ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  プロジェクト名
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  稼働者
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  クライアント
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  期間
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  単価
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
              {filteredInstructions.map((instruction) => (
                <tr key={instruction.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {instruction.id}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {instruction.projectName}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                        {instruction.engineerName.charAt(0)}
                      </div>
                      <span className="ml-2 text-sm font-medium text-gray-900">
                        {instruction.engineerName}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {instruction.clientName}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    <div>
                      <p>{formatDate(instruction.startDate)}</p>
                      <p className="text-xs text-gray-500">〜 {formatDate(instruction.endDate)}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {formatCurrency(instruction.unitPrice)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(instruction.status)}`}>
                      {getStatusLabel(instruction.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleViewDetail(instruction)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="詳細"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      {instruction.status === 'approved' && (
                        <>
                          <button
                            onClick={() => handleDownloadPDF(instruction.id)}
                            className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                            title="PDF"
                          >
                            <Download className="w-4 h-4" />
                          </button>
                          {!instruction.receivedByEngineer && (
                            <button
                              onClick={() => handleSendToEngineer(instruction.id)}
                              className="p-2 text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
                              title="稼働者に送信"
                            >
                              <Send className="w-4 h-4" />
                            </button>
                          )}
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredInstructions.length === 0 && (
          <div className="text-center py-12">
            <FileText className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-500">該当する作業指示書が見つかりません</p>
          </div>
        )}
      </div>

      {/* Create Modal - Multi-Step Form */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b px-6 py-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold">作業指示書 新規作成</h2>
                <button 
                  onClick={() => setShowCreateModal(false)} 
                  className="p-2 hover:bg-gray-100 rounded-lg"
                >
                  <XCircle className="w-5 h-5" />
                </button>
              </div>
              
              {/* Progress Steps */}
              <div className="flex items-center justify-between">
                {[1, 2, 3, 4].map((step) => (
                  <div key={step} className="flex items-center flex-1">
                    <div className={`flex items-center justify-center w-10 h-10 rounded-full font-bold ${
                      step === currentStep ? 'bg-primary-600 text-white' :
                      step < currentStep ? 'bg-green-500 text-white' :
                      'bg-gray-200 text-gray-600'
                    }`}>
                      {step < currentStep ? <CheckCircle className="w-6 h-6" /> : step}
                    </div>
                    {step < 4 && (
                      <div className={`flex-1 h-1 mx-2 ${
                        step < currentStep ? 'bg-green-500' : 'bg-gray-200'
                      }`} />
                    )}
                  </div>
                ))}
              </div>
              
              <div className="flex justify-between mt-2 text-xs text-gray-600">
                <span className={currentStep === 1 ? 'font-bold text-primary-600' : ''}>案件選択</span>
                <span className={currentStep === 2 ? 'font-bold text-primary-600' : ''}>稼働者選択</span>
                <span className={currentStep === 3 ? 'font-bold text-primary-600' : ''}>作業内容</span>
                <span className={currentStep === 4 ? 'font-bold text-primary-600' : ''}>契約条件</span>
              </div>
            </div>

            <div className="p-6">
              {/* Step 1: Salesforce Project Selection */}
              {currentStep === 1 && (
                <div className="space-y-4">
                  <h3 className="text-lg font-bold mb-4">Salesforceから案件を選択</h3>
                  <div className="space-y-2">
                    {mockSalesforceData.map((sf) => (
                      <div
                        key={sf.id}
                        onClick={() => handleSalesforceSelect(sf)}
                        className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                          formData.salesforceId === sf.id
                            ? 'border-primary-600 bg-primary-50'
                            : 'border-gray-200 hover:border-primary-300'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-bold text-gray-900">{sf.name}</p>
                            <p className="text-sm text-gray-600">{sf.client}</p>
                            <p className="text-xs text-gray-500">ID: {sf.id}</p>
                          </div>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            sf.status === '受注済' ? 'bg-green-100 text-green-800' :
                            sf.status === '商談中' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-blue-100 text-blue-800'
                          }`}>
                            {sf.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  {formData.salesforceId && (
                    <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                      <p className="text-sm text-green-700">
                        <CheckCircle className="w-4 h-4 inline mr-2" />
                        選択されました: <strong>{formData.projectName}</strong>
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Step 2: Engineer Selection */}
              {currentStep === 2 && (
                <div className="space-y-4">
                  <h3 className="text-lg font-bold mb-4">稼働者を選択</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {mockEngineers.filter(e => e.status === 'active').map((engineer) => (
                      <div
                        key={engineer.id}
                        onClick={() => handleEngineerSelect(engineer)}
                        className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                          formData.engineerId === engineer.id
                            ? 'border-primary-600 bg-primary-50'
                            : 'border-gray-200 hover:border-primary-300'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-primary-600 rounded-full flex items-center justify-center text-white text-lg font-bold">
                            {engineer.name.charAt(0)}
                          </div>
                          <div className="flex-1">
                            <p className="font-bold text-gray-900">{engineer.name}</p>
                            <p className="text-sm text-gray-600">{engineer.skills.slice(0, 3).join(', ')}</p>
                            <p className="text-xs text-gray-500">{formatCurrency(engineer.monthlyRate)}/月</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  {formData.engineerId && (
                    <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                      <p className="text-sm text-green-700">
                        <CheckCircle className="w-4 h-4 inline mr-2" />
                        選択されました: <strong>{formData.engineerName}</strong>
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Step 3: Work Details */}
              {currentStep === 3 && (
                <div className="space-y-4">
                  <h3 className="text-lg font-bold mb-4">作業内容</h3>
                  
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
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      作業場所 <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={formData.workLocation}
                      onChange={(e) => setFormData({...formData, workLocation: e.target.value})}
                      className="input-field"
                      required
                    >
                      <option value="">選択してください</option>
                      <option value="客先常駐">客先常駐</option>
                      <option value="リモート">リモート</option>
                      <option value="ハイブリッド">ハイブリッド</option>
                      <option value="自社">自社</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      作業内容 <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      value={formData.workContent}
                      onChange={(e) => setFormData({...formData, workContent: e.target.value})}
                      className="input-field"
                      rows="6"
                      placeholder="具体的な作業内容を記載してください"
                      required
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        就業時間
                      </label>
                      <input
                        type="text"
                        value={formData.workingHours}
                        onChange={(e) => setFormData({...formData, workingHours: e.target.value})}
                        className="input-field"
                        placeholder="9:00-18:00"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        月間予定時間
                      </label>
                      <input
                        type="number"
                        value={formData.scheduledHours}
                        onChange={(e) => setFormData({...formData, scheduledHours: parseInt(e.target.value)})}
                        className="input-field"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Contract Terms */}
              {currentStep === 4 && (
                <div className="space-y-4">
                  <h3 className="text-lg font-bold mb-4">契約条件</h3>
                  
                  <div className="card bg-blue-50 border border-blue-200">
                    <h4 className="font-bold mb-2">案件情報</h4>
                    <div className="text-sm space-y-1">
                      <p><strong>プロジェクト:</strong> {formData.projectName}</p>
                      <p><strong>クライアント:</strong> {formData.clientName}</p>
                      <p><strong>稼働者:</strong> {formData.engineerName}</p>
                      <p><strong>期間:</strong> {formData.startDate} 〜 {formData.endDate}</p>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      月額単価 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      value={formData.unitPrice}
                      onChange={(e) => setFormData({...formData, unitPrice: e.target.value})}
                      className="input-field"
                      placeholder="800000"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      残業単価倍率
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={formData.overtimeRate}
                      onChange={(e) => setFormData({...formData, overtimeRate: parseFloat(e.target.value)})}
                      className="input-field"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      特記事項
                    </label>
                    <textarea
                      value={formData.specialTerms}
                      onChange={(e) => setFormData({...formData, specialTerms: e.target.value})}
                      className="input-field"
                      rows="4"
                      placeholder="その他特記事項があれば記載してください"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Navigation Buttons */}
            <div className="sticky bottom-0 bg-gray-50 px-6 py-4 flex justify-between">
              <button 
                onClick={handlePrevStep}
                disabled={currentStep === 1}
                className="btn-secondary flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ArrowLeft className="w-4 h-4" />
                戻る
              </button>
              
              <div className="flex gap-3">
                <button 
                  onClick={() => setShowCreateModal(false)} 
                  className="btn-secondary"
                >
                  キャンセル
                </button>
                
                {currentStep < 4 ? (
                  <button 
                    onClick={handleNextStep}
                    disabled={
                      (currentStep === 1 && !formData.salesforceId) ||
                      (currentStep === 2 && !formData.engineerId) ||
                      (currentStep === 3 && (!formData.startDate || !formData.endDate || !formData.workLocation || !formData.workContent))
                    }
                    className="btn-primary flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    次へ
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button 
                    onClick={handleSubmit}
                    disabled={!formData.unitPrice}
                    className="btn-primary flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Send className="w-4 h-4" />
                    作成して承認申請
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {showDetailModal && selectedInstruction && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
              <h2 className="text-xl font-bold">作業指示書詳細</h2>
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

              {/* Basic Info */}
              <div>
                <h3 className="font-bold mb-3">基本情報</h3>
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
                    <p className="text-sm text-gray-600">稼働者</p>
                    <p className="font-medium">{selectedInstruction.engineerName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">作業場所</p>
                    <p className="font-medium">{selectedInstruction.workLocation}</p>
                  </div>
                </div>
              </div>

              {/* Period & Hours */}
              <div>
                <h3 className="font-bold mb-3">期間・時間</h3>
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
                    <p className="text-sm text-gray-600">就業時間</p>
                    <p className="font-medium">{selectedInstruction.workingHours}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">月間予定時間</p>
                    <p className="font-medium">{selectedInstruction.scheduledHours}時間</p>
                  </div>
                </div>
              </div>

              {/* Work Content */}
              <div>
                <h3 className="font-bold mb-3">作業内容</h3>
                <div className="bg-gray-50 p-4 rounded-lg whitespace-pre-line">
                  {selectedInstruction.workContent}
                </div>
              </div>

              {/* Contract Terms */}
              <div>
                <h3 className="font-bold mb-3">契約条件</h3>
                <div className="grid grid-cols-2 gap-4">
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

              {/* Approval Status */}
              <div>
                <h3 className="font-bold mb-3">承認状況</h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    {selectedInstruction.approvedByManager ? (
                      <CheckCircle className="w-6 h-6 text-green-500" />
                    ) : (
                      <Clock className="w-6 h-6 text-yellow-500" />
                    )}
                    <div>
                      <p className="font-medium">上長承認</p>
                      <p className="text-sm text-gray-600">
                        {selectedInstruction.approvedByManager ? '承認済み' : '承認待ち'}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    {selectedInstruction.approvedByClient ? (
                      <CheckCircle className="w-6 h-6 text-green-500" />
                    ) : (
                      <Clock className="w-6 h-6 text-yellow-500" />
                    )}
                    <div>
                      <p className="font-medium">クライアント承認</p>
                      <p className="text-sm text-gray-600">
                        {selectedInstruction.approvedByClient ? '承認済み' : '承認待ち'}
                      </p>
                    </div>
                  </div>
                  
                  {selectedInstruction.receivedByEngineer && (
                    <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg border border-green-200">
                      <CheckCircle className="w-6 h-6 text-green-500" />
                      <div>
                        <p className="font-medium">稼働者受領</p>
                        <p className="text-sm text-gray-600">
                          {formatDate(selectedInstruction.receivedAt)}
                        </p>
                      </div>
                    </div>
                  )}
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
              {selectedInstruction.status === 'approved' && (
                <>
                  <button 
                    onClick={() => handleDownloadPDF(selectedInstruction.id)}
                    className="btn-primary bg-green-600 hover:bg-green-700 flex items-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    PDFダウンロード
                  </button>
                  {!selectedInstruction.receivedByEngineer && (
                    <button 
                      onClick={() => handleSendToEngineer(selectedInstruction.id)}
                      className="btn-primary bg-purple-600 hover:bg-purple-700 flex items-center gap-2"
                    >
                      <Send className="w-4 h-4" />
                      稼働者に送信
                    </button>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default WorkInstructions
