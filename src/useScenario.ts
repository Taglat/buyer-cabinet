import { useEffect, useState } from 'react'
import { getScenario, INITIAL_SCENARIO, isScenarioId, type ScenarioId } from './scenario'

function readFromUrl(): ScenarioId {
  const value = new URLSearchParams(window.location.search).get('state')
  return isScenarioId(value) ? value : INITIAL_SCENARIO
}

/** Состояние хранится в адресе: ссылку на любой этап можно отправить, кнопка «Назад» работает. */
export function useScenario() {
  const [id, setId] = useState(readFromUrl)

  useEffect(() => {
    const onPopState = () => setId(readFromUrl())
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  function change(next: ScenarioId) {
    const url = new URL(window.location.href)
    url.searchParams.set('state', next)
    url.hash = '' // иначе после «Показать эту позицию» ссылка на этап открывалась бы внизу страницы
    window.history.pushState(null, '', url)
    setId(next)
  }

  return { scenario: getScenario(id), change }
}
