import React, { useState } from 'react';
import 'tailwindcss/tailwind.css';

type TabProps = {
  tabs: Array<{ id: string, title: string, content: React.ReactNode }>;
};

const Tabs: React.FC<TabProps> = ({ tabs }) => {
  const [activeTab, setActiveTab] = useState<string>(tabs[0].id);

  return (
    <div>
      <div className="border-b border-gray-200">
        <nav className="flex -mb-px">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`mr-8 ${activeTab === tab.id ? 'text-blue-600 border-blue-600' : 'border-transparent text-gray-500'} inline-flex items-center px-1 py-4 text-sm font-medium border-b-2 focus:outline-none`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.title}
            </button>
          ))}
        </nav>
      </div>
      <div className="mt-4">
        {tabs.map(tab => (
          activeTab === tab.id && (
            <div key={tab.id} className="p-4">
              {tab.content}
            </div>
          )
        ))}
      </div>
    </div>
  );
};

export default Tabs;