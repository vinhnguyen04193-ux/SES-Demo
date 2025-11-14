import { Routes, Route } from 'react-router-dom'
import Layout from '../../components/Layout'

function AdminDashboard() {
  return (
    <Layout role="admin">
      <Routes>
        <Route index element={<AdminHome />} />
      </Routes>
    </Layout>
  )
}

function AdminHome() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">管理者ダッシュボード</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold mb-2">稼働者数</h3>
          <p className="text-3xl font-bold text-primary-600">24</p>
        </div>
        <div className="card">
          <h3 className="text-lg font-semibold mb-2">契約数</h3>
          <p className="text-3xl font-bold text-primary-600">18</p>
        </div>
        <div className="card">
          <h3 className="text-lg font-semibold mb-2">未承認報告書</h3>
          <p className="text-3xl font-bold text-orange-600">5</p>
        </div>
        <div className="card">
          <h3 className="text-lg font-semibold mb-2">アラート</h3>
          <p className="text-3xl font-bold text-red-600">3</p>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
