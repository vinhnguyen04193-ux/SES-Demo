// Work Instructions (作業指示書)
export const mockWorkInstructions = [
  {
    id: 'WI-2024-001',
    projectName: 'ECサイト構築プロジェクト',
    clientId: 2,
    clientName: 'サンプル商事株式会社',
    engineerId: 3,
    engineerName: '山田太郎',
    startDate: '2024-11-01',
    endDate: '2025-03-31',
    workLocation: '客先常駐',
    workContent: 'ECサイトのバックエンド開発\n- REST API設計・実装\n- データベース設計\n- テスト実施',
    workingHours: '9:00-18:00',
    scheduledHours: 160,
    unitPrice: 800000,
    overtimeRate: 1.25,
    status: 'approved', // draft, pending_manager, pending_client, approved, rejected
    createdBy: 1,
    createdAt: '2024-10-15T10:00:00',
    approvedByManager: true,
    approvedByClient: true,
    approvedAt: '2024-10-20T15:30:00',
    receivedByEngineer: true,
    receivedAt: '2024-10-21T09:00:00'
  },
  {
    id: 'WI-2024-002',
    projectName: '業務システム改修',
    clientId: 2,
    clientName: 'サンプル商事株式会社',
    engineerId: 4,
    engineerName: '佐藤花子',
    startDate: '2024-12-01',
    endDate: '2025-02-28',
    workLocation: 'リモート',
    workContent: '既存業務システムの機能改修\n- 要件定義サポート\n- 画面設計\n- フロントエンド実装',
    workingHours: '9:30-18:30',
    scheduledHours: 160,
    unitPrice: 750000,
    overtimeRate: 1.25,
    status: 'pending_client',
    createdBy: 1,
    createdAt: '2024-11-10T14:00:00',
    approvedByManager: true,
    approvedByClient: false,
    approvedAt: null,
    receivedByEngineer: false,
    receivedAt: null
  },
  {
    id: 'WI-2024-003',
    projectName: 'モバイルアプリ開発',
    clientId: 2,
    clientName: 'テスト技研株式会社',
    engineerId: 3,
    engineerName: '山田太郎',
    startDate: '2025-04-01',
    endDate: '2025-09-30',
    workLocation: 'ハイブリッド（週2日出社）',
    workContent: 'iOS/Androidアプリ開発\n- UI/UX実装\n- API連携\n- テスト・デバッグ',
    workingHours: '10:00-19:00',
    scheduledHours: 160,
    unitPrice: 850000,
    overtimeRate: 1.25,
    status: 'draft',
    createdBy: 1,
    createdAt: '2024-11-14T10:00:00',
    approvedByManager: false,
    approvedByClient: false,
    approvedAt: null,
    receivedByEngineer: false,
    receivedAt: null
  }
]

// Work Reports (作業報告書)
export const mockWorkReports = [
  {
    id: 'WR-2024-10-001',
    workInstructionId: 'WI-2024-001',
    projectName: 'ECサイト構築プロジェクト',
    engineerId: 3,
    engineerName: '山田太郎',
    clientId: 2,
    clientName: 'サンプル商事株式会社',
    month: '2024-10',
    totalHours: 162.5,
    scheduledHours: 160,
    overtimeHours: 2.5,
    undertimeHours: 0,
    workDays: 21,
    absenceDays: 0,
    status: 'approved', // draft, submitted, pending_approval, rejected, approved
    submittedAt: '2024-11-01T09:00:00',
    approvedAt: '2024-11-03T14:30:00',
    rejectedReason: null,
    expenses: 5000, // 立替精算
    remarks: '特になし',
    dailyReports: [
      { date: '2024-10-01', startTime: '09:00', endTime: '18:00', breakTime: 60, workContent: 'API設計・レビュー', hours: 8 },
      { date: '2024-10-02', startTime: '09:00', endTime: '18:00', breakTime: 60, workContent: 'データベース設計', hours: 8 },
      { date: '2024-10-03', startTime: '09:00', endTime: '19:00', breakTime: 60, workContent: 'API実装（ユーザー管理）', hours: 9 },
      // ... more daily reports
    ]
  },
  {
    id: 'WR-2024-11-001',
    workInstructionId: 'WI-2024-001',
    projectName: 'ECサイト構築プロジェクト',
    engineerId: 3,
    engineerName: '山田太郎',
    clientId: 2,
    clientName: 'サンプル商事株式会社',
    month: '2024-11',
    totalHours: 152.5,
    scheduledHours: 160,
    overtimeHours: 0,
    undertimeHours: 7.5,
    workDays: 20,
    absenceDays: 0,
    status: 'pending_approval',
    submittedAt: '2024-11-14T10:00:00',
    approvedAt: null,
    rejectedReason: null,
    expenses: 3000,
    remarks: '月末有給取得予定',
    dailyReports: [
      { date: '2024-11-01', startTime: '09:00', endTime: '18:00', breakTime: 60, workContent: '商品管理API実装', hours: 8 },
      { date: '2024-11-04', startTime: '09:00', endTime: '18:00', breakTime: 60, workContent: '注文管理API実装', hours: 8 },
      // ... more daily reports
    ]
  }
]

// Time Entries (勤怠入力)
export const mockTimeEntries = [
  {
    id: 1,
    engineerId: 3,
    date: '2024-11-14',
    checkInTime: '09:00:00',
    checkOutTime: null,
    breakTime: 60,
    workContent: 'API実装・テスト',
    status: 'working', // not_started, working, completed
    manualEntry: false
  },
  {
    id: 2,
    engineerId: 3,
    date: '2024-11-13',
    checkInTime: '09:00:00',
    checkOutTime: '18:30:00',
    breakTime: 60,
    workContent: 'データベース設計レビュー、API実装',
    status: 'completed',
    manualEntry: false,
    totalHours: 8.5
  },
  {
    id: 3,
    engineerId: 4,
    date: '2024-11-14',
    checkInTime: '09:30:00',
    checkOutTime: '18:30:00',
    breakTime: 60,
    workContent: '画面設計、モックアップ作成',
    status: 'completed',
    manualEntry: true,
    totalHours: 8.0
  }
]

// Contracts (契約)
export const mockContracts = [
  {
    id: 'CT-2024-001',
    type: 'basic', // basic: 基本契約, individual: 個別契約
    title: '基本契約書',
    clientId: 2,
    clientName: 'サンプル商事株式会社',
    contractDate: '2023-04-01',
    startDate: '2023-04-01',
    endDate: '2025-03-31',
    autoRenewal: true,
    status: 'active', // draft, active, expired, terminated
    filePath: '/contracts/basic_contract_001.pdf',
    terms: '基本的な取引条件、守秘義務、支払条件などを定める'
  },
  {
    id: 'CT-2024-002',
    type: 'individual',
    title: '個別契約書（ECサイト構築プロジェクト）',
    basicContractId: 'CT-2024-001',
    workInstructionId: 'WI-2024-001',
    clientId: 2,
    clientName: 'サンプル商事株式会社',
    engineerId: 3,
    engineerName: '山田太郎',
    contractDate: '2024-10-15',
    startDate: '2024-11-01',
    endDate: '2025-03-31',
    monthlyAmount: 800000,
    status: 'active',
    filePath: '/contracts/individual_contract_002.pdf',
    terms: 'プロジェクト固有の作業内容、報酬、期間などを定める'
  },
  {
    id: 'CT-2024-003',
    type: 'individual',
    title: '個別契約書（業務システム改修）',
    basicContractId: 'CT-2024-001',
    workInstructionId: 'WI-2024-002',
    clientId: 2,
    clientName: 'サンプル商事株式会社',
    engineerId: 4,
    engineerName: '佐藤花子',
    contractDate: '2024-11-10',
    startDate: '2024-12-01',
    endDate: '2025-02-28',
    monthlyAmount: 750000,
    status: 'pending', // 承認待ち
    filePath: null,
    terms: 'プロジェクト固有の作業内容、報酬、期間などを定める'
  }
]

// Notifications (通知)
export const mockNotifications = [
  {
    id: 1,
    userId: 3,
    userRole: 'engineer',
    type: 'work_instruction',
    title: '新しい作業指示書が届きました',
    message: '「ECサイト構築プロジェクト」の作業指示書を確認してください',
    relatedId: 'WI-2024-001',
    read: false,
    createdAt: '2024-10-21T09:00:00'
  },
  {
    id: 2,
    userId: 3,
    userRole: 'engineer',
    type: 'work_report',
    title: '作業報告書が承認されました',
    message: '10月分の作業報告書が承認されました',
    relatedId: 'WR-2024-10-001',
    read: true,
    createdAt: '2024-11-03T14:30:00'
  },
  {
    id: 3,
    userId: 3,
    userRole: 'engineer',
    type: 'alert',
    title: '勤怠入力のリマインダー',
    message: '本日の勤怠入力を忘れずに行ってください',
    relatedId: null,
    read: false,
    createdAt: '2024-11-14T17:00:00'
  },
  {
    id: 4,
    userId: 2,
    userRole: 'client',
    type: 'work_report',
    title: '作業報告書の承認依頼',
    message: '山田太郎さんから11月分の作業報告書が提出されました',
    relatedId: 'WR-2024-11-001',
    read: false,
    createdAt: '2024-11-14T10:00:00'
  },
  {
    id: 5,
    userId: 1,
    userRole: 'admin',
    type: 'alert',
    title: '残業時間超過アラート',
    message: '山田太郎さんの今月の残業時間が規定を超えています',
    relatedId: null,
    read: false,
    createdAt: '2024-11-14T08:00:00'
  }
]

// Alerts (アラート)
export const mockAlerts = [
  {
    id: 1,
    type: 'overtime', // overtime, undertime, contract_expiry, missing_timeentry
    severity: 'warning', // info, warning, error
    engineerId: 3,
    engineerName: '山田太郎',
    title: '残業時間超過',
    message: '今月の残業時間が規定（20時間）を超過しています',
    currentValue: 25.5,
    thresholdValue: 20,
    month: '2024-11',
    status: 'active', // active, resolved, ignored
    createdAt: '2024-11-13T18:00:00'
  },
  {
    id: 2,
    type: 'contract_expiry',
    severity: 'warning',
    contractId: 'CT-2024-001',
    title: '契約期限接近',
    message: 'サンプル商事株式会社との基本契約が3ヶ月後に期限を迎えます',
    expiryDate: '2025-03-31',
    daysRemaining: 90,
    status: 'active',
    createdAt: '2024-11-01T00:00:00'
  },
  {
    id: 3,
    type: 'missing_timeentry',
    severity: 'error',
    engineerId: 4,
    engineerName: '佐藤花子',
    title: '勤怠未入力',
    message: '3日間勤怠が入力されていません',
    missingDays: 3,
    status: 'active',
    createdAt: '2024-11-14T09:00:00'
  },
  {
    id: 4,
    type: 'undertime',
    severity: 'info',
    engineerId: 3,
    engineerName: '山田太郎',
    title: '稼働時間不足',
    message: '今月の稼働時間が予定より7.5時間不足しています',
    currentValue: 152.5,
    thresholdValue: 160,
    month: '2024-11',
    status: 'active',
    createdAt: '2024-11-14T08:00:00'
  }
]

// Engineers List (for Admin)
export const mockEngineers = [
  {
    id: 3,
    engineerId: 'ENG-001',
    name: '山田太郎',
    email: 'yamada@engineer.co.jp',
    phone: '090-1234-5678',
    skills: ['React', 'Node.js', 'Python', 'AWS'],
    currentProject: 'ECサイト構築プロジェクト',
    currentClient: 'サンプル商事株式会社',
    status: 'active', // active, inactive, on_leave
    joinDate: '2022-04-01',
    contractType: 'SES',
    monthlyRate: 800000,
    workLocation: '客先常駐',
    totalProjects: 5,
    currentMonthHours: 152.5,
    scheduledHours: 160
  },
  {
    id: 4,
    engineerId: 'ENG-002',
    name: '佐藤花子',
    email: 'sato@engineer.co.jp',
    phone: '090-2345-6789',
    skills: ['Vue.js', 'TypeScript', 'PHP', 'MySQL'],
    currentProject: '業務システム改修',
    currentClient: 'サンプル商事株式会社',
    status: 'active',
    joinDate: '2023-01-15',
    contractType: 'SES',
    monthlyRate: 750000,
    workLocation: 'リモート',
    totalProjects: 3,
    currentMonthHours: 168.0,
    scheduledHours: 160
  },
  {
    id: 5,
    engineerId: 'ENG-003',
    name: '鈴木一郎',
    email: 'suzuki@engineer.co.jp',
    phone: '090-3456-7890',
    skills: ['Java', 'Spring Boot', 'Oracle', 'Docker'],
    currentProject: 'システム開発プロジェクト',
    currentClient: 'デモ銀行',
    status: 'active',
    joinDate: '2021-06-01',
    contractType: 'SES',
    monthlyRate: 850000,
    workLocation: '客先常駐',
    totalProjects: 8,
    currentMonthHours: 175.0,
    scheduledHours: 160
  },
  {
    id: 6,
    engineerId: 'ENG-004',
    name: '田中美咲',
    email: 'tanaka.m@engineer.co.jp',
    phone: '090-4567-8901',
    skills: ['Angular', 'C#', '.NET', 'Azure'],
    currentProject: '在庫管理システム',
    currentClient: 'テスト商事',
    status: 'active',
    joinDate: '2022-10-01',
    contractType: 'SES',
    monthlyRate: 780000,
    workLocation: 'ハイブリッド',
    totalProjects: 4,
    currentMonthHours: 158.0,
    scheduledHours: 160
  },
  {
    id: 7,
    engineerId: 'ENG-005',
    name: '高橋健',
    email: 'takahashi@engineer.co.jp',
    phone: '090-5678-9012',
    skills: ['Python', 'Django', 'PostgreSQL', 'Redis'],
    currentProject: 'データ分析基盤構築',
    currentClient: 'サンプル研究所',
    status: 'active',
    joinDate: '2023-03-15',
    contractType: 'SES',
    monthlyRate: 820000,
    workLocation: 'リモート',
    totalProjects: 2,
    currentMonthHours: 162.0,
    scheduledHours: 160
  },
  {
    id: 8,
    engineerId: 'ENG-006',
    name: '伊藤真由美',
    email: 'ito@engineer.co.jp',
    phone: '090-6789-0123',
    skills: ['Flutter', 'Dart', 'Firebase', 'iOS/Android'],
    currentProject: 'モバイルアプリ開発',
    currentClient: 'デモ株式会社',
    status: 'active',
    joinDate: '2022-08-01',
    contractType: 'SES',
    monthlyRate: 790000,
    workLocation: 'リモート',
    totalProjects: 6,
    currentMonthHours: 155.5,
    scheduledHours: 160
  },
  {
    id: 9,
    engineerId: 'ENG-007',
    name: '渡辺隆',
    email: 'watanabe@engineer.co.jp',
    phone: '090-7890-1234',
    skills: ['Go', 'Kubernetes', 'Terraform', 'GCP'],
    currentProject: 'クラウドインフラ構築',
    currentClient: 'テスト Corporation',
    status: 'active',
    joinDate: '2021-11-01',
    contractType: 'SES',
    monthlyRate: 880000,
    workLocation: '客先常駐',
    totalProjects: 7,
    currentMonthHours: 142.0,
    scheduledHours: 160
  },
  {
    id: 10,
    engineerId: 'ENG-008',
    name: '中村麗子',
    email: 'nakamura@engineer.co.jp',
    phone: '090-8901-2345',
    skills: ['Ruby', 'Rails', 'PostgreSQL', 'Heroku'],
    currentProject: '予約管理システム',
    currentClient: 'サンプルサービス',
    status: 'on_leave',
    joinDate: '2023-05-01',
    contractType: 'SES',
    monthlyRate: 760000,
    workLocation: 'リモート',
    totalProjects: 2,
    currentMonthHours: 0,
    scheduledHours: 160
  },
  {
    id: 11,
    engineerId: 'ENG-009',
    name: '小林誠',
    email: 'kobayashi@engineer.co.jp',
    phone: '090-9012-3456',
    skills: ['Swift', 'Objective-C', 'Xcode', 'iOS'],
    currentProject: 'iOSアプリ開発',
    currentClient: 'デモ株式会社',
    status: 'active',
    joinDate: '2022-02-01',
    contractType: 'SES',
    monthlyRate: 810000,
    workLocation: '客先常駐',
    totalProjects: 5,
    currentMonthHours: 160.0,
    scheduledHours: 160
  },
  {
    id: 12,
    engineerId: 'ENG-010',
    name: '加藤優子',
    email: 'kato@engineer.co.jp',
    phone: '090-0123-4567',
    skills: ['React Native', 'JavaScript', 'Redux', 'GraphQL'],
    currentProject: 'クロスプラットフォームアプリ',
    currentClient: 'テスト Tech',
    status: 'inactive',
    joinDate: '2021-09-01',
    contractType: 'SES',
    monthlyRate: 770000,
    workLocation: 'リモート',
    totalProjects: 9,
    currentMonthHours: 0,
    scheduledHours: 0
  }
]

// Projects (for SF data simulation)
export const mockProjects = [
  {
    id: 'PRJ-001',
    name: 'ECサイト構築プロジェクト',
    clientId: 2,
    clientName: 'サンプル商事株式会社',
    status: '成約', // 商談中, 成約, 完了, 中止
    startDate: '2024-11-01',
    endDate: '2025-03-31',
    budget: 4000000,
    requiredSkills: ['React', 'Node.js', 'AWS'],
    assignedEngineers: [3]
  },
  {
    id: 'PRJ-002',
    name: '業務システム改修',
    clientId: 2,
    clientName: 'サンプル商事株式会社',
    status: '成約',
    startDate: '2024-12-01',
    endDate: '2025-02-28',
    budget: 2250000,
    requiredSkills: ['Vue.js', 'PHP', 'MySQL'],
    assignedEngineers: [4]
  }
]
