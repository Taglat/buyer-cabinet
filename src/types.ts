export type ItemStatus = 'matched' | 'pending'

/** Строка заявки в том виде, в каком её отдаёт учётная система (order.json). */
export interface OrderItem {
  id: number
  clientName: string
  supplierName: string | null
  supplierSku: string | null
  quantity: number
  unit: string
  /** Деньги храним в копейках целым числом, чтобы не терять точность. */
  unitPriceKopecks: number | null
  lineTotalKopecks: number | null
  shippingEta: string | null
  status: ItemStatus
}

export interface Order {
  number: string
  totalKopecks: number
  payer: { name: string; inn: string; kpp: string; address: string; email: string; note: string }
  invoice: { number: string; filename: string; note: string }
  items: OrderItem[]
}
