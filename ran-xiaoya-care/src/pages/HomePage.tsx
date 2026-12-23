import { MiniProgramCapsule } from '../components/MiniProgramCapsule'
import {
  baby,
  pillActions,
  quickActions,
  recentLogs,
  vaccineInfo,
} from '../data/mock'

export function HomePage() {
  const babySubtitle = `出生第 ${baby.daysSinceBirth} 天 · ${baby.ageLabel} · ${baby.ageDetail} · ${baby.feeding}`
  const { last, next } = vaccineInfo

  return (
    <div className="page home-page">
      <header className="nav-bar">
        <span className="nav-bar__title">然小芽</span>
        <MiniProgramCapsule />
      </header>

      <section className="baby-hero">
        <div className="baby-hero__text">
          <h1 className="baby-hero__name">{baby.name}</h1>
          <p className="baby-hero__meta">{babySubtitle}</p>
        </div>
        <div className="baby-hero__avatar" aria-hidden>
          <span className="baby-bottle-icon">🍼</span>
          <span className="baby-hero__badge">✓</span>
        </div>
      </section>

      <div className="pill-row">
        {pillActions.map((pill) => (
          <button
            key={pill.id}
            type="button"
            className={`pill-btn${pill.active ? ' pill-btn--active' : ''}`}
          >
            {pill.label}
          </button>
        ))}
      </div>

      <section className="card vaccine-card">
        <div className="vaccine-card__head">
          <span className="vaccine-card__label">疫苗</span>
          <button type="button" className="link-accent">
            记一笔
          </button>
        </div>
        <div className="vaccine-card__date">{vaccineInfo.dateHeader}</div>
        <div className="vaccine-split">
          <p className="vaccine-split__col-title">上次已打</p>
          <p className="vaccine-split__col-title vaccine-split__col-title--right">下次要打</p>
          <div className="vaccine-split__left">
            <p className="vaccine-name">
              {last.name} <span className="vaccine-dose">{last.dose}</span>
            </p>
            <p className="vaccine-date">{last.date}</p>
          </div>
          <div className="vaccine-split__right">
            <p className="vaccine-name">
              {next.name} <span className="vaccine-dose">{next.dose}</span>
            </p>
            <p className="vaccine-date">
              {next.date}
              <span className="badge-days">还剩 {next.daysLeft} 天</span>
            </p>
          </div>
        </div>
      </section>

      <section className="card status-card">
        <h2 className="card__title">最近状态</h2>
        <p className="empty-title">还没有最近记录</p>
        <p className="empty-desc">
          记一笔喂奶、睡眠、尿布或辅食后，这里会显示距今多久。
        </p>
      </section>

      <section className="quick-section">
        <h2 className="section-title">快速记录</h2>
        <div className="quick-grid">
          {quickActions.map((action) => (
            <button key={action.id} type="button" className="quick-grid__item">
              <span className="quick-grid__emoji">{action.emoji}</span>
              <span className="quick-grid__label">{action.label}</span>
            </button>
          ))}
        </div>
        <p className="quick-hint">长按进入整理，可以排序，也可以隐藏</p>
      </section>

      <section className="recent-section">
        <div className="section-head">
          <h2 className="section-title">最近记录</h2>
          <button type="button" className="link-accent">
            全部记录
          </button>
        </div>
        <ul className="recent-list">
          {recentLogs.map((log) => (
            <li key={`${log.date}-${log.detail}`} className="recent-list__item">
              <span className="recent-list__time">{log.date}</span>
              <span className="recent-list__type">{log.type}</span>
              <span className="recent-list__detail">{log.detail}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}