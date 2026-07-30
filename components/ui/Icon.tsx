"use client";

import React from 'react';
import * as Icons from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

/**
 * Helper function that turns strings like "help-circle" or "help_circle" into "HelpCircle" (PascalCase).
 */
const toPascalCase = (str: string) => {
  if (!str) return '';
  return str
    .split(/[-_]/)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join('');
};

/**
 * Fallback mapping for icon names that changed between different versions of `lucide-react`.
 */
const ICON_FALLBACKS: Record<string, string[]> = {
  HelpCircle: ['CircleHelp', 'HelpCircle', 'QuestionMarkCircle'],
  AlertCircle: ['CircleAlert', 'AlertCircle', 'AlertTriangle'],
  MinusCircle: ['CircleMinus', 'MinusCircle', 'Minus'],
  XCircle: ['CircleX', 'XCircle', 'X'],
  PauseCircle: ['CirclePause', 'PauseCircle', 'Pause'],
  CheckCircle2: ['CircleCheckBig', 'CheckCircle2', 'CheckCircle', 'Check'],
  CheckCircle: ['CircleCheck', 'CheckCircle', 'Check'],
  FilePlus: ['SquarePlus', 'FilePlus', 'Plus'],
  CheckSquare: ['SquareCheck', 'CheckSquare', 'Check'],
  Building2: ['Building2', 'Building', 'Landmark'],
  CalendarClock: ['CalendarClock', 'Calendar'],
  CalendarDays: ['CalendarDays', 'Calendar'],
  CalendarSearch: ['CalendarSearch', 'Calendar'],
  SendHorizonal: ['SendHorizontal', 'SendHorizonal', 'Send'],
};

interface IconProps {
  name: string;
  className?: string;
  onClick?: (e: React.MouseEvent) => void;
}

/**
 * Dynamic Icon Component
 * 
 * Safely resolves and renders any Lucide React icon string with name normalization 
 * and fallback alias support.
 */
export default function Icon({ name, className, onClick }: IconProps) {
  if (!name) return null;
  const pascalName = toPascalCase(name);
  const iconRegistry = Icons as unknown as Record<string, LucideIcon | undefined>;

  // 1. Direct lookup in lucide-react exports
  let ResolvedIcon = iconRegistry[pascalName] || iconRegistry[name];

  // 2. Check fallback alias list if unresolved
  if (!ResolvedIcon && ICON_FALLBACKS[pascalName]) {
    for (const fallback of ICON_FALLBACKS[pascalName]) {
      if (iconRegistry[fallback]) {
        ResolvedIcon = iconRegistry[fallback];
        break;
      }
    }
  }

  // 3. Fallback to default generic icon
  ResolvedIcon = ResolvedIcon || iconRegistry.CircleHelp || iconRegistry.HelpCircle || Icons.Square;

  return <ResolvedIcon className={className} onClick={onClick} />;
}
