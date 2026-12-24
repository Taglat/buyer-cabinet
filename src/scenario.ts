import type { OrderItem } from './types'

/** Этапы обработки заявки. Оплата сюда намеренно не входит: у неё свой статус. */
export const STAGES = [
  { id: 'received', title: 'Заявка получена' },
  { id: 'matching', title: 'Подбор товаров' },
  { id: 'approval', title: 'Ваше согласование' },
  { id: 'preparing', title: 'Подготовка к отгрузке' },
  { id: 'shipped', title: 'Отгружено' },
] as const

export type StageId = (typeof STAGES)[number]['id']
export type PaymentStatus = 'notRequired' | 'awaiting' | 'paid'
export type ScenarioId = 'received' | 'matching' | 'approval' | 'awaitingPayment' | 'paid' | 'shipped'

/** Что показывать в строке без предложенного товара. */
export type MissingItem = 'waiting' | 'searching' | 'notFound'

export interface Scenario {
  id: ScenarioId
  demoLabel: string
  stage: StageId
  payment: PaymentStatus
  /** Подобраны ли уже товары: сразу после получения заявки предложений ещё нет. */
  hasOffer: boolean
  missingItem: MissingItem
  title: string
  description: string
  next: string
  /** Что требуется от покупателя. null: ничего. */
  action: string | null
}

export const SCENARIOS: readonly Scenario[] = [
  {
    id: 'received',
    demoLabel: 'Заявка получена',
    stage: 'received',
    payment: 'notRequired',
    hasOffer: false,
    missingItem: 'waiting',
    title: 'Мы получили вашу заявку',
    description: 'Проверяем список товаров и передаём его в подбор. Цен пока нет.',
    next: 'Подберём товары поставщиков и покажем цены.',
    action: null,
  },
  {
    id: 'matching',
    demoLabel: 'Идёт подбор: готово 9 из 10',
    stage: 'matching',
    payment: 'notRequired',
    hasOffer: true,
    missingItem: 'searching',
    title: 'Подбираем товары: готово 9 из 10',
    description: 'По девяти позициям уже есть товар и цена. Для одной ещё ищем предложение.',
    next: 'Закончим подбор и попросим вас проверить предложение.',
    action: null,
  },
  {
    id: 'approval',
    demoLabel: 'Нужно согласование',
    stage: 'approval',
    payment: 'notRequired',
    hasOffer: true,
    missingItem: 'notFound',
    title: 'Предложение готово, проверьте его',
    description: 'Девять позиций подобраны. Для одной товар найти не удалось, в заказ она не войдёт.',
    next: 'После подтверждения заказ можно будет оплатить.',
    action: 'Проверьте товары и подтвердите заказ',
  },
  {
    id: 'awaitingPayment',
    demoLabel: 'Подтверждена, ждёт оплаты',
    stage: 'preparing',
    payment: 'awaiting',
    hasOffer: true,
    missingItem: 'notFound',
    title: 'Заказ подтверждён, ждём оплату',
    description: 'Состав и сумма согласованы. Начнём готовить отгрузку, когда поступит оплата.',
    next: 'Получим оплату и начнём готовить товары. Срок по каждой позиции указан в списке.',
    action: 'Скачайте счёт и оплатите его',
  },
  {
    id: 'paid',
    demoLabel: 'Оплачена, готовим отгрузку',
    stage: 'preparing',
    payment: 'paid',
    hasOffer: true,
    missingItem: 'notFound',
    title: 'Готовим заказ к отгрузке',
    description: 'Оплата получена. Срок отгрузки каждой позиции указан в списке товаров.',
    next: 'Отгрузим товары и обновим статус.',
    action: null,
  },
  {
    id: 'shipped',
    demoLabel: 'Отгружена',
    stage: 'shipped',
    payment: 'paid',
    hasOffer: true,
    missingItem: 'notFound',
    title: 'Заказ отгружен',
    description: 'Все согласованные товары отгружены.',
    next: 'Счёт останется доступен на этой странице.',
    action: null,
  },
]

/** Состояние, которое соответствует исходным учебным данным. */
export const INITIAL_SCENARIO: ScenarioId = 'matching'

export function getScenario(id: ScenarioId): Scenario {
  return SCENARIOS.find((scenario) => scenario.id === id)!
}

export function isScenarioId(value: string | null): value is ScenarioId {
  return SCENARIOS.some((scenario) => scenario.id === value)
}

/** Приводит строки к состоянию: до подбора предложений ещё нет, после отгрузки срок уже не нужен. */
export function itemsFor(scenario: Scenario, items: OrderItem[]): OrderItem[] {
  if (scenario.stage === 'shipped') {
    return items.map((item) => (item.shippingEta ? { ...item, shippingEta: 'Отгружено' } : item))
  }
  if (scenario.hasOffer) return items
  return items.map((item) => ({
    ...item,
    supplierName: null,
    supplierSku: null,
    unitPriceKopecks: null,
    lineTotalKopecks: null,
    shippingEta: null,
    status: 'pending',
  }))
}

/** Считаем только оценённые строки: позиция без цены не равна нулю рублей. */
export function summarize(items: OrderItem[]) {
  const priced = items.filter((item) => item.lineTotalKopecks !== null)
  return {
    pricedCount: priced.length,
    totalCount: items.length,
    totalKopecks: priced.reduce((sum, item) => sum + (item.lineTotalKopecks ?? 0), 0),
  }
}
