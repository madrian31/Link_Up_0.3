import { Outlet } from 'react-router-dom'
import Sidebar from './components/Sidebar.jsx'
import './App.css'

export default function App() {
  return (
    <div className="app-shell">
      <Sidebar />
      <main className="app-content">
        <Outlet />
      </main>
    </div>
  )
}
