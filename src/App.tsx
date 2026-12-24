import { DemoBar } from './components/DemoBar'
import { ItemList } from './components/ItemList'
import { PayerPanel } from './components/PayerPanel'
import { PaymentPanel } from './components/PaymentPanel'
import { StatusPanel } from './components/StatusPanel'
import { order } from './data/order'
import { itemsFor, summarize } from './scenario'
import { useScenario } from './useScenario'

export default function App() {
  const { scenario, change } = useScenario()
  const items = itemsFor(scenario, order.items)

  return (
    <>
      <DemoBar scenario={scenario} onChange={change} />
      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        <header className="mb-5">
          <h1 className="text-xl font-bold">Заявка № {order.number}</h1>
          <p className="text-muted">{order.payer.name}</p>
        </header>

        <StatusPanel scenario={scenario} onChange={change} />

        {/* На телефоне: сумма, товары, реквизиты. На компьютере сумма и реквизиты справа. */}
        <div className="mt-5 grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_20rem] lg:grid-rows-[auto_1fr]">
          <div className="lg:col-start-2 lg:row-start-1">
            <PaymentPanel scenario={scenario} summary={summarize(items)} items={items} />
          </div>
          <div className="min-w-0 lg:col-start-1 lg:row-span-2 lg:row-start-1">
            <ItemList items={items} missingItem={scenario.missingItem} />
          </div>
          <div className="lg:col-start-2 lg:row-start-2">
            <PayerPanel />
          </div>
        </div>
      </main>
    </>
  )
}
