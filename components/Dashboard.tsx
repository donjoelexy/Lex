
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { InventoryItem, Transaction } from '../types';

interface DashboardProps {
  inventory: InventoryItem[];
  transactions: Transaction[];
  onShowLowStock: () => void;
}

const KpiCard: React.FC<{ title: string; value: string | number; color: string; onClick?: () => void; }> = ({ title, value, color, onClick }) => (
  <div
    className={`bg-white p-6 rounded-lg shadow-md flex flex-col justify-between ${onClick ? 'cursor-pointer hover:shadow-lg transition-shadow' : ''}`}
    onClick={onClick}
  >
    <h3 className="text-sm font-medium text-gray-500 uppercase">{title}</h3>
    <p className={`text-3xl font-bold ${color}`}>{value}</p>
  </div>
);

export const Dashboard: React.FC<DashboardProps> = ({ inventory, transactions, onShowLowStock }) => {
  const totalInventoryValue = inventory.reduce((sum, item) => sum + item.closingStock * item.unitPrice, 0);
  const lowStockItemsCount = inventory.filter(item => item.status === 'Reorder Needed').length;

  const getTopIssuedItems = () => {
    const itemMap = new Map<string, number>();
    transactions.forEach(t => {
      itemMap.set(t.itemName, (itemMap.get(t.itemName) || 0) + t.quantityIssued);
    });
    return Array.from(itemMap.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, quantity]) => ({ name, quantity }));
  };
  
  const topIssuedItems = getTopIssuedItems();

  const recentActivity = [...transactions]
    .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
    .slice(0, 5);

  return (
    <div className="p-4 md:p-6 space-y-6">
      <h1 className="text-3xl font-bold text-spa-charcoal">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <KpiCard title="Total Inventory Value" value={`₦${totalInventoryValue.toLocaleString()}`} color="text-spa-teal" />
        <KpiCard title="Low Stock Items" value={lowStockItemsCount} color={lowStockItemsCount > 0 ? "text-spa-red" : "text-spa-green"} onClick={onShowLowStock} />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-spa-charcoal mb-4">Top Issued Items</h3>
          {topIssuedItems.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={topIssuedItems} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="quantity" fill="#66B2B2" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-center text-gray-500 py-10">No transaction data available.</p>
          )}
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-spa-charcoal mb-4">Recent Activity</h3>
          <ul className="space-y-3">
            {recentActivity.length > 0 ? recentActivity.map(t => (
              <li key={t.id} className="text-sm text-gray-600 border-l-4 border-spa-beige pl-3">
                <span className="font-semibold">{t.quantityIssued} units</span> of {t.itemName} issued to <span className="font-semibold">{t.issuedTo}</span>
                <p className="text-xs text-gray-400">{t.timestamp.toLocaleDateString()}</p>
              </li>
            )) : <p className="text-center text-gray-500 py-10">No recent transactions.</p>}
          </ul>
        </div>
      </div>
    </div>
  );
};
