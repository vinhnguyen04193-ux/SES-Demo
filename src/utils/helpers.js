// Helper functions to work with mock data

// Get notifications by user
export const getNotificationsByUser = (userId, userRole) => {
  const { mockNotifications } = require('./mockData')
  return mockNotifications.filter(n => n.userId === userId && n.userRole === userRole)
}

// Get unread notification count
export const getUnreadCount = (userId, userRole) => {
  const notifications = getNotificationsByUser(userId, userRole)
  return notifications.filter(n => !n.read).length
}

// Get work reports by engineer
export const getWorkReportsByEngineer = (engineerId) => {
  const { mockWorkReports } = require('./mockData')
  return mockWorkReports.filter(wr => wr.engineerId === engineerId)
}

// Get work reports by client
export const getWorkReportsByClient = (clientId) => {
  const { mockWorkReports } = require('./mockData')
  return mockWorkReports.filter(wr => wr.clientId === clientId)
}

// Get work instructions by engineer
export const getWorkInstructionsByEngineer = (engineerId) => {
  const { mockWorkInstructions } = require('./mockData')
  return mockWorkInstructions.filter(wi => wi.engineerId === engineerId)
}

// Get work instructions by client
export const getWorkInstructionsByClient = (clientId) => {
  const { mockWorkInstructions } = require('./mockData')
  return mockWorkInstructions.filter(wi => wi.clientId === clientId)
}

// Get contracts by engineer
export const getContractsByEngineer = (engineerId) => {
  const { mockContracts } = require('./mockData')
  return mockContracts.filter(c => c.engineerId === engineerId || c.type === 'basic')
}

// Get contracts by client
export const getContractsByClient = (clientId) => {
  const { mockContracts } = require('./mockData')
  return mockContracts.filter(c => c.clientId === clientId)
}

// Get time entries by engineer and date range
export const getTimeEntriesByEngineer = (engineerId, startDate, endDate) => {
  const { mockTimeEntries } = require('./mockData')
  return mockTimeEntries.filter(te => 
    te.engineerId === engineerId &&
    te.date >= startDate &&
    te.date <= endDate
  )
}

// Get active alerts
export const getActiveAlerts = () => {
  const { mockAlerts } = require('./mockData')
  return mockAlerts.filter(a => a.status === 'active')
}

// Get alerts by severity
export const getAlertsBySeverity = (severity) => {
  const activeAlerts = getActiveAlerts()
  return activeAlerts.filter(a => a.severity === severity)
}

// Calculate total hours for a month
export const calculateMonthlyHours = (timeEntries) => {
  return timeEntries.reduce((total, entry) => {
    if (entry.status === 'completed' && entry.totalHours) {
      return total + entry.totalHours
    }
    return total
  }, 0)
}

// Format currency
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('ja-JP', {
    style: 'currency',
    currency: 'JPY'
  }).format(amount)
}

// Format date
export const formatDate = (dateString) => {
  const date = new Date(dateString)
  return new Intl.DateTimeFormat('ja-JP', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(date)
}

// Format datetime
export const formatDateTime = (dateString) => {
  const date = new Date(dateString)
  return new Intl.DateTimeFormat('ja-JP', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  }).format(date)
}

// Get status badge color
export const getStatusColor = (status) => {
  const colors = {
    // Work Report/Instruction statuses
    draft: 'bg-gray-100 text-gray-800',
    pending_manager: 'bg-yellow-100 text-yellow-800',
    pending_client: 'bg-yellow-100 text-yellow-800',
    pending_approval: 'bg-yellow-100 text-yellow-800',
    submitted: 'bg-blue-100 text-blue-800',
    approved: 'bg-green-100 text-green-800',
    rejected: 'bg-red-100 text-red-800',
    
    // Contract statuses
    active: 'bg-green-100 text-green-800',
    pending: 'bg-yellow-100 text-yellow-800',
    expired: 'bg-gray-100 text-gray-800',
    terminated: 'bg-red-100 text-red-800',
    
    // Alert severities
    info: 'bg-blue-100 text-blue-800',
    warning: 'bg-yellow-100 text-yellow-800',
    error: 'bg-red-100 text-red-800',
    
    // Engineer statuses
    on_leave: 'bg-gray-100 text-gray-800',
    inactive: 'bg-gray-100 text-gray-800'
  }
  
  return colors[status] || 'bg-gray-100 text-gray-800'
}

// Get status label in Japanese
export const getStatusLabel = (status) => {
  const labels = {
    draft: '下書き',
    pending_manager: '上長承認待ち',
    pending_client: 'クライアント承認待ち',
    pending_approval: '承認待ち',
    submitted: '提出済み',
    approved: '承認済み',
    rejected: '差戻し',
    active: '有効',
    pending: '保留中',
    expired: '期限切れ',
    terminated: '終了',
    info: '情報',
    warning: '警告',
    error: 'エラー',
    working: '作業中',
    completed: '完了',
    not_started: '未開始',
    on_leave: '休暇中',
    inactive: '非稼働'
  }
  
  return labels[status] || status
}
