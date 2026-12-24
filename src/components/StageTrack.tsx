import { STAGES, type StageId } from '../scenario'

/** Этапы как участки трубы: пройденные заполнены, текущий выделен. */
export function StageTrack({ stage }: { stage: StageId }) {
  const current = STAGES.findIndex((item) => item.id === stage)
  const isFinished = current === STAGES.length - 1

  return (
    <ol aria-label="Этапы заявки" className="grid gap-y-1 md:grid-cols-5 md:gap-x-1">
      {STAGES.map((item, index) => {
        const done = index < current || isFinished
        const active = index === current && !isFinished
        const note = done ? 'Готово' : active ? 'Сейчас' : index === current + 1 ? 'Дальше' : 'Позже'
        return (
          <li
            key={item.id}
            aria-current={index === current ? 'step' : undefined}
            className="flex items-stretch gap-3 md:flex-col"
          >
            <span
              aria-hidden="true"
              className={`w-3 shrink-0 rounded-sm md:h-3 md:w-full ${
                done ? 'bg-pipe' : active ? 'pipe-active' : 'bg-line'
              }`}
            />
            <span className="flex flex-1 flex-wrap items-baseline justify-between gap-x-3 py-1.5 md:flex-col md:py-0">
              <span className={active || done ? 'font-semibold' : 'text-muted'}>{item.title}</span>
              <span className={`text-sm ${active ? 'font-semibold text-pipe' : 'text-muted'}`}>{note}</span>
            </span>
          </li>
        )
      })}
    </ol>
  )
}
