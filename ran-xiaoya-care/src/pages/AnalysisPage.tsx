import { useState } from 'react'
import { MiniProgramCapsule } from '../components/MiniProgramCapsule'
import { analysisCategories, chartDates } from '../data/mock'

function SegControl({
  options,
  value,
  onChange,
  variant,
  size = 'md',
}: {
  options: string[]
  value: string
  onChange: (v: string) => void
  variant: 'dark'
  size?: 'sm' | 'md'
}) {
  return (
    <div className={`seg seg--${variant} seg--${size}`} role="tablist">
      {options.map((opt) => (
        <button
          key={opt}
          type="button"
          role="tab"
          aria-selected={value === opt}
          className={`seg__item${value === opt ? ' seg__item--active' : ''}`}
          onClick={() => onChange(opt)}
        >
          {opt}
        </button>
      ))}
    </div>
  )
}

export function AnalysisPage() {
  const [category, setCategory] = useState('喂奶')
  const [period, setPeriod] = useState('近7天')
  const [totalMode, setTotalMode] = useState('总量')
  const [chartMode, setChartMode] = useState('奶量')

  const periods = ['当天', '近7天', '近30天', '全年']
  const totalModes = ['总量', '瓶喂', '亲喂']
  const chartModes = ['奶量', '次数']

  return (
    <div className="page analysis-page">
      <header className="nav-bar nav-bar--inner">
        <span className="nav-bar__title">数据分析</span>
        <MiniProgramCapsule />
      </header>

      <div className="page-head page-head--analysis">
        <h1 className="page-head__title">照护分析</h1>
        <span className="date-range-pill">12月16日-12月22日</span>
      </div>

      <div className="tag-grid">
        {analysisCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`tag-pill${category === cat ? ' tag-pill--active' : ''}`}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="period-row">
        <SegControl options={periods} value={period} onChange={setPeriod} variant="dark" />
        <span className="date-range-pill date-range-pill--small">12月16日-12月22日</span>
      </div>

      <section className="card summary-card">
        <div className="summary-card__head">
          <span className="summary-label">近7天总奶量</span>
          <SegControl
            options={totalModes}
            value={totalMode}
            onChange={setTotalMode}
            variant="dark"
            size="sm"
          />
        </div>
        <p className="summary-empty">截至昨天暂无记录</p>
        <p className="summary-meta">截至昨天 · 0/7天有记录</p>
      </section>

      <section className="card chart-card">
        <div className="chart-card__head">
          <h2 className="card__title">每日喂养趋势</h2>
          <SegControl
            options={chartModes}
            value={chartMode}
            onChange={setChartMode}
            variant="dark"
            size="sm"
          />
        </div>
        <p className="chart-subtitle">奶量 (ml) · 点日期看明细</p>
        <div className="chart-area">
          <div className="chart-baseline" />
        </div>
        <div className="chart-columns">
          {chartDates.map((d) => (
            <div key={d} className="chart-column">
              <span
                className={`chart-column__status${d === '今天' ? ' chart-column__status--today' : ''}`}
              >
                未记录
              </span>
              <span
                className={`chart-column__date${d === '今天' ? ' chart-column__date--today' : ''}`}
              >
                {d}
              </span>
            </div>
          ))}
        </div>
        <p className="chart-footnote">今天的数据明天计入统计。</p>
      </section>
    </div>
  )
}