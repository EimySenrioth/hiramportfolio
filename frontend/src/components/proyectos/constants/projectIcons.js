import {
  Activity,
  BookOpen,
  Bot,
  Cloud,
  Cpu,
  Database,
  Fingerprint,
  Globe,
  Layers,
  Lock,
  Send,
  Server,
  Shield,
  Sparkles,
  Terminal,
  Workflow,
} from 'lucide-react';
import { CameraRingIcon } from '../components/ProjectIcons/CameraRingIcon.jsx';

export const PROJECT_ICON_MAP = {
  shield: Shield,
  layers: Layers,
  lock: Lock,
  send: Send,
  terminal: Terminal,
  activity: Activity,
  cloud: Cloud,
  workflow: Workflow,
  cpu: Cpu,
  sparkles: Sparkles,
  database: Database,
  server: Server,
  book: BookOpen,
  globe: Globe,
  fingerprint: Fingerprint,
  bot: Bot,
  camera_ring: CameraRingIcon,
};

export const DEFAULT_PROJECT_ICON = Layers;
