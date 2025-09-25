export interface SaleModel {
  productId: number;
  companyId: number;
  is_reversal: boolean;
  value: number;
}

export interface RefundModel {
  productId: number;
  companyId: number;
  is_reversal: boolean;
  value: number;
}

export interface TransacationModel {
  sale: SaleModel;
  refund: RefundModel;
}

export interface InvoiceModel {
  invoiceId: number;
  transacation: TransacationModel;
}