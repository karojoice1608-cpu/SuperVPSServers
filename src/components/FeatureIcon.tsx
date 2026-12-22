import React from 'react';
import {
  Activity,
  Award,
  Briefcase,
  Building2,
  Code2,
  Cpu,
  Database,
  Globe,
  HardDrive,
  Headphones,
  Layers,
  LayoutGrid,
  Lock,
  Monitor,
  Network,
  RefreshCw,
  Rocket,
  Server,
  Shield,
  ShoppingBag,
  Terminal,
  TrendingUp,
  Zap,
} from 'lucide-react';

export const FeatureIcon: React.FC<{ name: string; size?: number }> = ({ name, size = 22 }) => {
  switch (name) {
    case 'cpu':
      return <Cpu size={size} />;
    case 'zap':
      return <Zap size={size} />;
    case 'terminal':
      return <Terminal size={size} />;
    case 'shield':
      return <Shield size={size} />;
    case 'activity':
      return <Activity size={size} />;
    case 'rocket':
      return <Rocket size={size} />;
    case 'trending-up':
      return <TrendingUp size={size} />;
    case 'headphones':
      return <Headphones size={size} />;
    case 'layers':
      return <Layers size={size} />;
    case 'hard-drive':
      return <HardDrive size={size} />;
    case 'server':
      return <Server size={size} />;
    case 'network':
      return <Network size={size} />;
    case 'database':
      return <Database size={size} />;
    case 'lock':
      return <Lock size={size} />;
    case 'refresh-cw':
      return <RefreshCw size={size} />;
    case 'award':
      return <Award size={size} />;
    case 'monitor':
      return <Monitor size={size} />;
    case 'globe':
      return <Globe size={size} />;
    case 'code':
      return <Code2 size={size} />;
    case 'briefcase':
      return <Briefcase size={size} />;
    case 'shopping-bag':
      return <ShoppingBag size={size} />;
    case 'layout':
      return <LayoutGrid size={size} />;
    case 'building':
      return <Building2 size={size} />;
    default:
      return <Server size={size} />;
  }
};
