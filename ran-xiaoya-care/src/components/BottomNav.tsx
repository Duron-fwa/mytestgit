export type TabId = 'home' | 'records' | 'analysis' | 'profile'

const tabs: { id: TabId; label: string; icon: 'home' | 'records' | 'analysis' | 'profile' }[] = [
  { id: 'home', label: '首页', icon: 'home' },
  { id: 'records', label: '记录', icon: 'records' },
  { id: 'analysis', label: '分析', icon: 'analysis' },
  { id: 'profile', label: '我的', icon: 'profile' },
]

function NavIcon({ type, active }: { type: string; active: boolean }) {
  const stroke = active ? '#fff' : '#8a8a8a'
  const fill = active ? '#fff' : 'none'
  switch (type) {
    case 'home':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path
            d="M4 10.5L12 4l8 6.5V20a1 1 0 01-1 1h-5v-6H10v6H5a1 1 0 01-1-1v-9.5z"
            stroke={stroke}
            strokeWidth="1.8"
            fill={active ? 'rgba(255,255,255,0.15)' : fill}
          />
        </svg>
      )
    case 'records':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <rect x="5" y="3" width="14" height="18" rx="2" stroke={stroke} strokeWidth="1.8" />
          <path d="M9 8h6M9 12h6M9 16h4" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      )
    case 'analysis':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path d="M6 18V14M12 18V8M18 18V11" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    case 'profile':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="8" r="3.5" stroke={stroke} strokeWidth="1.8" />
          <path
            d="M5 20c0-3.5 3-6 7-6s7 2.5 7 6"
            stroke={stroke}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      )
    default:
      return null
  }
}

type Props = {
  active: TabId
  onChange: (tab: TabId) => void
}

export function BottomNav({ active, onChange }: Props) {
  return (
    <nav className="bottom-nav" aria-label="主导航">
      {tabs.map((tab) => {
        const isActive = tab.id === active
        return (
          <button
            key={tab.id}
            type="button"
            className={`bottom-nav__item${isActive ? ' bottom-nav__item--active' : ''}`}
            onClick={() => onChange(tab.id)}
          >
            <span className={`bottom-nav__icon${isActive ? ' bottom-nav__icon--active' : ''}`}>
              <NavIcon type={tab.icon} active={isActive} />
            </span>
            <span className="bottom-nav__label">{tab.label}</span>
          </button>
        )
      })}
    </nav>
  )
}