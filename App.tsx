
import React, { useState, useCallback } from 'react';
import { InventoryItem, Transaction, View } from './types';
import { mockInventory, mockTransactions } from './data/mockData';
import { InventoryList } from './components/InventoryList';
import { ItemDetails } from './components/ItemDetails';
import { ItemForm } from './components/ItemForm';
import { Dashboard } from './components/Dashboard';

const HomeIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
);

const ArchiveIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" /></svg>
);


const App: React.FC = () => {
  const [inventory, setInventory] = useState<InventoryItem[]>(mockInventory);
  const [transactions, setTransactions] = useState<Transaction[]>(mockTransactions);
  const [currentView, setCurrentView] = useState<View>('DASHBOARD');
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);
  const [lowStockFilter, setLowStockFilter] = useState(false);

  const updateInventoryItem = useCallback((updatedItem: InventoryItem) => {
    setInventory(prev => prev.map(item => item.id === updatedItem.id ? updatedItem : item));
    setSelectedItem(updatedItem); // Keep details view updated
  }, []);

  const calculateStockAndStatus = useCallback((item: InventoryItem): InventoryItem => {
    const closingStock = (item.openingStock + item.itemReceived) - item.itemIssued;
    const status = closingStock <= item.reorderLevel ? 'Reorder Needed' : 'In Stock';
    return { ...item, closingStock, status };
  }, []);

  const handleSaveItem = (itemData: Omit<InventoryItem, 'id' | 'closingStock' | 'status' | 'itemReceived' | 'itemIssued'>, id?: string) => {
    if (id) { // Editing existing item
      const itemToUpdate = inventory.find(i => i.id === id);
      if (itemToUpdate) {
        const updatedRawItem = { ...itemToUpdate, ...itemData };
        const finalItem = calculateStockAndStatus(updatedRawItem);
        updateInventoryItem(finalItem);
        setCurrentView('ITEM_DETAILS');
        setSelectedItem(finalItem);
      }
    } else { // Adding new item
      const newItem: InventoryItem = calculateStockAndStatus({
        id: new Date().getTime().toString(),
        ...itemData,
        itemReceived: 0,
        itemIssued: 0,
        closingStock: 0, // Will be calculated
        status: 'In Stock', // Will be calculated
      });
      setInventory(prev => [...prev, newItem]);
      setCurrentView('INVENTORY_LIST');
    }
  };

  const handleReceiveStock = (itemId: string, quantity: number) => {
    const item = inventory.find(i => i.id === itemId);
    if (item) {
      const updatedRawItem = { ...item, itemReceived: item.itemReceived + quantity };
      const finalItem = calculateStockAndStatus(updatedRawItem);
      updateInventoryItem(finalItem);
    }
  };

  const handleIssueStock = (itemId: string, quantity: number, issuedTo: string) => {
    const item = inventory.find(i => i.id === itemId);
    if (item && item.closingStock >= quantity) {
      const updatedRawItem = { ...item, itemIssued: item.itemIssued + quantity };
      const finalItem = calculateStockAndStatus(updatedRawItem);
      updateInventoryItem(finalItem);

      const newTransaction: Transaction = {
        id: new Date().getTime().toString(),
        itemId,
        itemName: item.itemName,
        quantityIssued: quantity,
        issuedTo,
        timestamp: new Date(),
      };
      setTransactions(prev => [...prev, newTransaction]);
    } else {
        alert("Cannot issue stock. Quantity exceeds closing stock.");
    }
  };

  const renderContent = () => {
    switch (currentView) {
      case 'DASHBOARD':
        return <Dashboard inventory={inventory} transactions={transactions} onShowLowStock={() => { setLowStockFilter(true); setCurrentView('INVENTORY_LIST')}} />;
      case 'INVENTORY_LIST':
        return <InventoryList
          items={inventory}
          onAddItem={() => setCurrentView('ADD_ITEM')}
          onSelectItem={(item) => { setSelectedItem(item); setCurrentView('ITEM_DETAILS'); }}
          lowStockFilter={lowStockFilter}
          setLowStockFilter={setLowStockFilter}
        />;
      case 'ITEM_DETAILS':
        if (!selectedItem) return <p>No item selected</p>;
        return <ItemDetails
          item={selectedItem}
          onBack={() => { setCurrentView('INVENTORY_LIST'); setSelectedItem(null); }}
          onEdit={(item) => { setSelectedItem(item); setCurrentView('EDIT_ITEM'); }}
          onReceiveStock={handleReceiveStock}
          onIssueStock={handleIssueStock}
        />;
      case 'ADD_ITEM':
        return <ItemForm onSave={handleSaveItem} onBack={() => setCurrentView('INVENTORY_LIST')} />;
      case 'EDIT_ITEM':
        return <ItemForm onSave={handleSaveItem} onBack={() => setCurrentView('ITEM_DETAILS')} initialData={selectedItem} />;
      default:
        return <p>Page not found</p>;
    }
  };
  
  const NavButton: React.FC<{
    label: string;
    view: View;
    icon: React.ReactNode;
  }> = ({ label, view, icon }) => {
    const isActive = currentView === view;
    return (
      <button
        onClick={() => setCurrentView(view)}
        className={`flex flex-col items-center justify-center w-full pt-2 pb-1 text-sm ${isActive ? 'text-spa-teal' : 'text-gray-500'}`}
      >
        {icon}
        <span>{label}</span>
      </button>
    );
  };

  return (
    <div className="font-sans text-spa-charcoal min-h-screen max-w-5xl mx-auto bg-spa-beige">
        <main className="pb-16">
            {renderContent()}
        </main>
        <footer className="fixed bottom-0 left-0 right-0 bg-white shadow-[0_-2px_5px_rgba(0,0,0,0.1)] z-40 max-w-5xl mx-auto">
            <div className="flex justify-around">
                <NavButton label="Dashboard" view="DASHBOARD" icon={<HomeIcon className="w-6 h-6 mb-1"/>} />
                <NavButton label="Inventory" view="INVENTORY_LIST" icon={<ArchiveIcon className="w-6 h-6 mb-1"/>}/>
            </div>
        </footer>
    </div>
  );
};

export default App;
