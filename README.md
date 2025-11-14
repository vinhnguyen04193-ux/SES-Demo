# 作業指示報告管理システム (SES Management System)

Hệ thống quản lý chỉ thị công việc và báo cáo cho SES (System Engineering Service).

## 🚀 Công nghệ sử dụng

- **Frontend Framework**: React 18 + Vite
- **Styling**: TailwindCSS
- **Routing**: React Router v6
- **Icons**: Lucide React
- **State Management**: React Context API

## 📋 Yêu cầu hệ thống

- Node.js >= 18.0.0
- npm >= 9.0.0

## 🛠️ Cài đặt

1. Clone repository:
```bash
cd ID-Entity
```

2. Cài đặt dependencies:
```bash
npm install
```

3. Chạy development server:
```bash
npm run dev
```

4. Mở trình duyệt tại: `http://localhost:3000`

## 👥 Demo Accounts

### Admin (管理者)
- Username: `admin`
- Password: `admin123`

### Client (クライアント)
- Username: `client`
- Password: `client123`

### Engineer (エンジニア)
- Username: `engineer`
- Password: `engineer123`

## 📁 Cấu trúc thư mục

```
src/
├── components/       # Shared components
│   └── Layout.jsx   # Main layout component
├── context/         # React Context
│   └── AuthContext.jsx
├── data/            # Mock data
│   └── mockUsers.js
├── pages/           # Page components
│   ├── admin/
│   ├── client/
│   ├── engineer/
│   └── Login.jsx
├── App.jsx          # Main App component
├── main.jsx         # Entry point
└── index.css        # Global styles
```

## 🎯 Tính năng chính

### Admin (管理者)
- ✅ Dashboard với thống kê tổng quan
- [ ] Quản lý Engineers
- [ ] Quản lý chấm công
- [ ] Quản lý báo cáo công việc
- [ ] Tạo chỉ thị công việc

### Client (クライアント)
- ✅ Dashboard
- [ ] Phê duyệt báo cáo công việc
- [ ] Phê duyệt chỉ thị công việc
- [ ] Xem hợp đồng

### Engineer (エンジニア)
- ✅ Dashboard với notifications
- [ ] Nhập thời gian làm việc
- [ ] Tạo và quản lý báo cáo công việc
- [ ] Xem chỉ thị công việc
- [ ] Xem hợp đồng

## 📝 Scripts

- `npm run dev` - Chạy development server
- `npm run build` - Build production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📄 License

Private - Identity Corporation
