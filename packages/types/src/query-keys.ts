export const tasksKeys = {
  all: () => ['tasks'] as const,
  lists: () => [...tasksKeys.all(), 'list'] as const,
  detail: (id: string) => [...tasksKeys.all(), 'detail', id] as const,
}

export const moneyKeys = {
  all: () => ['money'] as const,
  wallets: () => [...moneyKeys.all(), 'wallets'] as const,
  transactions: () => [...moneyKeys.all(), 'transactions'] as const,
  categories: () => [...moneyKeys.all(), 'categories'] as const,
  budgets: () => [...moneyKeys.all(), 'budgets'] as const,
}

export const wikiKeys = {
  all: () => ['wiki'] as const,
  notes: () => [...wikiKeys.all(), 'notes'] as const,
  detail: (id: string) => [...wikiKeys.all(), 'detail', id] as const,
  folders: () => [...wikiKeys.all(), 'folders'] as const,
}
