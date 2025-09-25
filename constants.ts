import React from 'react';
import type { Feature, Activity } from './types';

// SVG Icons for features and activities
// Fix: Replaced JSX with React.createElement to avoid syntax errors in a .ts file.
const TreeIcon = () => React.createElement('svg', {
    xmlns: "http://www.w3.org/2000/svg", className: "h-12 w-12 text-emerald-600", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", strokeWidth: 1.5
}, React.createElement('path', {
    strokeLinecap: "round", strokeLinejoin: "round", d: "M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
}));

// Fix: Replaced JSX with React.createElement to avoid syntax errors in a .ts file.
const MonkeyIcon = () => React.createElement('svg', {
    xmlns: "http://www.w3.org/2000/svg", className: "h-12 w-12 text-emerald-600", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", strokeWidth: 1.5
}, React.createElement('path', {
    strokeLinecap: "round", strokeLinejoin: "round", d: "M12 11c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm0 0v7m-4-7h8m-8 7h8"
}), React.createElement('path', {
    strokeLinecap: "round", strokeLinejoin: "round", d: "M8 14s-1.333 1-4 1m16 0s-2.667-1-4-1"
}));

// Fix: Replaced JSX with React.createElement to avoid syntax errors in a .ts file.
const LakeIcon = () => React.createElement('svg', {
    xmlns: "http://www.w3.org/2000/svg", className: "h-12 w-12 text-emerald-600", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", strokeWidth: 1.5
}, React.createElement('path', {
    strokeLinecap: "round", strokeLinejoin: "round", d: "M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"
}));

// Fix: Replaced JSX with React.createElement to avoid syntax errors in a .ts file.
const HikeIcon = () => React.createElement('svg', {
    xmlns: "http://www.w3.org/2000/svg", className: "h-8 w-8", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", strokeWidth: 2
}, React.createElement('path', {
    strokeLinecap: "round", strokeLinejoin: "round", d: "M13 7l5 5m0 0l-5 5m5-5H6"
}));

// Fix: Replaced JSX with React.createElement to avoid syntax errors in a .ts file.
const BirdIcon = () => React.createElement('svg', {
    xmlns: "http://www.w3.org/2000/svg", className: "h-8 w-8", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", strokeWidth: 2
}, React.createElement('path', {
    strokeLinecap: "round", strokeLinejoin: "round", d: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
}));

// Fix: Replaced JSX with React.createElement to avoid syntax errors in a .ts file.
const PicnicIcon = () => React.createElement('svg', {
    xmlns: "http://www.w3.org/2000/svg", className: "h-8 w-8", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", strokeWidth: 2
}, React.createElement('path', {
    strokeLinecap: "round", strokeLinejoin: "round", d: "M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h4a2 2 0 012 2v2m-6 0h6"
}));

// Fix: Replaced JSX with React.createElement to avoid syntax errors in a .ts file.
const PhotoIcon = () => React.createElement('svg', {
    xmlns: "http://www.w3.org/2000/svg", className: "h-8 w-8", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", strokeWidth: 2
}, React.createElement('path', {
    strokeLinecap: "round", strokeLinejoin: "round", d: "M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
}), React.createElement('path', {
    strokeLinecap: "round", strokeLinejoin: "round", d: "M15 13a3 3 0 11-6 0 3 3 0 016 0z"
}));


export const NAV_LINKS = [
    { id: 'accueil', label: 'Accueil' },
    { id: 'decouvrir', label: 'Découvrir' },
    { id: 'activites', label: 'Activités' },
    { id: 'galerie', label: 'Galerie' },
];

export const FEATURES: Feature[] = [
  {
    // Fix: Replaced JSX with React.createElement to avoid syntax errors in a .ts file.
    icon: React.createElement(TreeIcon),
    title: 'Forêts de Cèdres de l\'Atlas',
    description: 'Explorez des forêts millénaires, foyer du majestueux cèdre de l\'Atlas, un symbole de la région.',
    imageUrl: 'https://picsum.photos/seed/cedar/600/400',
  },
  {
    // Fix: Replaced JSX with React.createElement to avoid syntax errors in a .ts file.
    icon: React.createElement(MonkeyIcon),
    title: 'Macaques de Barbarie',
    description: 'Observez les dernières populations de singes magots en liberté, une expérience inoubliable.',
    imageUrl: 'https://picsum.photos/seed/macaque/600/400',
  },
  {
    // Fix: Replaced JSX with React.createElement to avoid syntax errors in a .ts file.
    icon: React.createElement(LakeIcon),
    title: 'Lacs et Rivières',
    description: 'Découvrez des lacs d\'altitude aux eaux pures et des rivières scintillantes, parfaits pour se ressourcer.',
    imageUrl: 'https://picsum.photos/seed/lake/600/400',
  },
];


export const ACTIVITIES: Activity[] = [
  // Fix: Replaced JSX with React.createElement to avoid syntax errors in a .ts file.
  { id: 'Randonnée', label: 'Randonnée', icon: React.createElement(HikeIcon) },
  { id: 'Ornithologie', label: 'Ornithologie', icon: React.createElement(BirdIcon) },
  { id: 'Pique-nique', label: 'Pique-nique', icon: React.createElement(PicnicIcon) },
  { id: 'Photographie', label: 'Photographie', icon: React.createElement(PhotoIcon) },
];

export const GALLERY_IMAGES = [
    { src: 'https://picsum.photos/seed/gallery1/800/600', span: 'row' },
    { src: 'https://picsum.photos/seed/gallery2/800/600', span: 'col' },
    { src: 'https://picsum.photos/seed/gallery3/800/600', span: '' },
    { src: 'https://picsum.photos/seed/gallery4/800/600', span: '' },
    { src: 'https://picsum.photos/seed/gallery5/800/600', span: 'col' },
];