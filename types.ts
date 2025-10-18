
export interface InventoryItem {
  id: string;
  itemName: string;
  unit: 'ml' | 'pcs' | 'grams' | 'sachets';
  openingStock: number;
  itemReceived: number;
  itemIssued: number;
  closingStock: number;
  reorderLevel: number;
  status: 'In Stock' | 'Reorder Needed';
  unitPrice: number;
}

export interface Transaction {
  id: string;
  itemId: string;
  itemName: string;
  quantityIssued: number;
  issuedTo: string;
  timestamp: Date;
}

export type View = 'DASHBOARD' | 'INVENTORY_LIST' | 'ITEM_DETAILS' | 'ADD_ITEM' | 'EDIT_ITEM';
