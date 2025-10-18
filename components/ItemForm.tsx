
import React, { useState, useEffect } from 'react';
import { InventoryItem } from '../types';
import { ChevronLeftIcon } from './icons/ChevronLeftIcon';

interface ItemFormProps {
  onSave: (item: Omit<InventoryItem, 'id' | 'closingStock' | 'status' | 'itemReceived' | 'itemIssued'>, id?: string) => void;
  onBack: () => void;
  initialData?: InventoryItem | null;
}

export const ItemForm: React.FC<ItemFormProps> = ({ onSave, onBack, initialData }) => {
  const [itemName, setItemName] = useState('');
  const [unit, setUnit] = useState<'ml' | 'pcs' | 'grams' | 'sachets'>('pcs');
  const [openingStock, setOpeningStock] = useState(0);
  const [reorderLevel, setReorderLevel] = useState(0);
  const [unitPrice, setUnitPrice] = useState(0);

  useEffect(() => {
    if (initialData) {
      setItemName(initialData.itemName);
      setUnit(initialData.unit);
      setOpeningStock(initialData.openingStock);
      setReorderLevel(initialData.reorderLevel);
      setUnitPrice(initialData.unitPrice);
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (itemName.trim() === '') return;
    onSave({ itemName, unit, openingStock, reorderLevel, unitPrice }, initialData?.id);
  };
  
  const isEditing = !!initialData;

  return (
    <div className="p-4 md:p-6">
       <header className="flex items-center mb-6">
        <button onClick={onBack} className="p-2 mr-2 rounded-full hover:bg-gray-200">
          <ChevronLeftIcon className="h-6 w-6 text-spa-charcoal" />
        </button>
        <h1 className="text-2xl font-bold text-spa-charcoal">{isEditing ? 'Edit Item' : 'Add New Item'}</h1>
      </header>
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md space-y-4">
        <div>
          <label htmlFor="itemName" className="block text-sm font-medium text-gray-700">Item Name</label>
          <input type="text" id="itemName" value={itemName} onChange={e => setItemName(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-spa-teal focus:border-spa-teal" />
        </div>
        <div>
          <label htmlFor="unit" className="block text-sm font-medium text-gray-700">Unit</label>
          <select id="unit" value={unit} onChange={e => setUnit(e.target.value as any)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-spa-teal focus:border-spa-teal">
            <option value="ml">ml</option>
            <option value="pcs">pcs</option>
            <option value="grams">grams</option>
            <option value="sachets">sachets</option>
          </select>
        </div>
        <div>
          <label htmlFor="openingStock" className="block text-sm font-medium text-gray-700">Opening Stock</label>
          <input type="number" id="openingStock" value={openingStock || ''} onChange={e => setOpeningStock(Number(e.target.value))} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-spa-teal focus:border-spa-teal" disabled={isEditing}/>
        </div>
        <div>
          <label htmlFor="reorderLevel" className="block text-sm font-medium text-gray-700">Reorder Level</label>
          <input type="number" id="reorderLevel" value={reorderLevel || ''} onChange={e => setReorderLevel(Number(e.target.value))} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-spa-teal focus:border-spa-teal" />
        </div>
        <div>
          <label htmlFor="unitPrice" className="block text-sm font-medium text-gray-700">Unit Price (₦)</label>
          <input type="number" id="unitPrice" value={unitPrice || ''} onChange={e => setUnitPrice(Number(e.target.value))} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-spa-teal focus:border-spa-teal" />
        </div>
        <button type="submit" className="w-full bg-spa-teal text-white font-bold py-3 px-4 rounded-lg hover:bg-opacity-90 transition-colors">Save Item</button>
      </form>
    </div>
  );
};
