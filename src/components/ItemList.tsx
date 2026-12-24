import type { ReactNode } from 'react'
import { formatMoney, plural } from '../format'
import type { MissingItem } from '../scenario'
import type { OrderItem } from '../types'

const MISSING: Record<MissingItem, { title: string; price: string }> = {
  waiting: { title: 'Ждёт подбора', price: 'Цена и срок появятся после подбора' },
  searching: { title: 'Ещё подбираем товар', price: 'Цена и срок появятся, когда найдём товар' },
  notFound: { title: 'Товар не найден', price: 'Не входит в заказ и сумму' },
}

// Одна сетка для заголовка и строк, чтобы колонки совпадали
const GRID = 'lg:grid-cols-[minmax(0,1fr)_3.5rem_4.5rem_5.5rem_7.5rem] lg:gap-x-3'

interface Props {
  items: OrderItem[]
  missingItem: MissingItem
}

export function ItemList({ items, missingItem }: Props) {
  return (
    <section aria-labelledby="items-title" className="panel">
      <h2 id="items-title" className="text-lg font-bold">
        Товары{' '}
        <span className="font-normal text-muted">
          {items.length} {plural(items.length, 'позиция', 'позиции', 'позиций')}
        </span>
      </h2>

      <div
        aria-hidden="true"
        className={`mt-4 hidden border-b border-line pb-2 text-sm text-muted lg:grid ${GRID}`}
      >
        <span>Из заявки и наше предложение</span>
        <span className="text-right">Кол-во</span>
        <span className="text-right">Цена</span>
        <span className="text-right">Сумма</span>
        <span>Отгрузка</span>
      </div>

      <ol className="divide-y divide-line">
        {items.map((item) => (
          <ItemRow key={item.id} item={item} missing={MISSING[missingItem]} />
        ))}
      </ol>
    </section>
  )
}

function ItemRow({ item, missing }: { item: OrderItem; missing: { title: string; price: string } }) {
  const quantity = `${item.quantity} ${item.unit}`

  return (
    <li id={`item-${item.id}`} className={`grid scroll-mt-4 gap-y-3 py-5 ${GRID}`} data-testid={`item-${item.id}`}>
      <div className="min-w-0 wrap-anywhere">
        <p className="text-sm text-muted">
          {item.id}. Вы просили: <span className="text-ink">{item.clientName}</span>
        </p>
        {item.supplierName ? (
          <div className="mt-2 border-l-4 border-pipe pl-3">
            <p className="text-sm text-muted">Предлагаем</p>
            <p className="font-semibold">{item.supplierName}</p>
            <p className="text-sm text-muted">Артикул {item.supplierSku}</p>
          </div>
        ) : (
          <div className="mt-2 border-l-4 border-dashed border-muted/60 pl-3">
            <p className="font-semibold">{missing.title}</p>
          </div>
        )}
      </div>

      <dl className="grid grid-cols-3 gap-x-3 gap-y-3 lg:contents">
        <Field label="Кол-во">{quantity}</Field>
        {item.unitPriceKopecks !== null && item.lineTotalKopecks !== null ? (
          <>
            <Field label="Цена">{formatMoney(item.unitPriceKopecks)}</Field>
            <Field label="Сумма" strong>
              {formatMoney(item.lineTotalKopecks)}
            </Field>
            <div className="col-span-3 lg:col-span-1">
              <dt className="text-sm text-muted lg:sr-only">Отгрузка</dt>
              <dd className="text-sm text-pretty">{item.shippingEta ?? 'Срок уточняем'}</dd>
            </div>
          </>
        ) : (
          <div className="col-span-2 lg:col-span-3 lg:pl-4">
            <dt className="sr-only">Предложение</dt>
            <dd className="text-pretty text-muted">{missing.price}</dd>
          </div>
        )}
      </dl>
    </li>
  )
}

function Field({ label, strong = false, children }: { label: string; strong?: boolean; children: ReactNode }) {
  return (
    <div className="lg:text-right">
      <dt className="text-sm text-muted lg:sr-only">{label}</dt>
      <dd className={`whitespace-nowrap tabular-nums ${strong ? 'font-bold' : ''}`}>{children}</dd>
    </div>
  )
}
