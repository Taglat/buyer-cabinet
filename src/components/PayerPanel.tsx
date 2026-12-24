import { order } from '../data/order'

export function PayerPanel() {
  const { payer } = order
  const rows = [
    ['Плательщик', payer.name],
    ['ИНН', payer.inn],
    ['КПП', payer.kpp],
    ['Адрес', payer.address],
    ['Почта', payer.email],
  ]

  return (
    <section aria-labelledby="payer-title" className="panel">
      <h2 id="payer-title" className="text-lg font-bold">
        Реквизиты
      </h2>
      <dl className="mt-3 space-y-2">
        {rows.map(([label, value]) => (
          <div key={label} className="grid grid-cols-[5.5rem_minmax(0,1fr)] items-baseline gap-2">
            <dt className="text-sm text-muted">{label}</dt>
            <dd className="wrap-anywhere">{value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-sm text-muted">{payer.note}</p>
    </section>
  )
}
