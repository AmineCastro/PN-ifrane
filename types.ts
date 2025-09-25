// Fix: Import ReactNode to resolve type errors.
import type { ReactNode } from 'react';

export interface Feature {
  icon: ReactNode;
  title: string;
  description: string;
  imageUrl: string;
}

export interface Activity {
  id: string;
  label: string;
  icon: ReactNode;
}