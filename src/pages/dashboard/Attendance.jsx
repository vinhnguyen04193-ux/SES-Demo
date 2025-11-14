import { useState } from 'react'
import { mockEngineers, mockTimeEntries } from '../../data/mockData'
import { Calendar as CalendarIcon, Clock, AlertCircle, CheckCircle, Send, Filter } from 'lucide-react'

function Attendance() {
  const [selectedMonth, setSelectedMonth] = useState('2024-11')
  const [selectedEngineer, setSelectedEngineer] = useState('all')

  // Group time entries by engineer
  const attendanceData = mockEngineers.map(engineer => {
    const entries = mockTimeEntries.filter(te => te.engineerId === engineer.id)
    const totalHours = entries.reduce((sum, entry) => sum + (entry.totalHours || 0), 0)
    const workDays = entries.filter(e => e.status === 'completed').length
    const missingDays = 3 // Mock data - should calculate based on business days
    
    return {
      ...engineer,
      entries,
      totalHours,
      workDays,
      missingDays,
      inputStatus: missingDays > 0 ? 'incomplete' : 'complete'
    }
  })

  const filteredData = selectedEngineer === 'all' 
    ? attendanceData 
    : attendanceData.filter(e => e.id === parseInt(selectedEngineer))

  const getStatusBadge = (status) => {
    if (status === 'complete') {
      return (
        <span className="flex items-center gap-1 px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
          <CheckCircle className="w-3 h-3" />
          完了
        </span>
      )
    }
    return (
      <span className="flex items-center gap-1 px-3 py-1 bg-red-100 text-red-800 rounded-full text-xs font-medium">
        <AlertCircle className="w-3 h-3" />
        未完了
      </span>
    )
  }

  const sendReminder = (engineerId) => {
    alert(`${mockEngineers.find(e => e.id === engineerId)?.name} さんにリマインダーを送信しました`)
  }

  return (
    <div>
      {/* Header */}
      <h1 className="text-3xl font-bold mb-6">勤怠管理</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="card bg-blue-50 border border-blue-200">
          <p className="text-sm text-blue-700 mb-1">総稼働者数</p>
          <p className="text-3xl font-bold text-blue-900">{attendanceData.length}</p>
        </div>
        <div className="card bg-green-50 border border-green-200">
          <p className="text-sm text-green-700 mb-1">入力完了</p>
          <p className="text-3xl font-bold text-green-900">
            {attendanceData.filter(e => e.inputStatus === 'complete').length}
          </p>
        </div>
        <div className="card bg-red-50 border border-red-200">
          <p className="text-sm text-red-700 mb-1">未入力</p>
          <p className="text-3xl font-bold text-red-900">
            {attendanceData.filter(e => e.inputStatus === 'incomplete').length}
          </p>
        </div>
        <div className="card bg-purple-50 border border-purple-200">
          <p className="text-sm text-purple-700 mb-1">平均稼働時間</p>
          <p className="text-3xl font-bold text-purple-900">
            {Math.round(attendanceData.reduce((sum, e) => sum + e.currentMonthHours, 0) / attendanceData.length)}h
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="card mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Month Selector */}
          <div className="flex items-center gap-2">
            <CalendarIcon className="w-5 h-5 text-gray-600" />
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="2024-09">2024年9月</option>
              <option value="2024-10">2024年10月</option>
              <option value="2024-11">2024年11月</option>
            </select>
          </div>

          {/* Engineer Filter */}
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-gray-600" />
            <select
              value={selectedEngineer}
              onChange={(e) => setSelectedEngineer(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">全稼働者</option>
              {mockEngineers.map(engineer => (
                <option key={engineer.id} value={engineer.id}>
                  {engineer.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Attendance Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  稼働者
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  勤務日数
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  総稼働時間
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  予定時間
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  差異
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  未入力日数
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
              {filteredData.map((data) => {
                const difference = data.currentMonthHours - data.scheduledHours
                return (
                  <tr key={data.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center text-white font-semibold">
                          {data.name.charAt(0)}
                        </div>
                        <div className="ml-3">
                          <p className="text-sm font-medium text-gray-900">{data.name}</p>
                          <p className="text-xs text-gray-500">{data.engineerId}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {data.workDays}日
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <p className="text-sm font-bold text-gray-900">{data.currentMonthHours}h</p>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {data.scheduledHours}h
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`text-sm font-medium ${
                        difference > 0 ? 'text-red-600' : 
                        difference < 0 ? 'text-orange-600' : 
                        'text-green-600'
                      }`}>
                        {difference > 0 ? '+' : ''}{difference}h
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {data.missingDays > 0 ? (
                        <span className="text-sm font-medium text-red-600">
                          {data.missingDays}日
                        </span>
                      ) : (
                        <span className="text-sm text-gray-500">-</span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getStatusBadge(data.inputStatus)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {data.inputStatus === 'incomplete' && (
                        <button
                          onClick={() => sendReminder(data.id)}
                          className="flex items-center gap-1 px-3 py-1 text-sm text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        >
                          <Send className="w-4 h-4" />
                          リマインダー
                        </button>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Alert Summary */}
      {filteredData.some(e => e.inputStatus === 'incomplete') && (
        <div className="card mt-6 bg-red-50 border border-red-200">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-6 h-6 text-red-600 mt-1" />
            <div>
              <h3 className="font-bold text-red-900 mb-2">勤怠入力の遅延</h3>
              <p className="text-sm text-red-700 mb-3">
                {filteredData.filter(e => e.inputStatus === 'incomplete').length}名の稼働者が勤怠入力を完了していません。
                締切までに入力を完了するよう、リマインダーを送信してください。
              </p>
              <button className="btn-primary bg-red-600 hover:bg-red-700 flex items-center gap-2">
                <Send className="w-4 h-4" />
                全員にリマインダーを送信
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Monthly Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        <div className="card">
          <h3 className="font-bold mb-3 flex items-center gap-2">
            <Clock className="w-5 h-5 text-blue-600" />
            総稼働時間
          </h3>
          <p className="text-3xl font-bold text-blue-900">
            {filteredData.reduce((sum, e) => sum + e.currentMonthHours, 0)}h
          </p>
          <p className="text-sm text-gray-600 mt-1">
            予定: {filteredData.reduce((sum, e) => sum + e.scheduledHours, 0)}h
          </p>
        </div>

        <div className="card">
          <h3 className="font-bold mb-3 flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-orange-600" />
            残業時間
          </h3>
          <p className="text-3xl font-bold text-orange-900">
            {filteredData.reduce((sum, e) => Math.max(0, e.currentMonthHours - e.scheduledHours), 0)}h
          </p>
          <p className="text-sm text-gray-600 mt-1">超過分</p>
        </div>

        <div className="card">
          <h3 className="font-bold mb-3 flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-green-600" />
            入力完了率
          </h3>
          <p className="text-3xl font-bold text-green-900">
            {Math.round((filteredData.filter(e => e.inputStatus === 'complete').length / filteredData.length) * 100)}%
          </p>
          <p className="text-sm text-gray-600 mt-1">
            {filteredData.filter(e => e.inputStatus === 'complete').length} / {filteredData.length} 名
          </p>
        </div>
      </div>
    </div>
  )
}

export default Attendance
