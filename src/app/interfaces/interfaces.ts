

export interface componentProp  {
  toggleOpen : () => void;
  open : boolean;
  setOpen: (open: boolean) => void;
  selectedFilter: string;
  setSelectedFilter: (filter: string) => void;
  currentPage: number;
  setCurrentPage: (page: number) => void;
  onTransactionClick: (transactionId: number) => void;
  searchText: string;
  setSearchText: (text: string) => void;
}


export interface ContenidoProps {
  toggleOpen: () => void;
  open: boolean;
  transactionId: number;
}

export interface FilterProps {
  selectedFilter: string
  setSelectedFilter: (filter: string) => void
}

export interface Props {
  cantidadTarjetas: (value: number) => void
}

export interface ConfirmModalProps {
  visible: boolean
  onConfirm: () => void
  onCancel: () => void
  loading?: boolean
  message?: string
}

export interface props {
  cantidadTarjetas: number;
}

export interface ButtonProps {
  text: string;
  url: string;
}
export interface ButtonProp {
  text: string;
}

export interface SearchProps {
  searchText: string
  setSearchText: (text: string) => void
}

export interface searchProp {
  searchText: string
  pasos: number
  pasosFunction: () => void
}


export type TransactionResponse = {
  id: number;
  account_id: number;
  type: string;
  amount: number;
  dated: string;
};

export interface Step1Props {
  increaseStep: () => void
  service: {
    id: number
    name: string
    date: string
    invoice_value?: number
  }
  setNewData: (data: any) => void 
}