import { useState } from 'react'
import { MiniProgramCapsule } from '../components/MiniProgramCapsule'
import { calendarWeek, recordCategories } from '../data/mock'

export function RecordsPage() {
  const [category, setCategory] = useState('全部')

  return (
    <div className="page records-page">
      <header className="nav-bar nav-bar--inner">
        <span className="nav-bar__title">照护记录</span>
        <MiniProgramCapsule />
      </header>

      <div className="page-head">
        <h1 className="page-head__title">照护记录</h1>
        <button type="button" className="link-accent">
          记一笔
        </button>
      </div>

      <p className="records-query-label">按日期查询</p>
      <div className="date-nav">
        <div className="date-nav__main">
          <button type="button" className="date-nav__arrow" aria-label="上一天">
            ‹
          </button>
          <span className="date-nav__today">今天</span>
          <button type="button" className="date-nav__arrow" aria-label="下一天">
            ›
          </button>
        </div>
        <div className="date-nav__filters">
          <button type="button" className="date-nav__filter date-nav__filter--active">
            全部
          </button>
          <button type="button" className="date-nav__filter">
            近7天
          </button>
          <button type="button" className="date-nav__filter">
            选择日期
          </button>
        </div>
      </div>

      <div className="week-strip">
        {calendarWeek.map((d) => (
          <div key={d.date} className="week-strip__col">
            <span className="week-strip__day">{d.day}</span>
            <span
              className={`week-strip__date${d.selected ? ' week-strip__date--selected' : ''}`}
            >
              {d.date}
            </span>
          </div>
        ))}
      </div>

      <div className="category-grid">
        {recordCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`category-grid__item${category === cat ? ' category-grid__item--active' : ''}`}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <p className="records-label">
        记录 <span className="records-label__muted">暂无记录</span>
      </p>

      <div className="card empty-record-card">
        <h2 className="empty-title">这一天还没有记录</h2>
        <p className="empty-desc">
          试试换一天、点「疫苗」查看接种记录，或直接去记一笔。
        </p>
        <button type="button" className="btn btn--secondary btn--block">
          查看最近有记录的一天
        </button>
        <button type="button" className="btn btn--primary btn--block">
          去记一笔
        </button>
      </div>
    </div>
  )
}