import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { mockEngineers } from '../../data/mockData'
import { Search, Filter, UserPlus, Eye, Edit, TrendingUp, AlertCircle, X } from 'lucide-react'

function Engineers() {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [showAddModal, setShowAddModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [selectedEngineer, setSelectedEngineer] = useState(null)
  const navigate = useNavigate()

  const filteredEngineers = mockEngineers.filter(engineer => {
    const matchesSearch = engineer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         engineer.engineerId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         engineer.currentProject?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || engineer.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusBadge = (status) => {
    const styles = {
      active: 'bg-green-100 text-green-800',
      inactive: 'bg-gray-100 text-gray-800',
      on_leave: 'bg-yellow-100 text-yellow-800'
    }
    const labels = {
      active: '稼働中',
      inactive: '非稼働',
      on_leave: '休暇中'
    }
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-medium ${styles[status]}`}>
        {labels[status]}
      </span>
    )
  }

  const getWorkingHoursStatus = (current, scheduled) => {
    if (scheduled === 0) return <span className="text-gray-500">-</span>
    const percentage = (current / scheduled) * 100
    if (percentage < 90) {
      return <span className="text-orange-600 flex items-center gap-1">
        <AlertCircle className="w-4 h-4" />
        不足
      </span>
    } else if (percentage > 110) {
      return <span className="text-red-600 flex items-center gap-1">
        <AlertCircle className="w-4 h-4" />
        超過
      </span>
    }
    return <span className="text-green-600">正常</span>
  }

  const handleEdit = (engineer) => {
    setSelectedEngineer(engineer)
    setShowEditModal(true)
  }

  const handleSaveEdit = () => {
    // In real app, this would call API to update
    alert(`${selectedEngineer.name} の情報を更新しました`)
    setShowEditModal(false)
    setSelectedEngineer(null)
  }

  const handleAdd = () => {
    // In real app, this would call API to create
    alert('新規稼働者を登録しました')
    setShowAddModal(false)
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">稼働者管理</h1>
        <button 
          onClick={() => setShowAddModal(true)}
          className="btn-primary flex items-center gap-2"
        >
          <UserPlus className="w-5 h-5" />
          新規登録
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="card bg-blue-50 border border-blue-200">
          <p className="text-sm text-blue-700 mb-1">総稼働者数</p>
          <p className="text-3xl font-bold text-blue-900">{mockEngineers.length}</p>
        </div>
        <div className="card bg-green-50 border border-green-200">
          <p className="text-sm text-green-700 mb-1">稼働中</p>
          <p className="text-3xl font-bold text-green-900">
            {mockEngineers.filter(e => e.status === 'active').length}
          </p>
        </div>
        <div className="card bg-yellow-50 border border-yellow-200">
          <p className="text-sm text-yellow-700 mb-1">アラート</p>
          <p className="text-3xl font-bold text-yellow-900">
            {mockEngineers.filter(e => {
              if (e.scheduledHours === 0) return false
              const percentage = (e.currentMonthHours / e.scheduledHours) * 100
              return percentage < 90 || percentage > 110
            }).length}
          </p>
        </div>
        <div className="card bg-purple-50 border border-purple-200">
          <p className="text-sm text-purple-700 mb-1">平均稼働率</p>
          <p className="text-3xl font-bold text-purple-900">
            {(() => {
              const activeEngineers = mockEngineers.filter(e => e.status === 'active' && e.scheduledHours > 0)
              const avgPercentage = activeEngineers.reduce((sum, e) => 
                sum + (e.currentMonthHours / e.scheduledHours) * 100, 0
              ) / activeEngineers.length
              return Math.round(avgPercentage)
            })()}%
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="card mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="名前、ID、プロジェクト名で検索..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-gray-600" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">全ステータス</option>
              <option value="active">稼働中</option>
              <option value="inactive">非稼働</option>
              <option value="on_leave">休暇中</option>
            </select>
          </div>
        </div>
      </div>

      {/* Engineers Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  稼働者ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  名前
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  現在のプロジェクト
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  クライアント
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  今月稼働時間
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
              {filteredEngineers.map((engineer) => (
                <tr key={engineer.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {engineer.engineerId}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center text-white font-semibold">
                        {engineer.name.charAt(0)}
                      </div>
                      <div className="ml-3">
                        <p className="text-sm font-medium text-gray-900">{engineer.name}</p>
                        <p className="text-xs text-gray-500">{engineer.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-gray-900">{engineer.currentProject}</p>
                    <p className="text-xs text-gray-500">{engineer.workLocation}</p>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {engineer.currentClient}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm">
                      <p className="font-medium text-gray-900">
                        {engineer.currentMonthHours}h / {engineer.scheduledHours}h
                      </p>
                      <p className="text-xs flex items-center gap-1">
                        {getWorkingHoursStatus(engineer.currentMonthHours, engineer.scheduledHours)}
                      </p>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(engineer.status)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => navigate(`/dashboard/engineers/${engineer.id}`)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="詳細"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleEdit(engineer)}
                        className="p-2 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
                        title="編集"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredEngineers.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">該当する稼働者が見つかりません</p>
          </div>
        )}
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
              <h2 className="text-xl font-bold">新規稼働者登録</h2>
              <button onClick={() => setShowAddModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">稼働者ID *</label>
                  <input type="text" className="input-field" placeholder="ENG-XXX" />
                </div>
                <div>
                  <label className="label">氏名 *</label>
                  <input type="text" className="input-field" placeholder="山田太郎" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">メールアドレス *</label>
                  <input type="email" className="input-field" placeholder="yamada@example.com" />
                </div>
                <div>
                  <label className="label">電話番号</label>
                  <input type="tel" className="input-field" placeholder="090-1234-5678" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">契約形態 *</label>
                  <select className="input-field">
                    <option>SES</option>
                    <option>派遣</option>
                    <option>準委任</option>
                  </select>
                </div>
                <div>
                  <label className="label">月額単価 *</label>
                  <input type="number" className="input-field" placeholder="800000" />
                </div>
              </div>
              <div>
                <label className="label">スキル</label>
                <input type="text" className="input-field" placeholder="React, Node.js, Python (カンマ区切り)" />
              </div>
              <div>
                <label className="label">勤務形態</label>
                <select className="input-field">
                  <option>客先常駐</option>
                  <option>リモート</option>
                  <option>ハイブリッド</option>
                </select>
              </div>
            </div>
            <div className="sticky bottom-0 bg-gray-50 px-6 py-4 flex justify-end gap-3">
              <button onClick={() => setShowAddModal(false)} className="btn-secondary">
                キャンセル
              </button>
              <button onClick={handleAdd} className="btn-primary">
                登録
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {showEditModal && selectedEngineer && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
              <h2 className="text-xl font-bold">稼働者情報編集</h2>
              <button onClick={() => setShowEditModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">稼働者ID</label>
                  <input type="text" className="input-field bg-gray-100" value={selectedEngineer.engineerId} readOnly />
                </div>
                <div>
                  <label className="label">氏名 *</label>
                  <input 
                    type="text" 
                    className="input-field" 
                    defaultValue={selectedEngineer.name}
                    onChange={(e) => setSelectedEngineer({...selectedEngineer, name: e.target.value})}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">メールアドレス *</label>
                  <input 
                    type="email" 
                    className="input-field" 
                    defaultValue={selectedEngineer.email}
                    onChange={(e) => setSelectedEngineer({...selectedEngineer, email: e.target.value})}
                  />
                </div>
                <div>
                  <label className="label">電話番号</label>
                  <input 
                    type="tel" 
                    className="input-field" 
                    defaultValue={selectedEngineer.phone}
                    onChange={(e) => setSelectedEngineer({...selectedEngineer, phone: e.target.value})}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">ステータス *</label>
                  <select 
                    className="input-field"
                    defaultValue={selectedEngineer.status}
                    onChange={(e) => setSelectedEngineer({...selectedEngineer, status: e.target.value})}
                  >
                    <option value="active">稼働中</option>
                    <option value="on_leave">休暇中</option>
                    <option value="inactive">非稼働</option>
                  </select>
                </div>
                <div>
                  <label className="label">月額単価 *</label>
                  <input 
                    type="number" 
                    className="input-field" 
                    defaultValue={selectedEngineer.monthlyRate}
                    onChange={(e) => setSelectedEngineer({...selectedEngineer, monthlyRate: parseInt(e.target.value)})}
                  />
                </div>
              </div>
              <div>
                <label className="label">現在のプロジェクト</label>
                <input 
                  type="text" 
                  className="input-field" 
                  defaultValue={selectedEngineer.currentProject}
                  onChange={(e) => setSelectedEngineer({...selectedEngineer, currentProject: e.target.value})}
                />
              </div>
              <div>
                <label className="label">クライアント</label>
                <input 
                  type="text" 
                  className="input-field" 
                  defaultValue={selectedEngineer.currentClient}
                  onChange={(e) => setSelectedEngineer({...selectedEngineer, currentClient: e.target.value})}
                />
              </div>
              <div>
                <label className="label">勤務形態</label>
                <select 
                  className="input-field"
                  defaultValue={selectedEngineer.workLocation}
                  onChange={(e) => setSelectedEngineer({...selectedEngineer, workLocation: e.target.value})}
                >
                  <option>客先常駐</option>
                  <option>リモート</option>
                  <option>ハイブリッド</option>
                </select>
              </div>
            </div>
            <div className="sticky bottom-0 bg-gray-50 px-6 py-4 flex justify-end gap-3">
              <button onClick={() => setShowEditModal(false)} className="btn-secondary">
                キャンセル
              </button>
              <button onClick={handleSaveEdit} className="btn-primary">
                保存
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Engineers
