export type Service = {
  id: number
  name: string
  date: string
  invoice_value?: number
}

export type TransactionResponse = {
  id: number
  account_id: number
  type: string
  amount: number
  dated: string
}

export type ServicePaymentListProps = {
  searchText: string
  pasos: number
  pasosFunction: () => void
}

export type Step1Props = {
  increaseStep: () => void
  service: Service
}
