
import React, { useState } from 'react';
import { InventoryItem } from '../types';
import { ChevronLeftIcon } from './icons/ChevronLeftIcon';
import { Modal } from './Modal';

interface ItemDetailsProps {
  item: InventoryItem;
  onBack: () => void;
  onEdit: (item: InventoryItem) => void;
  onReceiveStock: (itemId: string, quantity: number) => void;
  onIssueStock: (itemId: string, quantity: number, issuedTo: string) => void;
}

const DetailRow: React.FC<{ label: string; value: string | number; unit?: string }> = ({ label, value, unit }) => (
  <div className="flex justify-between py-3 border-b border-spa-beige">
    <span className="text-gray-500">{label}</span>
    <span className="font-semibold text-spa-charcoal">{value} {unit}</span>
  </div>
);

export const ItemDetails: React.FC<ItemDetailsProps> = ({ item, onBack, onEdit, onReceiveStock, onIssueStock }) => {
  const [isReceiveModalOpen, setReceiveModalOpen] = useState(false);
  const [isIssueModalOpen, setIssueModalOpen] = useState(false);
  const [quantity, setQuantity] = useState(0);
  const [issuedTo, setIssuedTo] = useState('');

  const handleReceiveSubmit = () => {
    if (quantity > 0) {
      onReceiveStock(item.id, quantity);
      setReceiveModalOpen(false);
      setQuantity(0);
    }
  };
  
  const handleIssueSubmit = () => {
    if (quantity > 0 && issuedTo.trim() !== '') {
      onIssueStock(item.id, quantity, issuedTo);
      setIssueModalOpen(false);
      setQuantity(0);
      setIssuedTo('');
    }
  };

  const statusColor = item.status === 'In Stock' ? 'text-spa-green' : 'text-spa-red';

  return (
    <div className="p-4 md:p-6">
      <header className="flex items-center mb-6">
        <button onClick={onBack} className="p-2 mr-2 rounded-full hover:bg-gray-200">
          <ChevronLeftIcon className="h-6 w-6 text-spa-charcoal" />
        </button>
        <h1 className="text-2xl font-bold text-spa-charcoal">{item.itemName}</h1>
      </header>
      <div className="bg-white rounded-lg shadow-md p-6">
        <DetailRow label="Unit" value={item.unit} />
        <DetailRow label="Opening Stock" value={item.openingStock} unit={item.unit} />
        <DetailRow label="Item Received" value={item.itemReceived} unit={item.unit} />
        <DetailRow label="Item Issued" value={item.itemIssued} unit={item.unit} />
        <DetailRow label="Closing Stock" value={item.closingStock} unit={item.unit} />
        <DetailRow label="Reorder Level" value={item.reorderLevel} unit={item.unit} />
        <DetailRow label="Unit Price" value={`₦${item.unitPrice.toLocaleString()}`} />
         <div className="flex justify-between py-3">
            <span className="text-gray-500">Status</span>
            <span className={`font-bold ${statusColor}`}>{item.status}</span>
        </div>
      </div>
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <button onClick={() => setReceiveModalOpen(true)} className="w-full bg-spa-teal text-white font-bold py-3 px-4 rounded-lg hover:bg-opacity-90 transition-colors">Receive Stock</button>
        <button onClick={() => setIssueModalOpen(true)} className="w-full bg-spa-amber text-white font-bold py-3 px-4 rounded-lg hover:bg-opacity-90 transition-colors">Issue Stock</button>
        <button onClick={() => onEdit(item)} className="w-full bg-gray-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-opacity-90 transition-colors">Edit Item</button>
      </div>
      
      {/* Receive Stock Modal */}
      <Modal isOpen={isReceiveModalOpen} onClose={() => setReceiveModalOpen(false)} title="Receive Stock">
        <div>
          <label htmlFor="quantityReceived" className="block text-sm font-medium text-gray-700">Quantity Received</label>
          <input
            type="number"
            id="quantityReceived"
            value={quantity || ''}
            onChange={(e) => setQuantity(parseInt(e.target.value, 10))}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-spa-teal focus:border-spa-teal"
            placeholder="0"
          />
          <button onClick={handleReceiveSubmit} className="mt-4 w-full bg-spa-teal text-white font-bold py-2 px-4 rounded-lg hover:bg-opacity-90">Confirm</button>
        </div>
      </Modal>

      {/* Issue Stock Modal */}
      <Modal isOpen={isIssueModalOpen} onClose={() => setIssueModalOpen(false)} title="Issue Stock">
        <div className="space-y-4">
          <div>
            <label htmlFor="quantityIssued" className="block text-sm font-medium text-gray-700">Quantity Issued</label>
            <input
              type="number"
              id="quantityIssued"
              value={quantity || ''}
              onChange={(e) => setQuantity(parseInt(e.target.value, 10))}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-spa-teal focus:border-spa-teal"
              placeholder="0"
            />
          </div>
           <div>
            <label htmlFor="issuedTo" className="block text-sm font-medium text-gray-700">Issued To</label>
            <input
              type="text"
              id="issuedTo"
              value={issuedTo}
              onChange={(e) => setIssuedTo(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-spa-teal focus:border-spa-teal"
              placeholder="Staff name"
            />
          </div>
          <button onClick={handleIssueSubmit} className="w-full bg-spa-teal text-white font-bold py-2 px-4 rounded-lg hover:bg-opacity-90">Confirm Issue</button>
        </div>
      </Modal>

    </div>
  );
};
