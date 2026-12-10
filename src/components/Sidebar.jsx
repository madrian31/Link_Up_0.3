import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import MenuService from '../services/menuService'
import './Sidebar.css'

const menuService = new MenuService()

function MenuIcon({ iconClass }) {
  return <i className={`${iconClass || 'bi bi-circle'} sidebar-icon`} aria-hidden="true" />
}

export default function Sidebar() {
  const location = useLocation()
  const menuItems = menuService.getMenuItems()

  const isGroupActive = (item) =>
    item.subMenuItems.some((child) => child.path && location.pathname.startsWith(child.path))

  const [collapsed, setCollapsed] = useState(() => window.innerWidth <= 768)

  // Hiwalay na open state ng bawat group: { [sortOrder]: true/false }
  // Sa simula, bukas ang group na may active na child
  const [openMenus, setOpenMenus] = useState(() => {
    const initial = {}
    menuItems.forEach((item) => {
      if (item.subMenuItems && isGroupActive(item)) {
        initial[item.sortOrder] = true
      }
    })
    return initial
  })

  useEffect(() => {
    const collapseOnSmallScreens = () => {
      if (window.innerWidth <= 768) setCollapsed(true)
    }

    window.addEventListener('resize', collapseOnSmallScreens)
    return () => window.removeEventListener('resize', collapseOnSmallScreens)
  }, [])

  const toggleGroup = (sortOrder) => {
    if (collapsed) {
      setCollapsed(false)
      setOpenMenus((prev) => ({ ...prev, [sortOrder]: true }))
      return
    }
    setOpenMenus((prev) => ({ ...prev, [sortOrder]: !prev[sortOrder] }))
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
          {menuItems.map((item) => {
            const isOpen = !!openMenus[item.sortOrder]

            return (
              <li key={item.sortOrder}>
                {item.subMenuItems ? (
                  <>
                    <button
                      className={`sidebar-link sidebar-group-toggle${isGroupActive(item) ? ' is-active' : ''}`}
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleGroup(item.sortOrder)}
                      title={collapsed ? item.name : undefined}
                    >
                      <MenuIcon iconClass={item.iconClass} />
                      <span className="sidebar-label">{item.name}</span>
                      <svg className="sidebar-chevron" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="m7 10 5 5 5-5" />
                      </svg>
                    </button>
                    {isOpen && (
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
            )
          })}
        </ul>
      </nav>
    </aside>
  )
}