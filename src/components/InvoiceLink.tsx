import { order } from '../data/order'

/** Обычная ссылка с download: работает без JavaScript-логики и с клавиатуры. */
export function InvoiceLink({ main = false }: { main?: boolean }) {
  return (
    <a
      href={`${import.meta.env.BASE_URL}${order.invoice.filename}`}
      download={`Счёт ${order.invoice.number}.pdf`}
      className={main ? 'btn-main' : 'btn-plain'}
    >
      Скачать счёт, PDF
    </a>
  )
}
