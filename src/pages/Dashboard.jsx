import { Routes, Route } from 'react-router-dom'
import Layout from '../components/Layout'
import Home from './dashboard/Home'
import Engineers from './dashboard/Engineers'
import EngineerDetail from './dashboard/EngineerDetail'
import Attendance from './dashboard/Attendance'
import WorkReports from './dashboard/WorkReports'
import WorkInstructions from './dashboard/WorkInstructions'
import Contracts from './dashboard/Contracts'

// Client pages
import ApproveInstructions from './client/ApproveInstructions'
import ApproveReports from './client/ApproveReports'

// Engineer pages
import MyInstructions from './engineer/MyInstructions'
import CreateReport from './engineer/CreateReport'
import EngineerAttendance from './engineer/EngineerAttendance'

function Dashboard() {
  return (
    <Layout>
      <Routes>
        <Route index element={<Home />} />
        <Route path="engineers" element={<Engineers />} />
        <Route path="engineers/:id" element={<EngineerDetail />} />
        <Route path="attendance" element={<Attendance />} />
        <Route path="work-reports" element={<WorkReports />} />
        <Route path="work-instructions" element={<WorkInstructions />} />
        <Route path="contracts" element={<Contracts />} />
        
        {/* Client routes */}
        <Route path="client/approve-instructions" element={<ApproveInstructions />} />
        <Route path="client/approve-reports" element={<ApproveReports />} />
        
        {/* Engineer routes */}
        <Route path="engineer/my-instructions" element={<MyInstructions />} />
        <Route path="engineer/create-report" element={<CreateReport />} />
        <Route path="engineer/attendance" element={<EngineerAttendance />} />
      </Routes>
    </Layout>
  )
}

export default Dashboard
