export type OrderStatus = "pending" | "confirmed" | "delivered" | "returned" | "cancelled" | "exchange";

export type InventoryMovementType =
  | "produced"
  | "return_in"
  | "exchange_in"
  | "sold"
  | "exchange_out"
  | "damaged"
  | "personal_use"
  | "adjustment";

export type ExpenseCategory =
  | "fabric"
  | "manufacturing"
  | "packaging"
  | "marketing"
  | "shipping"
  | "miscellaneous";
