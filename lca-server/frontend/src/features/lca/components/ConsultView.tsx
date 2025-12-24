import { Send } from 'lucide-react';
import { useStore } from '@/store';
import { ChecklistItem } from './ChecklistItem';
import { ChatBubble } from './ChatBubble';

export function ConsultView() {
  const chatInput = useStore((state) => state.chatInput);
  const setChatInput = useStore((state) => state.setChatInput);

  const handleSend = () => {
    if (chatInput.trim()) {
      console.log('Sending:', chatInput);
      setChatInput('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex h-full">
      <div className="w-1/2 flex flex-col h-full bg-white border-r border-gray-200">
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-lg text-gray-900 mb-3">
            IFRS S2 Required Information Checklist
          </h2>
          <ul className="space-y-2">
            <ChecklistItem
              status="complete"
              text="S2-5: Governance (Supervision)"
            />
            <ChecklistItem
              status="in-progress"
              text="S2-7: Risk and Opportunity"
            />
            <ChecklistItem
              status="incomplete"
              text="S2-15: Scenario Analysis"
            />
            <ChecklistItem
              status="incomplete"
              text="Scope 1, 2, 3 Emissions"
            />
          </ul>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          <ChatBubble type="system">
            Step 1: TCFD Report.pdf (7.8MB) uploaded
          </ChatBubble>

          <ChatBubble type="ai">
            <p>
              Step 2: Paragraph analysis and missing information identification completed.
            </p>
          </ChatBubble>
        </div>

        <div className="p-4 bg-gray-50 border-t border-gray-200">
          <div className="flex items-center space-x-3">
            <textarea
              rows={1}
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 p-3 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Answer AI questions or ask questions..."
            />
            <button
              onClick={handleSend}
              className="bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Send size={24} />
            </button>
          </div>
        </div>
      </div>

      <div className="w-1/2 flex flex-col h-full bg-gray-50 overflow-y-auto">
        <div className="p-6">
          <h2 className="text-xl text-gray-900 mb-4">
            Real-time Report Paragraph Preview
          </h2>
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <p className="text-gray-700">Preview content will appear here</p>
          </div>
        </div>
      </div>
    </div>
  );
}
