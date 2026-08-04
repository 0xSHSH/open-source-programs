import {
  Atom,
  Binary,
  Bot,
  Braces,
  BrainCircuit,
  Container,
  Database,
  FileCode,
  FileType2,
  GitBranch,
  GitFork,
  HeartHandshake,
  Hexagon,
  Infinity as InfinityIcon,
  LibraryBig,
  Link2,
  Network,
  Plug,
  ShipWheel,
  Sparkles,
  Terminal,
  Triangle,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const ICONS: Record<string, LucideIcon> = {
  'git-branch': GitBranch,
  github: GitFork,
  terminal: Terminal,
  'heart-handshake': HeartHandshake,
  'file-code': FileCode,
  braces: Braces,
  'file-type-2': FileType2,
  atom: Atom,
  triangle: Triangle,
  hexagon: Hexagon,
  zap: Zap,
  database: Database,
  container: Container,
  'ship-wheel': ShipWheel,
  infinity: InfinityIcon,
  'brain-circuit': BrainCircuit,
  sparkles: Sparkles,
  'library-big': LibraryBig,
  plug: Plug,
  'link-2': Link2,
  bot: Bot,
  network: Network,
  binary: Binary,
};

export function CategoryIcon({ name, className }: { name: string; className?: string }) {
  const Icon = ICONS[name] ?? Sparkles;
  return <Icon className={cn('size-4', className)} aria-hidden />;
}
