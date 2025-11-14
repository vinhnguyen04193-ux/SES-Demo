import { Routes, Route } from 'react-router-dom'
import Layout from '../../components/Layout'

function ClientDashboard() {
  return (
    <Layout role="client">
      <Routes>
        <Route index element={<ClientHome />} />
      </Routes>
    </Layout>
  )
}

function ClientHome() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">クライアントダッシュボード</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold mb-2">承認待ち報告書</h3>
          <p className="text-3xl font-bold text-orange-600">3</p>
        </div>
        <div className="card">
          <h3 className="text-lg font-semibold mb-2">承認待ち指示書</h3>
          <p className="text-3xl font-bold text-blue-600">1</p>
        </div>
        <div className="card">
          <h3 className="text-lg font-semibold mb-2">稼働中のエンジニア</h3>
          <p className="text-3xl font-bold text-primary-600">4</p>
        </div>
      </div>
    </div>
  )
}

export default ClientDashboard
