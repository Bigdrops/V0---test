export type RowType = 'standard' | 'group_header'
export type ColumnDataType = 'text' | 'number' | 'install_rate' | 'vat_rate' | 'discount_rate'
export type DiscountType = 'fixed' | 'percent'
export type WhtType = 'fixed' | 'percent'

export interface CustomDataMap {
  [key: string]: string | number | null | undefined
}

export interface InvoiceItem {
  id?: string | null
  _uiKey?: string
  invoice_id?: string | null
  description?: string
  sub_description?: string
  make?: string
  quantity?: number
  unit?: string
  unit_price?: number
  amount?: number
  install_rate?: number | null
  install_rate_override?: boolean
  vat_rate?: number | null
  discount_rate?: number | null
  row_type?: RowType
  group_id?: string | null
  group_name?: string
  sort_order?: number
  image_url?: string | null
  custom_data?: CustomDataMap
}

export interface InvoiceGroup {
  id: string
  name: string
  showSubtotal: boolean
}

export interface ExtraCharge {
  id: string
  label: string
  value: number
  withTax: boolean
}

export interface ColumnConfig {
  key: string
  label: string
  type?: ColumnDataType
  visible?: boolean
  removable?: boolean
  includeInTotal?: boolean
  formula?: string
}

export interface InvoiceAttachment {
  id: string
  label?: string
  name?: string
  url?: string
}

export interface Invoice {
  invoice_number?: string
  po_number?: string
  client_id?: string | null
  client_name?: string
  issue_date?: string | null
  due_date?: string | null
  status?: string
  document_type?: string
  payment_terms?: string
  custom_payment_terms?: string
  notes?: string
  terms?: string
  workmanship?: number
  transportation?: number
  shipping?: number
  discount?: number
  vat?: number
  wht?: number
  invoice_title?: string
  work_duration?: string
}

export interface CalculationResult {
  rawSubtotal: number
  installRateTotal: number
  vatAmount: number
  discountAmount: number
  grandTotal: number
  whtAmount: number
  totalPayable: number
  customColTotal: number
  extraWithTax: number
  extraWithoutTax: number
  fixedChargesTotal: number
}

export const BUILTIN_COLUMNS: ColumnConfig[] = [
  { key: 'make', label: 'Make', visible: true, removable: false },
  { key: 'unit', label: 'Unit', visible: true, removable: false },
  { key: 'install_rate', label: 'Install Rate', type: 'install_rate', visible: true, removable: false, includeInTotal: true, formula: '' },
  { key: 'vat_rate', label: 'VAT Rate', type: 'vat_rate', visible: false, removable: false },
  { key: 'discount_rate', label: 'Discount Rate', type: 'discount_rate', visible: false, removable: false },
]

export function makeEmptyItem(): InvoiceItem {
  return {
    _uiKey: 'item_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7),
    description: '',
    sub_description: '',
    make: '',
    quantity: 1,
    unit: '',
    unit_price: 0,
    install_rate: null,
    install_rate_override: false,
    vat_rate: null,
    discount_rate: null,
    row_type: 'standard',
    group_id: null,
    group_name: '',
    sort_order: 0,
    image_url: null,
    custom_data: {},
  }
}

export function makeEmptyGroup(name = ''): InvoiceGroup {
  return {
    id: 'grp_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7),
    name: name || `Group ${Date.now() % 1000}`,
    showSubtotal: false,
  }
}

export function makeExtraCharge(): ExtraCharge {
  return {
    id: 'charge_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7),
    label: '',
    value: 0,
    withTax: true,
  }
}
