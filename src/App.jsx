import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  AlertTriangle,
  X,
  Package,
  ChevronRight,
  Dices,
  Skull,
  Search,
  Target,
  Compass,
  Check,
  Palette,
  Download,
  Upload,
  RotateCcw
} from 'lucide-react';

// ==========================================
// CONSTANTES & CONFIGURATION NEXUSLOCKE
// ==========================================
const DDRAGON_VERSION = '16.23.1';
const DDRAGON_SQUARE_BASE = `https://ddragon.leagueoflegends.com/cdn/${DDRAGON_VERSION}/img/champion`;

const REGION_THEMES = {
  shadowIsles: {
    id: 'shadowIsles',
    name: 'Les Îles Obscures',
    icon: '👻',
    pageBg: 'bg-[#040a08]',
    headerBg: 'bg-[#06110e]',
    cardBg: 'bg-[#081612]',
    subCardBg: 'bg-[#050d0b]',
    border: 'border-emerald-500/40',
    subBorder: 'border-[#15332b]',
    accentText: 'text-teal-300',
    badgeBg: 'bg-[#0d261f] border-emerald-500/50 text-emerald-100',
    primaryBtn: 'bg-gradient-to-r from-emerald-700 to-teal-600 hover:from-emerald-600 hover:to-teal-500 border border-emerald-400/70 text-white shadow-[0_0_12px_rgba(16,185,129,0.3)]',
    selectedCard: 'border-emerald-400 bg-[#0d261f] ring-2 ring-emerald-400/50'
  },
  demacia: {
    id: 'demacia',
    name: 'Demacia',
    icon: '🛡️',
    pageBg: 'bg-[#050b1a]',
    headerBg: 'bg-[#081229]',
    cardBg: 'bg-[#0b1736]',
    subCardBg: 'bg-[#060e22]',
    border: 'border-amber-400/50',
    subBorder: 'border-blue-900/70',
    accentText: 'text-amber-300',
    badgeBg: 'bg-blue-950/90 border-amber-400/60 text-amber-100',
    primaryBtn: 'bg-gradient-to-r from-blue-700 to-amber-600 hover:from-blue-600 hover:to-amber-500 border border-amber-300/70 text-white shadow-[0_0_12px_rgba(251,191,36,0.3)]',
    selectedCard: 'border-amber-400 bg-blue-950/90 ring-2 ring-amber-400/50'
  },
  noxus: {
    id: 'noxus',
    name: 'Noxus',
    icon: '🪓',
    pageBg: 'bg-[#0e0406]',
    headerBg: 'bg-[#17070a]',
    cardBg: 'bg-[#1f0a0e]',
    subCardBg: 'bg-[#120508]',
    border: 'border-red-600/50',
    subBorder: 'border-red-950',
    accentText: 'text-red-400',
    badgeBg: 'bg-red-950/90 border-red-500/60 text-red-100',
    primaryBtn: 'bg-gradient-to-r from-red-800 to-rose-700 hover:from-red-700 hover:to-rose-600 border border-red-400/70 text-white shadow-[0_0_12px_rgba(220,38,38,0.35)]',
    selectedCard: 'border-red-500 bg-red-950/90 ring-2 ring-red-500/50'
  },
  freljord: {
    id: 'freljord',
    name: 'Freljord',
    icon: '❄️',
    pageBg: 'bg-[#040c14]',
    headerBg: 'bg-[#071524]',
    cardBg: 'bg-[#0a1d30]',
    subCardBg: 'bg-[#05101c]',
    border: 'border-cyan-400/50',
    subBorder: 'border-sky-900/70',
    accentText: 'text-cyan-300',
    badgeBg: 'bg-sky-950/90 border-cyan-400/60 text-cyan-100',
    primaryBtn: 'bg-gradient-to-r from-sky-700 to-cyan-600 hover:from-sky-600 hover:to-cyan-500 border border-cyan-300/70 text-white shadow-[0_0_12px_rgba(34,211,238,0.3)]',
    selectedCard: 'border-cyan-400 bg-sky-950/90 ring-2 ring-cyan-400/50'
  },
  ionia: {
    id: 'ionia',
    name: 'Ionia',
    icon: '🌸',
    pageBg: 'bg-[#0e0614]',
    headerBg: 'bg-[#170a21]',
    cardBg: 'bg-[#200e2e]',
    subCardBg: 'bg-[#12071b]',
    border: 'border-pink-400/50',
    subBorder: 'border-fuchsia-950',
    accentText: 'text-pink-300',
    badgeBg: 'bg-fuchsia-950/90 border-pink-400/60 text-pink-100',
    primaryBtn: 'bg-gradient-to-r from-fuchsia-700 to-pink-600 hover:from-fuchsia-600 hover:to-pink-500 border border-pink-300/70 text-white shadow-[0_0_12px_rgba(244,114,182,0.3)]',
    selectedCard: 'border-pink-400 bg-fuchsia-950/90 ring-2 ring-pink-400/50'
  },
  piltoverZaun: {
    id: 'piltoverZaun',
    name: 'Piltover & Zaun',
    icon: '⚙️',
    pageBg: 'bg-[#060c12]',
    headerBg: 'bg-[#0a141e]',
    cardBg: 'bg-[#0e1c29]',
    subCardBg: 'bg-[#070f17]',
    border: 'border-amber-400/50',
    subBorder: 'border-emerald-900/70',
    accentText: 'text-lime-300',
    badgeBg: 'bg-slate-900 border-amber-400/60 text-amber-200',
    primaryBtn: 'bg-gradient-to-r from-amber-600 to-emerald-600 hover:from-amber-500 hover:to-emerald-500 border border-amber-300/70 text-white shadow-[0_0_12px_rgba(251,191,36,0.3)]',
    selectedCard: 'border-lime-400 bg-emerald-950/80 ring-2 ring-amber-400/50'
  },
  bilgewater: {
    id: 'bilgewater',
    name: 'Bilgewater',
    icon: '🏴‍☠️',
    pageBg: 'bg-[#0f0905]',
    headerBg: 'bg-[#180e08]',
    cardBg: 'bg-[#22140b]',
    subCardBg: 'bg-[#130b06]',
    border: 'border-orange-500/50',
    subBorder: 'border-amber-950',
    accentText: 'text-amber-400',
    badgeBg: 'bg-amber-950/90 border-orange-400/60 text-amber-100',
    primaryBtn: 'bg-gradient-to-r from-orange-700 to-teal-700 hover:from-orange-600 hover:to-teal-600 border border-orange-400/70 text-white shadow-[0_0_12px_rgba(249,115,22,0.3)]',
