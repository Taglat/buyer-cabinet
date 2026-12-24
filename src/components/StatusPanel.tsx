import type { Scenario, ScenarioId } from '../scenario'
import { InvoiceLink } from './InvoiceLink'
import { StageTrack } from './StageTrack'

interface Props {
  scenario: Scenario
  onChange: (id: ScenarioId) => void
}

export function StatusPanel({ scenario, onChange }: Props) {
  return (
    <section aria-labelledby="status-title" className="panel">
      <div aria-live="polite">
        <h2 id="status-title" className="text-2xl font-bold text-balance sm:text-3xl">
          {scenario.title}
        </h2>
        <p className="mt-2 max-w-2xl text-pretty">{scenario.description}</p>
      </div>

      <div className="my-6">
        <StageTrack stage={scenario.stage} />
      </div>

      <div className={`rounded-xl p-4 sm:p-5 ${scenario.action ? 'bg-pipe-soft' : 'bg-page'}`}>
        <p className="font-semibold">
          {scenario.action ? `Что нужно сделать: ${lowerFirst(scenario.action)}` : 'От вас сейчас ничего не требуется'}
        </p>
        <p className="mt-1 text-pretty">Что дальше: {lowerFirst(scenario.next)}</p>

        {scenario.id === 'approval' && (
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <button type="button" className="btn-main" onClick={() => onChange('awaitingPayment')}>
              Подтвердить 9 позиций
            </button>
            <button type="button" className="btn-plain" onClick={() => onChange('matching')}>
              Попросить найти замену
            </button>
          </div>
        )}
        {scenario.id === 'awaitingPayment' && (
          <div className="mt-4 flex flex-col sm:flex-row">
            <InvoiceLink main />
          </div>
        )}
      </div>
    </section>
  )
}

function lowerFirst(text: string): string {
  return text.charAt(0).toLowerCase() + text.slice(1)
}
