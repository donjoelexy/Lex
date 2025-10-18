
import { InventoryItem, Transaction } from '../types';

function calculateClosingStock(item: Omit<InventoryItem, 'closingStock' | 'status'>): Pick<InventoryItem, 'closingStock' | 'status'> {
  const closingStock = (item.openingStock + item.itemReceived) - item.itemIssued;
  const status = closingStock <= item.reorderLevel ? 'Reorder Needed' : 'In Stock';
  return { closingStock, status };
}

const baseItems: Omit<InventoryItem, 'closingStock' | 'status'>[] = [
  { id: '1', itemName: 'Lavender Massage Oil', unit: 'ml', openingStock: 1000, itemReceived: 500, itemIssued: 750, reorderLevel: 200, unitPrice: 50 },
  { id: '2', itemName: 'Exfoliating Face Scrub', unit: 'grams', openingStock: 500, itemReceived: 200, itemIssued: 600, reorderLevel: 100, unitPrice: 150 },
  { id: '3', itemName: 'Hydrating Face Masks', unit: 'pcs', openingStock: 100, itemReceived: 50, itemIssued: 80, reorderLevel: 25, unitPrice: 500 },
  { id: '4', itemName: 'Aromatherapy Candles', unit: 'pcs', openingStock: 50, itemReceived: 20, itemIssued: 65, reorderLevel: 10, unitPrice: 1200 },
  { id: '5', itemName: 'Herbal Tea Bags', unit: 'sachets', openingStock: 200, itemReceived: 100, itemIssued: 120, reorderLevel: 50, unitPrice: 20 },
  { id: '6', itemName: 'Argan Oil', unit: 'ml', openingStock: 500, itemReceived: 250, itemIssued: 300, reorderLevel: 150, unitPrice: 80 },
];

export const mockInventory: InventoryItem[] = baseItems.map(item => ({
  ...item,
  ...calculateClosingStock(item),
}));


export const mockTransactions: Transaction[] = [
  { id: 't1', itemId: '1', itemName: 'Lavender Massage Oil', quantityIssued: 50, issuedTo: 'Bisi', timestamp: new Date('2023-10-26T10:00:00Z') },
  { id: 't2', itemId: '3', itemName: 'Hydrating Face Masks', quantityIssued: 10, issuedTo: 'Ada', timestamp: new Date('2023-10-26T11:30:00Z') },
  { id: 't3', itemId: '2', itemName: 'Exfoliating Face Scrub', quantityIssued: 100, issuedTo: 'Bisi', timestamp: new Date('2023-10-25T14:00:00Z') },
  { id: 't4', itemId: '4', itemName: 'Aromatherapy Candles', quantityIssued: 5, issuedTo: 'Chioma', timestamp: new Date() },
  { id: 't5', itemId: '1', itemName: 'Lavender Massage Oil', quantityIssued: 100, issuedTo: 'Ada', timestamp: new Date() },
];
