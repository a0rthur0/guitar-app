import React from 'react';

interface TabDisplayProps {
  tabs: string[];
}

const TabDisplay: React.FC<TabDisplayProps> = ({ tabs }) => {
  return (
    <div className="tab-display">
      <pre className="tab-content">
        {tabs.join('\n')}
      </pre>
      <button className="copy-button" onClick={() => navigator.clipboard.writeText(tabs.join('\n'))}>
        Copy
      </button>
    </div>
  );
};

export default TabDisplay;