'use client';

import { useState, useMemo, useEffect } from 'react';
import initialData from '../data/review_items.json';
import { ReviewItem, sortItems, Status } from '../lib/types';

const CURRENT_USER = 'alex';

export default function ReviewerWorkspace() {
  const [items, setItems] = useState<ReviewItem[]>(initialData as ReviewItem[]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Simulate loading state
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  // Filter out terminal states and sort by urgency
  const activeQueue = useMemo(() => {
    const active = items.filter(i => !['approved', 'rejected', 'escalated'].includes(i.status));
    return sortItems(active);
  }, [items]);

  const selectedItem = items.find(i => i.id === selectedId);

  // Workflow Action Handler
  const handleAction = (itemId: string, action: 'claim' | 'approve' | 'reject' | 'escalate') => {
    setItems(prev => prev.map(item => {
      if (item.id !== itemId) return item;

      if (action === 'claim' && item.status === 'unassigned') {
        return { ...item, status: 'in_review', assigned_reviewer: CURRENT_USER };
      }
      if (['approve', 'reject', 'escalate'].includes(action) && item.status === 'in_review') {
        const newStatus = action === 'approve' ? 'approved' : action === 'reject' ? 'rejected' : 'escalated';
        return { ...item, status: newStatus as Status };
      }
      return item;
    }));
  };

  if (loading) return <div className="p-10 text-center animate-pulse">Loading Workspace...</div>;

  return (
    <main className="flex h-screen bg-gray-50 text-slate-900">
      {/* Sidebar Queue */}
      <section className="w-1/3 border-r bg-white flex flex-col">
        <header className="p-4 border-b bg-slate-800 text-white">
          <h1 className="font-bold text-lg">Active Queue ({activeQueue.length})</h1>
          <p className="text-xs opacity-70">Reviewing as: {CURRENT_USER}</p>
        </header>
        <div className="overflow-y-auto flex-1">
          {activeQueue.map(item => (
            <button
              key={item.id}
              onClick={() => setSelectedId(item.id)}
              className={`w-full text-left p-4 border-b transition-colors ${selectedId === item.id ? 'bg-blue-50 border-l-4 border-l-blue-600' : 'hover:bg-gray-50'}`}
            >
              <div className="flex justify-between items-start mb-1">
                <span className="text-xs font-mono font-bold text-slate-500">{item.id}</span>
                <span className={`text-[10px] uppercase px-2 py-0.5 rounded-full font-bold ${
                  item.risk_level === 'high' ? 'bg-red-100 text-red-700' : 
                  item.risk_level === 'medium' ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700'
                }`}>
                  {item.risk_level}
                </span>
              </div>
              <h3 className="font-semibold text-sm truncate">{item.title}</h3>
              <div className="flex gap-2 mt-2 items-center">
                <span className={`text-[10px] ${item.customer_tier === 'priority' ? 'text-purple-600 font-bold' : 'text-gray-400'}`}>
                  {item.customer_tier.toUpperCase()}
                </span>
                <span className="text-[10px] text-gray-400">•</span>
                <span className="text-[10px] text-gray-400">{item.status.replace('_', ' ')}</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Detail Panel */}
      <section className="flex-1 flex flex-col">
        {selectedItem ? (
          <>
            <div className="p-8 max-w-2xl">
              <div className="mb-6">
                <h2 className="text-2xl font-bold mb-2">{selectedItem.title}</h2>
                <p className="text-slate-600 leading-relaxed">{selectedItem.summary}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-white p-4 rounded border">
                  <p className="text-xs text-slate-400 uppercase font-bold">Risk Level</p>
                  <p className="capitalize font-medium">{selectedItem.risk_level}</p>
                </div>
                <div className="bg-white p-4 rounded border">
                  <p className="text-xs text-slate-400 uppercase font-bold">Assigned To</p>
                  <p className="capitalize font-medium">{selectedItem.assigned_reviewer || 'Unassigned'}</p>
                </div>
              </div>

              {/* Action Bar */}
              <div className="flex gap-3 border-t pt-6">
                {selectedItem.status === 'unassigned' && (
                  <button 
                    onClick={() => handleAction(selectedItem.id, 'claim')}
                    className="bg-blue-600 text-white px-6 py-2 rounded font-bold hover:bg-blue-700 transition"
                  >
                    Claim Item
                  </button>
                )}

                {selectedItem.status === 'in_review' && (
                  <>
                    <button 
                      onClick={() => handleAction(selectedItem.id, 'approve')}
                      className="bg-green-600 text-white px-4 py-2 rounded font-bold hover:bg-green-700"
                    >
                      Approve
                    </button>
                    <button 
                      onClick={() => handleAction(selectedItem.id, 'reject')}
                      className="bg-red-600 text-white px-4 py-2 rounded font-bold hover:bg-red-700"
                    >
                      Reject
                    </button>
                    <button 
                      onClick={() => handleAction(selectedItem.id, 'escalate')}
                      className="bg-slate-200 text-slate-700 px-4 py-2 rounded font-bold hover:bg-slate-300"
                    >
                      Escalate
                    </button>
                  </>
                )}
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-slate-400">
            Select an item from the queue to start reviewing
          </div>
        )}
      </section>
    </main>
  );
}