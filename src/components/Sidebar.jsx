import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import MenuService from '../services/menu.ts'
import './Sidebar.css'

const menuService = new MenuService()

const iconShapes = {
  'fa fa-dashboard': <><rect x="3" y="3" width="7" height="8" rx="1" /><rect x="14" y="3" width="7" height="5" rx="1" /><rect x="14" y="12" width="7" height="9" rx="1" /><rect x="3" y="15" width="7" height="6" rx="1" /></>,
  'fa fa-users': <><circle cx="9" cy="8" r="3" /><path d="M3 20v-1a6 6 0 0 1 12 0v1M16 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 5v1" /></>,
  'fa-solid fa-calendar-check': <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4l-2 7 2 2 4-5" /></>,
  'fa fa-user-plus': <><circle cx="9" cy="8" r="3" /><path d="M3 20v-1a6 6 0 0 1 12 0v1M19 8v6M16 11h6" /></>,
  'fa-solid fa-user-group': <><circle cx="9" cy="8" r="3" /><circle cx="17" cy="9" r="2" /><path d="M3 20v-1a6 6 0 0 1 12 0v1M16 15a4 4 0 0 1 5 4v1" /></>,
  'fa-solid fa-archive': <><rect x="3" y="4" width="18" height="5" rx="1" /><path d="M5 9v11h14V9M10 13h4" /></>,
  'fa-solid fa-file-lines': <><path d="M6 3h8l4 4v14H6zM14 3v5h5M9 12h6M9 16h6" /></>,
}

function MenuIcon({ iconClass }) {
  return (
    <svg
      className="sidebar-icon"
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {iconShapes[iconClass] ?? <circle cx="12" cy="12" r="8" />}
    </svg>
  )
}

export default function Sidebar() {
  const location = useLocation()
  const [collapsed, setCollapsed] = useState(() => window.innerWidth <= 768)
  const [membersOpen, setMembersOpen] = useState(
    () => location.pathname.startsWith('/members') || location.pathname.startsWith('/attendance'),
  )
  const menuItems = menuService.getMenuItems()

  useEffect(() => {
    const collapseOnSmallScreens = () => {
      if (window.innerWidth <= 768) setCollapsed(true)
    }

    window.addEventListener('resize', collapseOnSmallScreens)
    return () => window.removeEventListener('resize', collapseOnSmallScreens)
  }, [])

  const toggleMembers = () => {
    if (collapsed) {
      setCollapsed(false)
      setMembersOpen(true)
      return
    }
    setMembersOpen((open) => !open)
  }

  return (
    <aside className={`sidebar${collapsed ? ' is-collapsed' : ''}`}>
      <div className="sidebar-top">
        <button
          className="sidebar-logo"
          type="button"
          aria-label={collapsed ? 'Expand sidebar' : 'Link Up home'}
          onClick={() => setCollapsed(false)}
        >
          LU
        </button>
        <button
          className="sidebar-toggle"
          type="button"
          aria-label="Collapse sidebar"
          onClick={() => setCollapsed(true)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m15 6-6 6 6 6" />
          </svg>
        </button>
      </div>

      <nav className="sidebar-nav" aria-label="Main navigation">
        <ul className="sidebar-list">
          {menuItems.map((item) => (
            <li key={item.sortOrder}>
              {item.subMenuItems ? (
                <>
                  <button
                    className={`sidebar-link sidebar-group-toggle${item.subMenuItems.some((child) => child.path && location.pathname.startsWith(child.path)) ? ' is-active' : ''}`}
                    type="button"
                    aria-expanded={membersOpen}
                    onClick={toggleMembers}
                    title={collapsed ? item.name : undefined}
                  >
                    <MenuIcon iconClass={item.iconClass} />
                    <span className="sidebar-label">{item.name}</span>
                    <svg className="sidebar-chevron" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="m7 10 5 5 5-5" />
                    </svg>
                  </button>
                  {membersOpen && (
                    <ul className="sidebar-sublist">
                      {item.subMenuItems.map((child) => (
                        <li key={child.sortOrder}>
                          {child.path ? (
                            <NavLink
                              className={({ isActive }) => `sidebar-link${isActive ? ' is-active' : ''}`}
                              to={child.path}
                              data-label={child.name}
                              title={collapsed ? child.name : undefined}
                            >
                              <MenuIcon iconClass={child.iconClass} />
                              <span className="sidebar-label">{child.name}</span>
                            </NavLink>
                          ) : (
                            <span
                              className="sidebar-link is-disabled"
                              aria-disabled="true"
                              title={`${child.name} is not available yet`}
                            >
                              <MenuIcon iconClass={child.iconClass} />
                              <span className="sidebar-label">{child.name}</span>
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              ) : (
                <NavLink
                  className={({ isActive }) => `sidebar-link${isActive ? ' is-active' : ''}`}
                  to={item.path}
                  data-label={item.name}
                  title={collapsed ? item.name : undefined}
                  end
                >
                  <MenuIcon iconClass={item.iconClass} />
                  <span className="sidebar-label">{item.name}</span>
                </NavLink>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}
