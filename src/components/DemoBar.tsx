import { SCENARIOS, type Scenario, type ScenarioId } from '../scenario'

interface Props {
  scenario: Scenario
  onChange: (id: ScenarioId) => void
}

export function DemoBar({ scenario, onChange }: Props) {
  const index = SCENARIOS.indexOf(scenario)
  const previous = SCENARIOS[index - 1]
  const next = SCENARIOS[index + 1]
  const button = 'min-h-11 rounded-lg border border-white/40 px-4 font-medium enabled:hover:bg-white/10 disabled:opacity-40'

  return (
    <aside aria-label="Управление демонстрацией" className="bg-ink text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3 text-sm sm:px-6">
        <label htmlFor="demo-state" className="w-full sm:w-auto">
          <b>Демо.</b> Показать состояние заявки:
        </label>
        <select
          id="demo-state"
          value={scenario.id}
          onChange={(event) => onChange(event.target.value as ScenarioId)}
          className="min-h-11 w-full rounded-lg bg-white px-3 text-base text-ink focus-visible:outline-white sm:w-80"
        >
          {SCENARIOS.map((item, i) => (
            <option key={item.id} value={item.id}>
              {i + 1}. {item.demoLabel}
            </option>
          ))}
        </select>
        <div className="flex gap-2">
          <button type="button" className={button} disabled={!previous} onClick={() => previous && onChange(previous.id)}>
            Назад
          </button>
          <button type="button" className={button} disabled={!next} onClick={() => next && onChange(next.id)}>
            Дальше
          </button>
        </div>
      </div>
    </aside>
  )
}
