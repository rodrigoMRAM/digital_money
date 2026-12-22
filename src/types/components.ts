
export type ActivityProps = {
  toggleOpen: () => void
  open: boolean
  setOpen: (open: boolean) => void
  selectedFilter: string
  setSelectedFilter: (filter: string) => void
  currentPage: number
  setCurrentPage: (page: number) => void
  onTransactionClick: (transactionId: number) => void
  searchText: string
  setSearchText: (text: string) => void
}

export type TransactionDetailProps = {
  toggleOpen: () => void
  open: boolean
  transactionId: number
}

export type TransactionFilterProps = {
  selectedFilter: string
  setSelectedFilter: (filter: string) => void
}

export type CardListProps = {
  cantidadTarjetas: (value: number) => void
}

export type ConfirmModalProps = {
  visible: boolean
  onConfirm: () => void
  onCancel: () => void
  loading?: boolean
  message?: string
}

export type NavigationButtonProps = {
  text: string
  url: string
}

export type TextButtonProps = {
  text: string
}

export type SearchInputProps = {
  searchText: string
  setSearchText: (text: string) => void
}