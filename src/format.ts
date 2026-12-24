export function formatMoney(kopecks: number): string {
  const hasKopecks = kopecks % 100 !== 0
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    minimumFractionDigits: hasKopecks ? 2 : 0,
    maximumFractionDigits: 2,
  }).format(kopecks / 100)
}

const pluralRules = new Intl.PluralRules('ru-RU')

/** plural(9, 'позиция', 'позиции', 'позиций') → «позиций» */
export function plural(count: number, one: string, few: string, many: string): string {
  const rule = pluralRules.select(count)
  return rule === 'one' ? one : rule === 'few' ? few : many
}
