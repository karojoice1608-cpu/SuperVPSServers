import React from 'react';
import { Terminal } from 'lucide-react';

interface LogoProps {
  compact?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ compact = false }) => {
  return (
    <span className="sls-brand-wrap">
      <span className="sls-brand-icon" aria-hidden="true">
        <Terminal size={compact ? 18 : 20} strokeWidth={2.5} />
      </span>
      <span className="sls-brand-text">
        <span className="sls-brand-name">
          Super<span className="sls-brand-accent">VPS</span>Servers.com
        </span>
        <span className="sls-brand-sub">POWERED BY CELEXSA</span>
      </span>
    </span>
  );
};
