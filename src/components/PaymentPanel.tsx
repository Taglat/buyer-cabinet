import { order } from '../data/order'
import { formatMoney } from '../format'
import type { PaymentStatus, Scenario, summarize } from '../scenario'
import type { OrderItem } from '../types'
import { InvoiceLink } from './InvoiceLink'

const PAYMENT: Record<PaymentStatus, { label: string; style: string }> = {
  notRequired: { label: 'Пока не требуется', style: 'bg-page text-ink' },
  awaiting: { label: 'Ждём оплату', style: 'bg-pipe-soft text-pipe-dark' },
  paid: { label: 'Оплачено', style: 'bg-done text-white' },
}

interface Props {
  scenario: Scenario
  summary: ReturnType<typeof summarize>
  items: OrderItem[]
}

export function PaymentPanel({ scenario, summary, items }: Props) {
  const payment = PAYMENT[scenario.payment]
  const missingItem = items.find((item) => item.lineTotalKopecks === null)
  const { pricedCount, totalCount, totalKopecks } = summary

  return (
    <section aria-labelledby="payment-title" className="panel">
      <h2 id="payment-title" className="text-lg font-bold">
        Сумма и оплата
      </h2>

      {pricedCount === 0 ? (
        <p className="mt-3">Сумма появится, когда мы подберём товары.</p>
      ) : (
        <>
          <p className="mt-3 text-3xl font-bold tabular-nums" data-testid="total">
            {formatMoney(totalKopecks)}
          </p>
          <p className="mt-1 font-medium">
            за {pricedCount} из {totalCount} позиций
          </p>
          <p className="mt-2 text-sm text-pretty text-muted">{totalNote(scenario)}</p>
          {missingItem && (
            <a href={`#item-${missingItem.id}`} className="inline-block py-2 text-sm font-medium underline">
              Показать эту позицию
            </a>
          )}
        </>
      )}

      <p className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4">
        Оплата
        <span className={`rounded-md px-2.5 py-1 text-sm font-semibold ${payment.style}`} data-testid="payment">
          {payment.label}
        </span>
      </p>

      <div className="mt-4 border-t border-line pt-4">
        {scenario.hasOffer ? (
          <>
            <p className="font-medium">Счёт {order.invoice.number}</p>
            <p className="mt-1 mb-4 text-sm text-pretty text-muted">{invoiceNote(scenario)}</p>
            <div className="flex flex-col">
              <InvoiceLink />
            </div>
            <p className="mt-3 text-sm text-muted">{order.invoice.note}</p>
          </>
        ) : (
          <p className="text-muted">Счёт появится после подбора товаров.</p>
        )}
      </div>
    </section>
  )
}

function totalNote(scenario: Scenario): string {
  return scenario.missingItem === 'searching'
    ? 'Это не окончательная сумма. Она изменится, если мы найдём товар для оставшейся позиции.'
    : 'Одна позиция не подобрана и в сумму не входит.'
}

function invoiceNote(scenario: Scenario): string {
  if (scenario.payment === 'paid') return 'Счёт оплачен.'
  if (scenario.payment === 'awaiting') return 'Счёт на 9 согласованных позиций.'
  return 'Предварительный, на 9 подобранных позиций. Оплачивать его пока не нужно: сначала согласуем заказ.'
}
