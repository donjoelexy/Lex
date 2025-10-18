
import React, { useState, useMemo } from 'react';
import { InventoryItem } from '../types';
import { PlusIcon } from './icons/PlusIcon';
import { SearchIcon } from './icons/SearchIcon';

interface InventoryListProps {
  items: InventoryItem[];
  onAddItem: () => void;
  onSelectItem: (item: InventoryItem) => void;
  lowStockFilter: boolean;
  setLowStockFilter: (value: boolean) => void;
}

const ItemCard: React.FC<{ item: InventoryItem; onClick: () => void; }> = ({ item, onClick }) => {
  const statusColor = item.status === 'In Stock' ? 'bg-spa-green/20 text-spa-green' : 'bg-spa-red/20 text-spa-red';
  return (
    <div onClick={onClick} className="bg-white rounded-lg shadow-md p-4 cursor-pointer hover:shadow-xl transition-shadow duration-300">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-bold text-lg text-spa-charcoal">{item.itemName}</h3>
          <p className="text-gray-500">Closing Stock: <span className="font-semibold">{item.closingStock} {item.unit}</span></p>
        </div>
        <span className={`px-3 py-1 text-xs font-semibold rounded-full ${statusColor}`}>
          {item.status}
        </span>
      </div>
    </div>
  );
};

export const InventoryList: React.FC<InventoryListProps> = ({ items, onAddItem, onSelectItem, lowStockFilter, setLowStockFilter }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredItems = useMemo(() => {
    return items.filter(item => {
      const matchesSearch = item.itemName.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFilter = !lowStockFilter || item.status === 'Reorder Needed';
      return matchesSearch && matchesFilter;
    });
  }, [items, searchTerm, lowStockFilter]);

  return (
    <div className="relative min-h-screen">
      <div className="p-4 md:p-6">
        <h1 className="text-3xl font-bold text-spa-charcoal mb-4">Inventory</h1>
        <div className="sticky top-0 bg-spa-beige py-2 z-10">
          <div className="relative">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search for items..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-spa-teal"
            />
          </div>
            {lowStockFilter && (
                <div className="mt-2 flex items-center">
                    <p className="text-sm text-spa-red font-semibold">Showing low stock items.</p>
                    <button onClick={() => setLowStockFilter(false)} className="ml-2 text-xs text-blue-500 hover:underline">Clear Filter</button>
                </div>
            )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4 pb-20">
          {filteredItems.map(item => (
            <ItemCard key={item.id} item={item} onClick={() => onSelectItem(item)} />
          ))}
        </div>
      </div>
      <button
        onClick={onAddItem}
        className="fixed bottom-20 right-6 bg-spa-teal text-white p-4 rounded-full shadow-lg hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-spa-teal"
        aria-label="Add new item"
      >
        <PlusIcon className="h-8 w-8" />
      </button>
    </div>
  );
};
