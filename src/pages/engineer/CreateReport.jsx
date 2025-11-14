import { useState } from 'react'
import { mockWorkInstructions } from '../../data/mockData'
import { 
  Save, Send, Calendar, Plus, Trash2, AlertCircle
} from 'lucide-react'

function CreateReport() {
  const [selectedMonth, setSelectedMonth] = useState('2024-11')
  const [selectedInstruction, setSelectedInstruction] = useState('')
  const [dailyEntries, setDailyEntries] = useState([])
  const [expenses, setExpenses] = useState(0)
  const [remarks, setRemarks] = useState('')

  // Simulating current user is 山田太郎 (engineerId: 3)
  const myInstructions = mockWorkInstructions.filter(i => i.engineerId === 3 && i.status === 'approved')

  const handleAddDailyEntry = () => {
    setDailyEntries([
      ...dailyEntries,
      {
        id: Date.now(),
        date: '',
        startTime: '09:00',
        endTime: '18:00',
        breakTime: 60,
        workContent: '',
        hours: 8
      }
    ])
  }

  const handleUpdateEntry = (id, field, value) => {
    setDailyEntries(dailyEntries.map(entry => {
      if (entry.id === id) {
        const updated = { ...entry, [field]: value }
        
        // Auto-calculate hours if time changes
        if (field === 'startTime' || field === 'endTime' || field === 'breakTime') {
          const start = updated.startTime.split(':').map(Number)
          const end = updated.endTime.split(':').map(Number)
          const startMinutes = start[0] * 60 + start[1]
          const endMinutes = end[0] * 60 + end[1]
          const workMinutes = endMinutes - startMinutes - updated.breakTime
          updated.hours = Math.max(0, workMinutes / 60)
        }
        
        return updated
      }
      return entry
    }))
  }

  const handleDeleteEntry = (id) => {
    setDailyEntries(dailyEntries.filter(entry => entry.id !== id))
  }

  const handleSaveDraft = () => {
    alert('下書きとして保存しました')
  }

  const handleSubmit = () => {
    if (!selectedInstruction) {
      alert('作業指示書を選択してください')
      return
    }
    if (dailyEntries.length === 0) {
      alert('日別作業報告を入力してください')
      return
    }
    
    if (confirm('作業報告書を提出しますか？')) {
      alert('作業報告書を提出しました')
      // Reset form
      setDailyEntries([])
      setExpenses(0)
      setRemarks('')
    }
  }

  const totalHours = dailyEntries.reduce((sum, entry) => sum + (entry.hours || 0), 0)
  const selectedInstructionData = myInstructions.find(i => i.id === selectedInstruction)

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">作業報告書作成</h1>

      {/* Instructions */}
      <div className="card mb-6 bg-blue-50 border border-blue-200">
        <div className="flex items-start gap-3">
          <AlertCircle className="w-6 h-6 text-blue-600 mt-1" />
          <div>
            <h3 className="font-bold text-blue-900 mb-2">作業報告書の作成方法</h3>
            <ul className="text-sm text-blue-700 space-y-1 list-disc list-inside">
              <li>対象月と作業指示書を選択してください</li>
              <li>日別の作業内容と時間を入力してください</li>
              <li>交通費などの立替精算がある場合は金額を入力してください</li>
              <li>下書き保存後、提出すると管理者とクライアントに通知されます</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Info */}
          <div className="card">
            <h2 className="text-lg font-bold mb-4">基本情報</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  対象月 <span className="text-red-500">*</span>
                </label>
                <input
                  type="month"
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(e.target.value)}
                  className="input-field"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  作業指示書 <span className="text-red-500">*</span>
                </label>
                <select
                  value={selectedInstruction}
                  onChange={(e) => setSelectedInstruction(e.target.value)}
                  className="input-field"
                  required
                >
                  <option value="">選択してください</option>
                  {myInstructions.map(inst => (
                    <option key={inst.id} value={inst.id}>
                      {inst.id} - {inst.projectName}
                    </option>
                  ))}
                </select>
              </div>

              {selectedInstructionData && (
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600">プロジェクト: <strong>{selectedInstructionData.projectName}</strong></p>
                  <p className="text-sm text-gray-600">クライアント: <strong>{selectedInstructionData.clientName}</strong></p>
                  <p className="text-sm text-gray-600">月間予定時間: <strong>{selectedInstructionData.scheduledHours}時間</strong></p>
                </div>
              )}
            </div>
          </div>

          {/* Daily Entries */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold">日別作業報告</h2>
              <button
                onClick={handleAddDailyEntry}
                className="btn-primary text-sm py-2 px-4 flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                追加
              </button>
            </div>

            {dailyEntries.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <Calendar className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                <p>日別作業報告を追加してください</p>
              </div>
            ) : (
              <div className="space-y-4">
                {dailyEntries.map((entry, index) => (
                  <div key={entry.id} className="p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-bold text-gray-700">#{index + 1}</span>
                      <button
                        onClick={() => handleDeleteEntry(entry.id)}
                        className="text-red-600 hover:bg-red-50 p-2 rounded-lg"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">日付</label>
                        <input
                          type="date"
                          value={entry.date}
                          onChange={(e) => handleUpdateEntry(entry.id, 'date', e.target.value)}
                          className="input-field"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">開始時刻</label>
                        <input
                          type="time"
                          value={entry.startTime}
                          onChange={(e) => handleUpdateEntry(entry.id, 'startTime', e.target.value)}
                          className="input-field"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">終了時刻</label>
                        <input
                          type="time"
                          value={entry.endTime}
                          onChange={(e) => handleUpdateEntry(entry.id, 'endTime', e.target.value)}
                          className="input-field"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">休憩時間（分）</label>
                        <input
                          type="number"
                          value={entry.breakTime}
                          onChange={(e) => handleUpdateEntry(entry.id, 'breakTime', parseInt(e.target.value))}
                          className="input-field"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">稼働時間</label>
                        <input
                          type="number"
                          step="0.5"
                          value={entry.hours}
                          className="input-field bg-gray-100"
                          readOnly
                        />
                      </div>

                      <div className="col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">作業内容</label>
                        <textarea
                          value={entry.workContent}
                          onChange={(e) => handleUpdateEntry(entry.id, 'workContent', e.target.value)}
                          className="input-field"
                          rows="2"
                          placeholder="具体的な作業内容を記載してください"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Additional Info */}
          <div className="card">
            <h2 className="text-lg font-bold mb-4">追加情報</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">立替精算（円）</label>
                <input
                  type="number"
                  value={expenses}
                  onChange={(e) => setExpenses(parseInt(e.target.value) || 0)}
                  className="input-field"
                  placeholder="0"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">備考</label>
                <textarea
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                  className="input-field"
                  rows="4"
                  placeholder="その他特記事項があれば記載してください"
                />
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button
              onClick={handleSaveDraft}
              className="btn-secondary flex items-center gap-2"
            >
              <Save className="w-5 h-5" />
              下書き保存
            </button>
            <button
              onClick={handleSubmit}
              className="btn-primary flex-1 flex items-center justify-center gap-2"
            >
              <Send className="w-5 h-5" />
              提出
            </button>
          </div>
        </div>

        {/* Right: Summary */}
        <div>
          <div className="card sticky top-6">
            <h2 className="text-lg font-bold mb-4">サマリー</h2>

            <div className="space-y-4">
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-blue-700 mb-1">総稼働時間</p>
                <p className="text-3xl font-bold text-blue-900">{totalHours.toFixed(1)}h</p>
              </div>

              {selectedInstructionData && (
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">月間予定時間</p>
                  <p className="text-2xl font-bold text-gray-900">{selectedInstructionData.scheduledHours}h</p>
                  
                  <div className="mt-3 pt-3 border-t border-gray-200">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">差分</span>
                      <span className={`font-bold ${
                        totalHours > selectedInstructionData.scheduledHours 
                          ? 'text-red-600' 
                          : totalHours < selectedInstructionData.scheduledHours 
                          ? 'text-orange-600' 
                          : 'text-green-600'
                      }`}>
                        {totalHours > selectedInstructionData.scheduledHours ? '+' : ''}
                        {(totalHours - selectedInstructionData.scheduledHours).toFixed(1)}h
                      </span>
                    </div>
                  </div>
                </div>
              )}

              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">勤務日数</p>
                <p className="text-2xl font-bold text-gray-900">{dailyEntries.length}日</p>
              </div>

              {expenses > 0 && (
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-sm text-green-700 mb-1">立替精算</p>
                  <p className="text-2xl font-bold text-green-900">¥{expenses.toLocaleString()}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CreateReport
