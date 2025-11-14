import { useState } from 'react'
import { Calendar as CalendarIcon, Clock, Save, AlertCircle } from 'lucide-react'

function EngineerAttendance() {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])
  const [checkInTime, setCheckInTime] = useState('')
  const [checkOutTime, setCheckOutTime] = useState('')
  const [breakTime, setBreakTime] = useState(60)
  const [workContent, setWorkContent] = useState('')

  // Mock recent attendance data
  const [recentEntries, setRecentEntries] = useState([
    { date: '2024-11-14', checkIn: '09:00', checkOut: '18:30', break: 60, hours: 8.5, content: 'データベース設計レビュー、API実装' },
    { date: '2024-11-13', checkIn: '09:00', checkOut: '18:00', break: 60, hours: 8.0, content: 'API設計・レビュー' },
    { date: '2024-11-12', checkIn: '09:15', checkOut: '18:15', break: 60, hours: 8.0, content: 'フロントエンド実装' }
  ])

  const calculateWorkHours = () => {
    if (!checkInTime || !checkOutTime) return 0
    
    const [inHour, inMin] = checkInTime.split(':').map(Number)
    const [outHour, outMin] = checkOutTime.split(':').map(Number)
    
    const inMinutes = inHour * 60 + inMin
    const outMinutes = outHour * 60 + outMin
    const workMinutes = outMinutes - inMinutes - breakTime
    
    return Math.max(0, workMinutes / 60)
  }

  const workHours = calculateWorkHours()

  const handleQuickCheckIn = () => {
    const now = new Date()
    const time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
    setCheckInTime(time)
    alert(`${time} に出勤打刻しました`)
  }

  const handleQuickCheckOut = () => {
    const now = new Date()
    const time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
    setCheckOutTime(time)
    alert(`${time} に退勤打刻しました`)
  }

  const handleSave = () => {
    if (!checkInTime || !checkOutTime) {
      alert('出勤時刻と退勤時刻を入力してください')
      return
    }

    const newEntry = {
      date: selectedDate,
      checkIn: checkInTime,
      checkOut: checkOutTime,
      break: breakTime,
      hours: workHours,
      content: workContent
    }

    setRecentEntries([newEntry, ...recentEntries])
    
    // Reset form
    setCheckInTime('')
    setCheckOutTime('')
    setBreakTime(60)
    setWorkContent('')
    
    alert('勤怠情報を保存しました')
  }

  const thisMonthHours = recentEntries.reduce((sum, entry) => sum + entry.hours, 0)

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">勤怠入力</h1>

      {/* Instructions */}
      <div className="card mb-6 bg-blue-50 border border-blue-200">
        <div className="flex items-start gap-3">
          <AlertCircle className="w-6 h-6 text-blue-600 mt-1" />
          <div>
            <h3 className="font-bold text-blue-900 mb-2">勤怠入力について</h3>
            <ul className="text-sm text-blue-700 space-y-1 list-disc list-inside">
              <li>出勤・退勤時刻を正確に入力してください</li>
              <li>休憩時間は分単位で入力します（デフォルト60分）</li>
              <li>当日の作業内容を簡潔に記載してください</li>
              <li>入力内容は管理者が確認します</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Input Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Quick Check In/Out */}
          <div className="card">
            <h2 className="text-lg font-bold mb-4">クイック打刻</h2>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={handleQuickCheckIn}
                className="btn-primary bg-green-600 hover:bg-green-700 py-4 text-lg flex items-center justify-center gap-2"
              >
                <Clock className="w-6 h-6" />
                出勤打刻
              </button>
              <button
                onClick={handleQuickCheckOut}
                className="btn-primary bg-blue-600 hover:bg-blue-700 py-4 text-lg flex items-center justify-center gap-2"
              >
                <Clock className="w-6 h-6" />
                退勤打刻
              </button>
            </div>
          </div>

          {/* Manual Entry */}
          <div className="card">
            <h2 className="text-lg font-bold mb-4">勤怠入力</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  日付 <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="input-field"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    出勤時刻 <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="time"
                    value={checkInTime}
                    onChange={(e) => setCheckInTime(e.target.value)}
                    className="input-field"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    退勤時刻 <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="time"
                    value={checkOutTime}
                    onChange={(e) => setCheckOutTime(e.target.value)}
                    className="input-field"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  休憩時間（分）
                </label>
                <input
                  type="number"
                  value={breakTime}
                  onChange={(e) => setBreakTime(parseInt(e.target.value) || 0)}
                  className="input-field"
                  min="0"
                  step="15"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  稼働時間
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="text"
                    value={`${workHours.toFixed(1)} 時間`}
                    className="input-field bg-gray-100"
                    readOnly
                  />
                  {workHours > 8 && (
                    <span className="text-sm text-orange-600 font-medium">
                      残業: {(workHours - 8).toFixed(1)}h
                    </span>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  作業内容 <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={workContent}
                  onChange={(e) => setWorkContent(e.target.value)}
                  className="input-field"
                  rows="4"
                  placeholder="本日の作業内容を記載してください"
                  required
                />
              </div>

              <button
                onClick={handleSave}
                className="btn-primary w-full flex items-center justify-center gap-2"
              >
                <Save className="w-5 h-5" />
                保存
              </button>
            </div>
          </div>

          {/* Recent Entries */}
          <div className="card">
            <h2 className="text-lg font-bold mb-4">最近の勤怠記録</h2>
            <div className="space-y-3">
              {recentEntries.map((entry, index) => (
                <div key={index} className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold">{entry.date}</span>
                    <span className="text-sm font-medium text-primary-600">{entry.hours}h</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-sm text-gray-600 mb-2">
                    <div>
                      <span className="text-xs text-gray-500">出勤</span>
                      <p className="font-medium">{entry.checkIn}</p>
                    </div>
                    <div>
                      <span className="text-xs text-gray-500">退勤</span>
                      <p className="font-medium">{entry.checkOut}</p>
                    </div>
                    <div>
                      <span className="text-xs text-gray-500">休憩</span>
                      <p className="font-medium">{entry.break}分</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-700">{entry.content}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Summary */}
        <div>
          <div className="card sticky top-6">
            <h2 className="text-lg font-bold mb-4">今月の勤怠サマリー</h2>

            <div className="space-y-4">
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-blue-700 mb-1">総稼働時間</p>
                <p className="text-3xl font-bold text-blue-900">{thisMonthHours.toFixed(1)}h</p>
              </div>

              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">勤務日数</p>
                <p className="text-2xl font-bold text-gray-900">{recentEntries.length}日</p>
              </div>

              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">平均稼働時間</p>
                <p className="text-2xl font-bold text-gray-900">
                  {recentEntries.length > 0 ? (thisMonthHours / recentEntries.length).toFixed(1) : 0}h
                </p>
              </div>

              <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                <p className="text-sm text-purple-700 mb-1">今月の残業</p>
                <p className="text-2xl font-bold text-purple-900">
                  {Math.max(0, thisMonthHours - (recentEntries.length * 8)).toFixed(1)}h
                </p>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <CalendarIcon className="w-4 h-4" />
                <span>2024年11月</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EngineerAttendance
