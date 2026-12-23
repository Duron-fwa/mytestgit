import { MiniProgramCapsule } from '../components/MiniProgramCapsule'
import { baby, profileMenu } from '../data/mock'

function MenuGroup({ items }: { items: { title: string; desc: string }[] }) {
  return (
    <div className="card menu-card">
      {items.map((item) => (
        <button key={item.title} type="button" className="menu-item">
          <div className="menu-item__text">
            <span className="menu-item__title">{item.title}</span>
            <span className="menu-item__desc">{item.desc}</span>
          </div>
          <span className="menu-item__chevron" aria-hidden>
            ›
          </span>
        </button>
      ))}
    </div>
  )
}

export function ProfilePage() {
  const babySubtitle = `出生第 ${baby.daysSinceBirth} 天 · ${baby.ageLabel} · ${baby.ageDetail} · ${baby.feeding}`

  return (
    <div className="page profile-page">
      <header className="nav-bar nav-bar--inner">
        <span className="nav-bar__title">我的</span>
        <MiniProgramCapsule />
      </header>

      <section className="card profile-baby-card">
        <div className="profile-baby-card__avatar" aria-hidden>
          <span className="baby-bottle-icon">🍼</span>
          <span className="baby-hero__badge">✓</span>
        </div>
        <div className="profile-baby-card__info">
          <h1 className="profile-baby-card__name">{baby.name}</h1>
          <p className="profile-baby-card__meta">{babySubtitle}</p>
        </div>
      </section>

      <div className="stat-row">
        <div className="card stat-card">
          <span className="stat-card__value">{baby.totalRecords}</span>
          <span className="stat-card__label">累计记录</span>
        </div>
        <div className="card stat-card">
          <span className="stat-card__value">{baby.profileCount}</span>
          <span className="stat-card__label">宝宝档案</span>
        </div>
      </div>

      <MenuGroup items={profileMenu.group1} />
      <MenuGroup items={profileMenu.group2} />
      <MenuGroup items={profileMenu.group3} />
    </div>
  )
}