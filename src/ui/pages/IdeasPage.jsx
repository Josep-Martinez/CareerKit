import {
  PageHeading,
  EmptyState,
  Status,
} from '../components/PagePrimitives.jsx'
import './ideas-page.css'

const statusLabels = {
  exploring: 'Explorando',
  validating: 'Validando',
  building: 'En desarrollo',
  paused: 'En pausa',
  rejected: 'Descartada',
}

function displayDate(value) {
  if (!value) return ''
  const date = new Date(value)
  return Number.isNaN(date.valueOf())
    ? value
    : new Intl.DateTimeFormat('es-ES', { dateStyle: 'medium' }).format(date)
}

function safeUrl(value) {
  try {
    const url = new URL(value)
    return ['https:', 'http:'].includes(url.protocol) ? url.href : ''
  } catch {
    return ''
  }
}

function verdictLevel(verdict = '') {
  const text = String(verdict)
    .toLocaleLowerCase('es')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
  if (/tiene futuro:\s*no\b/.test(text) || /^no\b/.test(text)) return 'red'
  if (/tiene futuro:\s*si\b/.test(text)) {
    return /\bsolo si\b|,\s*si\b|\bsiempre que\b|\bcondicional\b/.test(text)
      ? 'yellow'
      : 'green'
  }
  if (/\bsolo si\b|\bcondicional\b|\bno demostrado\b/.test(text))
    return 'yellow'
  return 'yellow'
}

const verdictLabels = {
  green: 'Sí tiene futuro',
  yellow: 'No invertir todavía',
  red: 'No merece la pena',
}

function VerdictLegend() {
  return (
    <section
      className="idea-verdict-legend"
      aria-label="Significado del semáforo de futuro"
    >
      <strong>Semáforo de futuro</strong>
      <span className="verdict-legend-green">
        <i />
        Verde · Sí, la evidencia justifica seguir
      </span>
      <span className="verdict-legend-yellow">
        <i />
        Amarillo · Aún no hay base para decir que sí
      </span>
      <span className="verdict-legend-red">
        <i />
        Rojo · No: no merece la pena en su forma actual
      </span>
    </section>
  )
}

function IdeaBlock({ block }) {
  const chartMax = Math.max(
    1,
    ...(block.chartItems || []).map((item) => item.value),
  )
  return (
    <section className="panel idea-report-block" key={block.id}>
      <h2>{block.title}</h2>
      {block.body && <p className="idea-block-body">{block.body}</p>}
      {block.type === 'list' && block.items?.length > 0 && (
        <ul className="idea-report-list">
          {block.items.map((item, index) => (
            <li key={`${block.id}-${index}`}>{item}</li>
          ))}
        </ul>
      )}
      {block.type === 'metrics' && block.metrics?.length > 0 && (
        <div className="idea-metrics-grid">
          {block.metrics.map((metric, index) => (
            <article className="idea-metric" key={`${block.id}-${index}`}>
              <span>{metric.label}</span>
              <strong>
                {metric.value}
                {metric.unit ? ` ${metric.unit}` : ''}
              </strong>
              {metric.score !== undefined && (
                <div
                  className="idea-score-track"
                  aria-label={`${metric.score} sobre 100`}
                >
                  <i style={{ width: `${metric.score}%` }} />
                </div>
              )}
              {metric.detail && <small>{metric.detail}</small>}
            </article>
          ))}
        </div>
      )}
      {block.type === 'bar-chart' && block.chartItems?.length > 0 && (
        <div className="idea-chart" role="img" aria-label={block.title}>
          {block.chartItems.map((item, index) => (
            <div className="idea-chart-row" key={`${block.id}-${index}`}>
              <div className="idea-chart-label">
                <span>{item.label}</span>
                <b>{item.value}</b>
              </div>
              <div className="idea-chart-track">
                <i
                  style={{
                    width: `${Math.max(0, (item.value / chartMax) * 100)}%`,
                  }}
                />
              </div>
              {item.detail && <small>{item.detail}</small>}
            </div>
          ))}
        </div>
      )}
      {block.type === 'table' && block.columns?.length > 0 && (
        <div className="idea-table-wrap">
          <table className="idea-table">
            <thead>
              <tr>
                {block.columns.map((column, index) => (
                  <th key={`${block.id}-h-${index}`}>{column}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(block.rows || []).map((row, rowIndex) => (
                <tr key={`${block.id}-r-${rowIndex}`}>
                  {block.columns.map((_, columnIndex) => (
                    <td key={`${block.id}-${rowIndex}-${columnIndex}`}>
                      {row[columnIndex] || ''}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}

export function IdeasPage({
  value,
  ideaId,
  state,
  warning,
  savedAt,
  onReload,
  onNavigate,
  onAnalyze,
}) {
  const items = [...(value.items || [])].sort((a, b) =>
    String(b.updatedAt || b.createdAt || '').localeCompare(
      String(a.updatedAt || a.createdAt || ''),
    ),
  )
  const selected = items.find((item) => item.id === ideaId)
  const listAction = selected ? (
    <button className="button secondary" onClick={() => onNavigate('ideas')}>
      ← Todas las ideas
    </button>
  ) : (
    <button className="button primary" onClick={onAnalyze}>
      Analizar idea/s
    </button>
  )

  return (
    <div className="ideas-page">
      <PageHeading
        eyebrow="ANÁLISIS Y DECISIONES"
        title={selected?.title || 'Ideas'}
        subtitle={
          selected
            ? 'Evaluación, evidencias y resolución de esta idea.'
            : 'Cada idea conserva su análisis completo y los datos relevantes para decidir qué hacer.'
        }
        action={listAction}
      />
      <Status
        state={state}
        warning={warning}
        onReload={onReload}
        fileName="ideas"
        savedAt={savedAt}
      />
      <VerdictLegend />
      {selected ? (
        <>
          <section className="panel idea-overview">
            <div className="idea-overview-top">
              <span className={`idea-status idea-status-${selected.status}`}>
                {statusLabels[selected.status] || selected.status}
              </span>
              {selected.updatedAt || selected.createdAt ? (
                <time>
                  {displayDate(selected.updatedAt || selected.createdAt)}
                </time>
              ) : null}
            </div>
            {selected.idea && <p className="idea-original">{selected.idea}</p>}
            {selected.summary && (
              <p className="idea-summary">{selected.summary}</p>
            )}
            {(selected.verdict ||
              selected.overallScore !== undefined ||
              selected.confidence !== undefined) && (
              <div className="idea-verdict-row">
                {selected.verdict && (
                  <div
                    className={`idea-verdict idea-verdict-${verdictLevel(selected.verdict)}`}
                    role="status"
                  >
                    <span>
                      <i aria-hidden="true" />
                      {verdictLabels[verdictLevel(selected.verdict)]}
                    </span>
                    <strong>{selected.verdict}</strong>
                  </div>
                )}
                {selected.overallScore !== undefined && (
                  <div>
                    <span>Evaluación global</span>
                    <strong>
                      {selected.overallScore}
                      <small>/100</small>
                    </strong>
                  </div>
                )}
                {selected.confidence !== undefined && (
                  <div>
                    <span>Confianza</span>
                    <strong>
                      {selected.confidence}
                      <small>%</small>
                    </strong>
                  </div>
                )}
              </div>
            )}
            {selected.recommendation && (
              <div className="idea-recommendation">
                <span>Siguiente decisión</span>
                <p>{selected.recommendation}</p>
              </div>
            )}
          </section>
          {(selected.blocks || []).map((block) => (
            <IdeaBlock block={block} key={block.id} />
          ))}
          {selected.sources?.length > 0 && (
            <section className="panel idea-sources">
              <h2>Fuentes y referencias</h2>
              <ul>
                {selected.sources.map((source, index) => {
                  const url = safeUrl(source.url)
                  return (
                    <li key={`${source.label || 'source'}-${index}`}>
                      {url ? (
                        <a href={url} target="_blank" rel="noreferrer">
                          {source.label || url} ↗
                        </a>
                      ) : (
                        <strong>{source.label || 'Referencia'}</strong>
                      )}
                      {source.checkedAt && (
                        <small>
                          Consultada: {displayDate(source.checkedAt)}
                        </small>
                      )}
                      {source.notes && <p>{source.notes}</p>}
                    </li>
                  )
                })}
              </ul>
            </section>
          )}
          {selected.skillRefs?.length > 0 && (
            <p className="idea-skill-note">
              Marcos aplicados: {selected.skillRefs.join(' · ')}
            </p>
          )}
        </>
      ) : items.length ? (
        <div className="idea-list">
          {items.map((item) => (
            <button
              className="panel idea-card"
              key={item.id}
              onClick={() => onNavigate('ideas', { ideaId: item.id })}
            >
              <span className={`idea-status idea-status-${item.status}`}>
                {statusLabels[item.status] || item.status}
              </span>
              {item.verdict && (
                <span
                  className={`idea-card-verdict idea-card-verdict-${verdictLevel(item.verdict)}`}
                >
                  <i aria-hidden="true" />
                  {verdictLabels[verdictLevel(item.verdict)]}
                </span>
              )}
              <h2>{item.title}</h2>
              <p>{item.summary || item.idea || 'Análisis disponible.'}</p>
              <span className="idea-card-footer">
                <span>{item.verdict || 'Ver análisis completo'}</span>
                {item.overallScore !== undefined && (
                  <b>{item.overallScore}/100</b>
                )}
                <span>Ver detalle →</span>
              </span>
            </button>
          ))}
        </div>
      ) : (
        <EmptyState text="Todavía no hay análisis guardados. Cuando analicemos una idea, se añadirá aquí su conclusión, evidencias, gráficos y siguientes pasos pertinentes." />
      )}
    </div>
  )
}
