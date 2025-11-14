import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { mockEngineers, mockTimeEntries, mockWorkReports } from '../../data/mockData'
import { 
  ArrowLeft, Mail, Phone, Calendar, MapPin, Briefcase, 
  Clock, TrendingUp, FileText, Award, Edit, Save, X 
} from 'lucide-react'
import { formatDate, formatCurrency } from '../../utils/helpers'

function EngineerDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [isEditing, setIsEditing] = useState(false)
  const [endReason, setEndReason] = useState('')
  
  const engineer = mockEngineers.find(e => e.id === parseInt(id))
  const timeEntries = mockTimeEntries.filter(te => te.engineerId === parseInt(id))
  const workReports = mockWorkReports.filter(wr => wr.engineerId === parseInt(id))

  if (!engineer) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">稼働者が見つかりません</p>
        <button onClick={() => navigate('/dashboard/engineers')} className="mt-4 btn-primary">
          一覧に戻る
        </button>
      </div>
    )
  }

  const workingHoursPercentage = Math.round((engineer.currentMonthHours / engineer.scheduledHours) * 100)

  return (
    <div>
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={() => navigate('/dashboard/engineers')}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-3xl font-bold">稼働者詳細</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Profile */}
        <div className="lg:col-span-1 space-y-6">
          {/* Profile Card */}
          <div className="card">
            <div className="text-center mb-6">
              <div className="w-24 h-24 bg-primary-600 rounded-full flex items-center justify-center text-white text-3xl font-bold mx-auto mb-4">
                {engineer.name.charAt(0)}
              </div>
              <h2 className="text-2xl font-bold mb-1">{engineer.name}</h2>
              <p className="text-gray-600">{engineer.engineerId}</p>
              <div className="mt-3">
                {engineer.status === 'active' && (
                  <span className="px-4 py-1.5 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                    稼働中
                  </span>
                )}
              </div>
            </div>

            <div className="space-y-3 border-t pt-4">
              <div className="flex items-center gap-3 text-sm">
                <Mail className="w-4 h-4 text-gray-400" />
                <span className="text-gray-600">{engineer.email}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="w-4 h-4 text-gray-400" />
                <span className="text-gray-600">{engineer.phone}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Calendar className="w-4 h-4 text-gray-400" />
                <span className="text-gray-600">入社: {formatDate(engineer.joinDate)}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="w-4 h-4 text-gray-400" />
                <span className="text-gray-600">{engineer.workLocation}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Briefcase className="w-4 h-4 text-gray-400" />
                <span className="text-gray-600">{engineer.contractType}</span>
              </div>
            </div>
          </div>

          {/* Skills Card */}
          <div className="card">
            <h3 className="font-bold mb-3 flex items-center gap-2">
              <Award className="w-5 h-5 text-primary-600" />
              スキル
            </h3>
            <div className="flex flex-wrap gap-2">
              {engineer.skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Stats Card */}
          <div className="card">
            <h3 className="font-bold mb-3">統計</h3>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-600">総プロジェクト数</p>
                <p className="text-2xl font-bold text-primary-600">{engineer.totalProjects}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">月額単価</p>
                <p className="text-2xl font-bold text-primary-600">{formatCurrency(engineer.monthlyRate)}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Current Project */}
          <div className="card">
            <h3 className="text-xl font-bold mb-4">現在のプロジェクト</h3>
            <div className="bg-gradient-to-r from-primary-50 to-blue-50 rounded-lg p-6 border border-primary-200">
              <h4 className="text-lg font-bold text-primary-900 mb-2">{engineer.currentProject}</h4>
              <p className="text-primary-700 mb-4">{engineer.currentClient}</p>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-primary-600">勤務形態</p>
                  <p className="font-medium text-primary-900">{engineer.workLocation}</p>
                </div>
                <div>
                  <p className="text-sm text-primary-600">契約形態</p>
                  <p className="font-medium text-primary-900">{engineer.contractType}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Working Hours This Month */}
          <div className="card">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Clock className="w-6 h-6 text-primary-600" />
              今月の稼働時間
            </h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-600">稼働時間</span>
                  <span className="font-bold text-lg">
                    {engineer.currentMonthHours}h / {engineer.scheduledHours}h
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-4">
                  <div
                    className={`h-4 rounded-full transition-all ${
                      workingHoursPercentage < 90 ? 'bg-orange-500' :
                      workingHoursPercentage > 110 ? 'bg-red-500' :
                      'bg-green-500'
                    }`}
                    style={{ width: `${Math.min(workingHoursPercentage, 100)}%` }}
                  ></div>
                </div>
                <p className="text-sm text-gray-600 mt-2">
                  達成率: <span className="font-bold">{workingHoursPercentage}%</span>
                </p>
              </div>

              {workingHoursPercentage < 90 && (
                <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
                  <p className="text-sm text-orange-800">
                    ⚠️ 稼働時間が予定より不足しています
                  </p>
                </div>
              )}

              {workingHoursPercentage > 110 && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-sm text-red-800">
                    ⚠️ 残業時間が規定を超過しています
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Recent Time Entries */}
          <div className="card">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-primary-600" />
              最近の勤怠記録
            </h3>
            <div className="space-y-3">
              {timeEntries.slice(0, 5).map((entry) => (
                <div key={entry.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium">{formatDate(entry.date)}</p>
                    <p className="text-sm text-gray-600">{entry.workContent}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-primary-600">
                      {entry.totalHours ? `${entry.totalHours}h` : '作業中'}
                    </p>
                    <p className="text-xs text-gray-500">
                      {entry.checkInTime} - {entry.checkOutTime || '---'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Work Reports History */}
          <div className="card">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <FileText className="w-6 h-6 text-primary-600" />
              作業報告書履歴
            </h3>
            <div className="space-y-3">
              {workReports.map((report) => (
                <div key={report.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <div>
                    <p className="font-medium">{report.month}</p>
                    <p className="text-sm text-gray-600">{report.projectName}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">{report.totalHours}h</p>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      report.status === 'approved' ? 'bg-green-100 text-green-800' :
                      report.status === 'pending_approval' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {report.status === 'approved' ? '承認済み' :
                       report.status === 'pending_approval' ? '承認待ち' :
                       '下書き'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Project End Reason */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold">現場終了理由</h3>
              {!isEditing ? (
                <button
                  onClick={() => setIsEditing(true)}
                  className="btn-secondary flex items-center gap-2"
                >
                  <Edit className="w-4 h-4" />
                  編集
                </button>
              ) : (
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      // Save logic here
                      setIsEditing(false)
                    }}
                    className="btn-primary flex items-center gap-2"
                  >
                    <Save className="w-4 h-4" />
                    保存
                  </button>
                  <button
                    onClick={() => {
                      setIsEditing(false)
                      setEndReason('')
                    }}
                    className="btn-secondary flex items-center gap-2"
                  >
                    <X className="w-4 h-4" />
                    キャンセル
                  </button>
                </div>
              )}
            </div>
            {isEditing ? (
              <textarea
                value={endReason}
                onChange={(e) => setEndReason(e.target.value)}
                placeholder="プロジェクト終了時の理由を入力してください..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                rows="4"
              />
            ) : (
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-gray-600">
                  {endReason || 'まだ記録されていません'}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default EngineerDetail