'use client';

import { useStore } from '@/store';
import { ConsultView } from '@/features/lca/components/ConsultView';
import { ReportView } from '@/features/lca/components/ReportView';

export default function LcaPage() {
  const activeTab = useStore((state) => state.activeTab);
  const setActiveTab = useStore((state) => state.setActiveTab);

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      <div className="bg-white border-b border-gray-200 p-4">
        <nav className="flex gap-4">
          <button
            onClick={() => setActiveTab('consult')}
            className={`px-4 py-2 rounded ${activeTab === 'consult' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
          >
            Consult
          </button>
          <button
            onClick={() => setActiveTab('report')}
            className={`px-4 py-2 rounded ${activeTab === 'report' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
          >
            Report
          </button>
        </nav>
      </div>
      <div className="flex-1 overflow-hidden">
        {activeTab === 'consult' ? <ConsultView /> : <ReportView />}
      </div>
    </div>
  );
}
