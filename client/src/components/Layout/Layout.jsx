import { Outlet, useLocation } from 'react-router-dom'
import Sidebar from './Sidebar'
import Topbar from './Topbar'
import MobileNav from './MobileNav'

export default function Layout() {
  const location = useLocation()
  return (
    <div className="bg-surface text-on-surface min-h-screen flex">
      <Sidebar />
      <main className="md:ml-[280px] flex-1 min-h-screen flex flex-col">
        <Topbar />
        <div key={location.pathname} className="p-lg lg:p-xl flex-1 overflow-y-auto animate-page-enter pb-28 md:pb-lg">
          <Outlet />
        </div>
        <MobileNav />
      </main>
    </div>
  )
}
