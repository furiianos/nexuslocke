import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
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
  RotateCcw
} from 'lucide-react';
import { 
  signUpWithEmail,
  signInWithEmail,
  signInWithGoogle,
  signOut,
   getMyProfile,
   getMyGameState,
  saveMyGameState,
  setMyUsername,
  getCommunityLeaderboard,
  getCommunityPlayers
} from './lib/cloudApi.js';

import { supabase, isCloudConfigured } from './lib/supabase.js';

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
    selectedCard: 'border-orange-400 bg-amber-950/90 ring-2 ring-orange-400/50'
  },
  shurima: {
    id: 'shurima',
    name: 'Shurima',
    icon: '☀️',
    pageBg: 'bg-[#100b04]',
    headerBg: 'bg-[#1a1206]',
    cardBg: 'bg-[#241908]',
    subCardBg: 'bg-[#140e05]',
    border: 'border-yellow-500/50',
    subBorder: 'border-yellow-950',
    accentText: 'text-yellow-300',
    badgeBg: 'bg-yellow-950/90 border-yellow-400/60 text-yellow-100',
    primaryBtn: 'bg-gradient-to-r from-yellow-700 to-amber-600 hover:from-yellow-600 hover:to-amber-500 border border-yellow-300/70 text-white shadow-[0_0_12px_rgba(234,179,8,0.35)]',
    selectedCard: 'border-yellow-400 bg-yellow-950/90 ring-2 ring-yellow-400/50'
  },
  targon: {
    id: 'targon',
    name: 'Targon',
    icon: '🌠',
    pageBg: 'bg-[#070614]',
    headerBg: 'bg-[#0c0a21]',
    cardBg: 'bg-[#120f30]',
    subCardBg: 'bg-[#09071a]',
    border: 'border-indigo-400/50',
    subBorder: 'border-indigo-950',
    accentText: 'text-indigo-300',
    badgeBg: 'bg-indigo-950/90 border-amber-300/60 text-indigo-100',
    primaryBtn: 'bg-gradient-to-r from-indigo-700 to-purple-600 hover:from-indigo-600 hover:to-purple-500 border border-amber-300/60 text-white shadow-[0_0_12px_rgba(129,140,248,0.35)]',
    selectedCard: 'border-indigo-400 bg-indigo-950/90 ring-2 ring-amber-300/50'
  },
  void: {
    id: 'void',
    name: 'Le Néant',
    icon: '👾',
    pageBg: 'bg-[#080410]',
    headerBg: 'bg-[#0f071c]',
    cardBg: 'bg-[#160b29]',
    subCardBg: 'bg-[#0b0514]',
    border: 'border-purple-500/50',
    subBorder: 'border-purple-950',
    accentText: 'text-fuchsia-400',
    badgeBg: 'bg-purple-950/90 border-fuchsia-500/60 text-purple-100',
    primaryBtn: 'bg-gradient-to-r from-purple-700 to-fuchsia-600 hover:from-purple-600 hover:to-fuchsia-500 border border-fuchsia-400/70 text-white shadow-[0_0_12px_rgba(192,38,211,0.35)]',
    selectedCard: 'border-fuchsia-400 bg-purple-950/90 ring-2 ring-fuchsia-400/50'
  },
  ixtal: {
    id: 'ixtal',
    name: 'Ixtal',
    icon: '🌿',
    pageBg: 'bg-[#040e07]',
    headerBg: 'bg-[#07170c]',
    cardBg: 'bg-[#0b2112]',
    subCardBg: 'bg-[#051209]',
    border: 'border-green-500/50',
    subBorder: 'border-green-950',
    accentText: 'text-lime-400',
    badgeBg: 'bg-green-950/90 border-lime-400/60 text-green-100',
    primaryBtn: 'bg-gradient-to-r from-green-700 to-lime-600 hover:from-green-600 hover:to-lime-500 border border-lime-400/70 text-white shadow-[0_0_12px_rgba(132,204,22,0.3)]',
    selectedCard: 'border-lime-400 bg-green-950/90 ring-2 ring-lime-400/50'
  },
  bandle: {
    id: 'bandle',
    name: 'Bandle',
    icon: '🍄',
    pageBg: 'bg-[#090717]',
    headerBg: 'bg-[#110d29]',
    cardBg: 'bg-[#181338]',
    subCardBg: 'bg-[#0c091f]',
    border: 'border-violet-400/50',
    subBorder: 'border-violet-950',
    accentText: 'text-amber-300',
    badgeBg: 'bg-violet-950/90 border-amber-300/60 text-violet-100',
    primaryBtn: 'bg-gradient-to-r from-violet-600 to-amber-500 hover:from-violet-500 hover:to-amber-400 border border-amber-300/70 text-white shadow-[0_0_12px_rgba(167,139,250,0.35)]',
    selectedCard: 'border-amber-300 bg-violet-950/90 ring-2 ring-violet-400/50'
  }
};
const DARK_ANTOINE_THEME = {
  id: 'darkAntoine',
  name: 'Dark Antoine',
  icon: '💀',
  pageBg: 'bg-[#050505]',
  headerBg: 'bg-[#090909]',
  cardBg: 'bg-[#111111]',
  subCardBg: 'bg-[#080808]',
  border: 'border-slate-500/50',
  subBorder: 'border-[#292929]',
  accentText: 'text-slate-300',
  badgeBg: 'bg-[#202020] border-slate-500/60 text-slate-100',
  primaryBtn: 'bg-gradient-to-r from-gray-700 to-slate-600 hover:from-gray-600 hover:to-slate-500 border border-slate-400/70 text-white shadow-[0_0_16px_rgba(148,163,184,0.2)]',
  selectedCard: 'border-slate-300 bg-[#252525] ring-2 ring-slate-400/40'
};

const THEME_STORAGE_KEY = 'nexuslocke_region_theme_v1';

const PLAYER_PROFILES = ['Furiia', 'Latchy', 'Khreya', 'Heydn', 'Toozzii', 'Para', 'Invité'];

const ALL_CHAMPIONS = [
  { id: 'Aatrox', name: 'Aatrox', role: 'Fighter', icon: '🗡️' },
  { id: 'Ahri', name: 'Ahri', role: 'Mage', icon: '🦊' },
  { id: 'Akali', name: 'Akali', role: 'Assassin', icon: '🗡️' },
  { id: 'Akshan', name: 'Akshan', role: 'Marksman', icon: '🏹' },
  { id: 'Alistar', name: 'Alistar', role: 'Tank', icon: '🐂' },
  { id: 'Ambessa', name: 'Ambessa', role: 'Fighter', icon: '⚔️' },
  { id: 'Amumu', name: 'Amumu', role: 'Tank', icon: '🩹' },
  { id: 'Anivia', name: 'Anivia', role: 'Mage', icon: '❄️' },
  { id: 'Annie', name: 'Annie', role: 'Mage', icon: '🔥' },
  { id: 'Aphelios', name: 'Aphelios', role: 'Marksman', icon: '🌙' },
  { id: 'Ashe', name: 'Ashe', role: 'Marksman', icon: '🏹' },
  { id: 'AurelionSol', name: 'Aurelion Sol', role: 'Mage', icon: '🐉' },
  { id: 'Aurora', name: 'Aurora', role: 'Mage', icon: '✨' },
  { id: 'Azir', name: 'Azir', role: 'Mage', icon: '🦅' },
  { id: 'Bard', name: 'Bard', role: 'Support', icon: '🎺' },
  { id: 'Belveth', name: "Bel'Veth", role: 'Fighter', icon: '🪼' },
  { id: 'Blitzcrank', name: 'Blitzcrank', role: 'Support', icon: '🤖' },
  { id: 'Brand', name: 'Brand', role: 'Mage', icon: '☄️' },
  { id: 'Braum', name: 'Braum', role: 'Support', icon: '🛡️' },
  { id: 'Briar', name: 'Briar', role: 'Fighter', icon: '🩸' },
  { id: 'Caitlyn', name: 'Caitlyn', role: 'Marksman', icon: '🎯' },
  { id: 'Camille', name: 'Camille', role: 'Fighter', icon: '⚙️' },
  { id: 'Cassiopeia', name: 'Cassiopeia', role: 'Mage', icon: '🐍' },
  { id: 'Chogath', name: "Cho'Gath", role: 'Tank', icon: '👾' },
  { id: 'Corki', name: 'Corki', role: 'Marksman', icon: '🚁' },
  { id: 'Darius', name: 'Darius', role: 'Fighter', icon: '🪓' },
  { id: 'Diana', name: 'Diana', role: 'Fighter', icon: '🌙' },
  { id: 'Draven', name: 'Draven', role: 'Marksman', icon: '🪓' },
  { id: 'DrMundo', name: 'Dr. Mundo', role: 'Tank', icon: '🧪' },
  { id: 'Ekko', name: 'Ekko', role: 'Assassin', icon: '⏳' },
  { id: 'Elise', name: 'Elise', role: 'Mage', icon: '🕷️' },
  { id: 'Evelynn', name: 'Evelynn', role: 'Assassin', icon: '💜' },
  { id: 'Ezreal', name: 'Ezreal', role: 'Marksman', icon: '✨' },
  { id: 'Fiddlesticks', name: 'Fiddlesticks', role: 'Mage', icon: '🌾' },
  { id: 'Fiora', name: 'Fiora', role: 'Fighter', icon: '⚔️' },
  { id: 'Fizz', name: 'Fizz', role: 'Assassin', icon: '🔱' },
  { id: 'Galio', name: 'Galio', role: 'Tank', icon: '🗿' },
  { id: 'Gangplank', name: 'Gangplank', role: 'Fighter', icon: '🏴‍☠️' },
  { id: 'Garen', name: 'Garen', role: 'Fighter', icon: '⚔️' },
  { id: 'Gnar', name: 'Gnar', role: 'Fighter', icon: '🦴' },
  { id: 'Gragas', name: 'Gragas', role: 'Fighter', icon: '🍺' },
  { id: 'Graves', name: 'Graves', role: 'Marksman', icon: '💥' },
  { id: 'Gwen', name: 'Gwen', role: 'Fighter', icon: '✂️' },
  { id: 'Hecarim', name: 'Hecarim', role: 'Fighter', icon: '🐴' },
  { id: 'Heimerdinger', name: 'Heimerdinger', role: 'Mage', icon: '🛠️' },
  { id: 'Hwei', name: 'Hwei', role: 'Mage', icon: '🎨' },
  { id: 'Illaoi', name: 'Illaoi', role: 'Fighter', icon: '🐙' },
  { id: 'Irelia', name: 'Irelia', role: 'Fighter', icon: '🗡️' },
  { id: 'Ivern', name: 'Ivern', role: 'Support', icon: '🌳' },
  { id: 'Janna', name: 'Janna', role: 'Support', icon: '🌪️' },
  { id: 'JarvanIV', name: 'Jarvan IV', role: 'Tank', icon: '🏰' },
  { id: 'Jax', name: 'Jax', role: 'Fighter', icon: '🪵' },
  { id: 'Jayce', name: 'Jayce', role: 'Fighter', icon: '🔨' },
  { id: 'Jhin', name: 'Jhin', role: 'Marksman', icon: '🎭' },
  { id: 'Jinx', name: 'Jinx', role: 'Marksman', icon: '🚀' },
  { id: 'KSante', name: "K'Sante", role: 'Tank', icon: '🛡️' },
  { id: 'Kaisa', name: "Kai'Sa", role: 'Marksman', icon: '🌌' },
  { id: 'Kalista', name: 'Kalista', role: 'Marksman', icon: '🏹' },
  { id: 'Karma', name: 'Karma', role: 'Support', icon: '☯️' },
  { id: 'Karthus', name: 'Karthus', role: 'Mage', icon: '💀' },
  { id: 'Kassadin', name: 'Kassadin', role: 'Assassin', icon: '🔮' },
  { id: 'Katarina', name: 'Katarina', role: 'Assassin', icon: '🗡️' },
  { id: 'Kayle', name: 'Kayle', role: 'Fighter', icon: '👼' },
  { id: 'Kayn', name: 'Kayn', role: 'Assassin', icon: '🪓' },
  { id: 'Kennen', name: 'Kennen', role: 'Mage', icon: '⚡' },
  { id: 'Khazix', name: "Kha'Zix", role: 'Assassin', icon: '🦗' },
  { id: 'Kindred', name: 'Kindred', role: 'Marksman', icon: '🐺' },
  { id: 'Kled', name: 'Kled', role: 'Fighter', icon: '🦎' },
  { id: 'KogMaw', name: "Kog'Maw", role: 'Marksman', icon: '🐛' },
  { id: 'LeBlanc', name: 'LeBlanc', role: 'Assassin', icon: '🎭' },
  { id: 'LeeSin', name: 'Lee Sin', role: 'Fighter', icon: '🥋' },
  { id: 'Leona', name: 'Leona', role: 'Support', icon: '☀️' },
  { id: 'Lillia', name: 'Lillia', role: 'Fighter', icon: '🦌' },
  { id: 'Lissandra', name: 'Lissandra', role: 'Mage', icon: '🧊' },
  { id: 'Lucian', name: 'Lucian', role: 'Marksman', icon: '🔫' },
  { id: 'Lulu', name: 'Lulu', role: 'Support', icon: '🦋' },
  { id: 'Lux', name: 'Lux', role: 'Mage', icon: '💡' },
  { id: 'Malphite', name: 'Malphite', role: 'Tank', icon: '🪨' },
  { id: 'Malzahar', name: 'Malzahar', role: 'Mage', icon: '👾' },
  { id: 'Maokai', name: 'Maokai', role: 'Tank', icon: '🌲' },
  { id: 'MasterYi', name: 'Master Yi', role: 'Assassin', icon: '⚔️' },
  { id: 'Mel', name: 'Mel', role: 'Mage', icon: '✨' },
  { id: 'Milio', name: 'Milio', role: 'Support', icon: '🔥' },
  { id: 'MissFortune', name: 'Miss Fortune', role: 'Marksman', icon: '🏴‍☠️' },
  { id: 'MonkeyKing', name: 'Wukong', role: 'Fighter', icon: '🐒' },
  { id: 'Mordekaiser', name: 'Mordekaiser', role: 'Fighter', icon: '🏰' },
  { id: 'Morgana', name: 'Morgana', role: 'Support', icon: '🖤' },
  { id: 'Naafiri', name: 'Naafiri', role: 'Assassin', icon: '🐕' },
  { id: 'Nami', name: 'Nami', role: 'Support', icon: '🌊' },
  { id: 'Nasus', name: 'Nasus', role: 'Fighter', icon: '🐕' },
  { id: 'Nautilus', name: 'Nautilus', role: 'Tank', icon: '⚓' },
  { id: 'Neeko', name: 'Neeko', role: 'Mage', icon: '🦎' },
  { id: 'Nidalee', name: 'Nidalee', role: 'Assassin', icon: '🐆' },
  { id: 'Nilah', name: 'Nilah', role: 'Fighter', icon: '🌊' },
  { id: 'Nocturne', name: 'Nocturne', role: 'Assassin', icon: '🌙' },
  { id: 'Nunu', name: 'Nunu & Willump', role: 'Tank', icon: '☃️' },
  { id: 'Olaf', name: 'Olaf', role: 'Fighter', icon: '🪓' },
  { id: 'Orianna', name: 'Orianna', role: 'Mage', icon: '⚙️' },
  { id: 'Ornn', name: 'Ornn', role: 'Tank', icon: '🔨' },
  { id: 'Pantheon', name: 'Pantheon', role: 'Fighter', icon: '🗡️' },
  { id: 'Poppy', name: 'Poppy', role: 'Tank', icon: '🔨' },
  { id: 'Pyke', name: 'Pyke', role: 'Support', icon: '⚓' },
  { id: 'Qiyana', name: 'Qiyana', role: 'Assassin', icon: '👑' },
  { id: 'Quinn', name: 'Quinn', role: 'Marksman', icon: '🦅' },
  { id: 'Rakan', name: 'Rakan', role: 'Support', icon: '🦚' },
  { id: 'Rammus', name: 'Rammus', role: 'Tank', icon: '🦔' },
  { id: 'RekSai', name: "Rek'Sai", role: 'Fighter', icon: '🦂' },
  { id: 'Rell', name: 'Rell', role: 'Support', icon: '🐎' },
  { id: 'Renata', name: 'Renata Glasc', role: 'Support', icon: '💼' },
  { id: 'Renekton', name: 'Renekton', role: 'Fighter', icon: '🐊' },
  { id: 'Rengar', name: 'Rengar', role: 'Assassin', icon: '🦁' },
  { id: 'Riven', name: 'Riven', role: 'Fighter', icon: '🗡️' },
  { id: 'Rumble', name: 'Rumble', role: 'Mage', icon: '🤖' },
  { id: 'Ryze', name: 'Ryze', role: 'Mage', icon: '📜' },
  { id: 'Samira', name: 'Samira', role: 'Marksman', icon: '💃' },
  { id: 'Sejuani', name: 'Sejuani', role: 'Tank', icon: '🐗' },
  { id: 'Senna', name: 'Senna', role: 'Support', icon: '👻' },
  { id: 'Seraphine', name: 'Seraphine', role: 'Support', icon: '🎤' },
  { id: 'Sett', name: 'Sett', role: 'Fighter', icon: '🥊' },
  { id: 'Shaco', name: 'Shaco', role: 'Assassin', icon: '🤡' },
  { id: 'Shen', name: 'Shen', role: 'Tank', icon: '🥷' },
  { id: 'Shyvana', name: 'Shyvana', role: 'Fighter', icon: '🐉' },
  { id: 'Singed', name: 'Singed', role: 'Tank', icon: '🧪' },
  { id: 'Sion', name: 'Sion', role: 'Tank', icon: '🪓' },
  { id: 'Sivir', name: 'Sivir', role: 'Marksman', icon: '🥏' },
  { id: 'Skarner', name: 'Skarner', role: 'Tank', icon: '🦂' },
  { id: 'Smolder', name: 'Smolder', role: 'Marksman', icon: '🐲' },
  { id: 'Sona', name: 'Sona', role: 'Support', icon: '🎵' },
  { id: 'Soraka', name: 'Soraka', role: 'Support', icon: '🌙' },
  { id: 'Swain', name: 'Swain', role: 'Mage', icon: '🦅' },
  { id: 'Sylas', name: 'Sylas', role: 'Mage', icon: '⛓️' },
  { id: 'Syndra', name: 'Syndra', role: 'Mage', icon: '🔮' },
  { id: 'TahmKench', name: 'Tahm Kench', role: 'Support', icon: '🐸' },
  { id: 'Taliyah', name: 'Taliyah', role: 'Mage', icon: '🪨' },
  { id: 'Talon', name: 'Talon', role: 'Assassin', icon: '🗡️' },
  { id: 'Taric', name: 'Taric', role: 'Support', icon: '💎' },
  { id: 'Teemo', name: 'Teemo', role: 'Specialist', icon: '🍄' },
  { id: 'Thresh', name: 'Thresh', role: 'Support', icon: '⛓️' },
  { id: 'Tristana', name: 'Tristana', role: 'Marksman', icon: '💣' },
  { id: 'Trundle', name: 'Trundle', role: 'Fighter', icon: '🧊' },
  { id: 'Tryndamere', name: 'Tryndamere', role: 'Fighter', icon: '⚔️' },
  { id: 'TwistedFate', name: 'Twisted Fate', role: 'Mage', icon: '🃏' },
  { id: 'Twitch', name: 'Twitch', role: 'Marksman', icon: '🐀' },
  { id: 'Udyr', name: 'Udyr', role: 'Fighter', icon: '🐻' },
  { id: 'Urgot', name: 'Urgot', role: 'Fighter', icon: '🦀' },
  { id: 'Varus', name: 'Varus', role: 'Marksman', icon: '🏹' },
  { id: 'Vayne', name: 'Vayne', role: 'Marksman', icon: '🏹' },
  { id: 'Veigar', name: 'Veigar', role: 'Mage', icon: '🧙' },
  { id: 'Velkoz', name: "Vel'Koz", role: 'Mage', icon: '👁️' },
  { id: 'Vex', name: 'Vex', role: 'Mage', icon: '🌑' },
  { id: 'Vi', name: 'Vi', role: 'Fighter', icon: '🥊' },
  { id: 'Viego', name: 'Viego', role: 'Assassin', icon: '👑' },
  { id: 'Viktor', name: 'Viktor', role: 'Mage', icon: '🦾' },
  { id: 'Vladimir', name: 'Vladimir', role: 'Mage', icon: '🩸' },
  { id: 'Volibear', name: 'Volibear', role: 'Tank', icon: '🐻' },
  { id: 'Warwick', name: 'Warwick', role: 'Fighter', icon: '🐺' },
  { id: 'Xayah', name: 'Xayah', role: 'Marksman', icon: '🪶' },
  { id: 'Xerath', name: 'Xerath', role: 'Mage', icon: '⚡' },
  { id: 'XinZhao', name: 'Xin Zhao', role: 'Fighter', icon: '🗡️' },
  { id: 'Yasuo', name: 'Yasuo', role: 'Fighter', icon: '🌪️' },
  { id: 'Yone', name: 'Yone', role: 'Fighter', icon: '⚔️' },
  { id: 'Yorick', name: 'Yorick', role: 'Fighter', icon: '🪦' },
  { id: 'Yuumi', name: 'Yuumi', role: 'Support', icon: '🐱' },
  { id: 'Zac', name: 'Zac', role: 'Tank', icon: '🧪' },
  { id: 'Zed', name: 'Zed', role: 'Assassin', icon: '🥷' },
  { id: 'Zeri', name: 'Zeri', role: 'Marksman', icon: '⚡' },
  { id: 'Ziggs', name: 'Ziggs', role: 'Mage', icon: '💣' },
  { id: 'Zilean', name: 'Zilean', role: 'Support', icon: '⏰' },
  { id: 'Zoe', name: 'Zoe', role: 'Mage', icon: '🌟' },
  { id: 'Zyra', name: 'Zyra', role: 'Mage', icon: '🌱' }
];

const RANKS = [
  { name: 'Fer', badge: '🪨', color: 'border-slate-600 text-slate-300 bg-slate-900/70' },
  { name: 'Bronze', badge: '🥉', color: 'border-amber-700 text-amber-400 bg-amber-950/40' },
  { name: 'Argent', badge: '🥈', color: 'border-slate-300 text-slate-200 bg-slate-800/60' },
  { name: 'Or', badge: '🥇', color: 'border-yellow-500 text-yellow-300 bg-yellow-950/40' },
  { name: 'Platine', badge: '💠', color: 'border-cyan-400 text-cyan-300 bg-cyan-950/40' },
  { name: 'Émeraude', badge: '💚', color: 'border-emerald-400 text-emerald-300 bg-emerald-950/40' },
  { name: 'Diamant', badge: '💎', color: 'border-blue-400 text-blue-300 bg-blue-950/40' },
  { name: 'Maître', badge: '🔮', color: 'border-purple-400 text-purple-300 bg-purple-950/40' },
  { name: 'Grand Maître', badge: '🔥', color: 'border-rose-500 text-rose-300 bg-rose-950/40' },
  { name: 'Challenger', badge: '👑', color: 'border-amber-300 text-amber-200 bg-amber-950/60' }
];

const ITEM_META = {
  superBall: {
    key: 'superBall',
    name: 'Super Ball',
    icon: '🔵🔴',
    category: 'Commun',
    weight: 35,
    border: 'border-slate-400',
    bg: 'bg-slate-900/60',
    text: 'text-slate-300',
    desc: '60% de chances de capturer la cible choisie lors d’un round Capture.'
  },
  champFragment: {
    key: 'champFragment',
    name: 'Fragment de Champion',
    icon: '🧩',
    category: 'Commun',
    weight: 35,
    border: 'border-slate-400',
    bg: 'bg-slate-900/60',
    text: 'text-slate-300',
    desc: '3 fragments permettent de choisir 1 champion parmi 3.'
  },
  trade2for1: {
    key: 'trade2for1',
    name: 'Échange 2 pour 1',
    icon: '🔀',
    category: 'Commun',
    weight: 35,
    border: 'border-slate-400',
    bg: 'bg-slate-900/60',
    text: 'text-slate-300',
    desc: 'Échange 2 champions vivants contre 1 champion aléatoire.'
  },
  agilityCloak: {
    key: 'agilityCloak',
    name: "Cape d'Agilité",
    icon: '🧥',
    category: 'Commun',
    weight: 35,
    border: 'border-slate-400',
    bg: 'bg-slate-900/60',
    text: 'text-slate-300',
    desc: 'Ajoute 1 champion allié dans le pool de capture (bloque les Balls).'
  },
  aegisOfValor: {
    key: 'aegisOfValor',
    name: 'Égide of Valor',
    icon: '🛡️',
    category: 'Commun',
    weight: 35,
    border: 'border-slate-400',
    bg: 'bg-slate-900/60',
    text: 'text-slate-300',
    desc: 'Double les LP de base d’une victoire (+40 LP au lieu de +20 LP).'
  },
  masterBall: {
    key: 'masterBall',
    name: 'Master Ball',
    icon: '🟣🟣',
    category: 'Rare',
    weight: 10,
    border: 'border-cyan-500',
    bg: 'bg-cyan-950/30',
    text: 'text-cyan-300',
    desc: 'Capture garantie (100%) de la cible choisie sur une victoire en round Capture.'
  },
  rappel: {
    key: 'rappel',
    name: 'Rappel',
    icon: '💚',
    category: 'Rare',
    weight: 10,
    border: 'border-cyan-500',
    bg: 'bg-cyan-950/30',
    text: 'text-cyan-300',
    desc: 'Ramène un champion K.O. à la vie.'
  },
  reroll: {
    key: 'reroll',
    name: 'Reroll 1 pour 1',
    icon: '🔂',
    category: 'Rare',
    weight: 10,
    border: 'border-cyan-500',
    bg: 'bg-cyan-950/30',
    text: 'text-cyan-300',
    desc: 'Échange 1 champion de ton roster contre 1 autre champion aléatoire.'
  },
  neekoTail: {
    key: 'neekoTail',
    name: 'Queue de Neeko',
    icon: '🦊',
    category: 'Rare',
    weight: 10,
    border: 'border-cyan-500',
    bg: 'bg-cyan-950/30',
    text: 'text-cyan-300',
    desc: 'Acquiert un champion issu du roster d’un allié.'
  },
  newStarter: {
    key: 'newStarter',
    name: 'Nouveau Starter',
    icon: '🌟',
    category: 'Rare',
    weight: 10,
    border: 'border-cyan-500',
    bg: 'bg-cyan-950/30',
    text: 'text-cyan-300',
    desc: 'Tire 3 nouveaux starters et te permet d’en choisir 1 pour ton roster.'
  },
  prismaticEgg: {
    key: 'prismaticEgg',
    name: 'Œuf Prismatique',
    icon: '🥚',
    category: 'Épique',
    weight: 5,
    border: 'border-purple-500 ring-1 ring-purple-400/50',
    bg: 'bg-purple-950/40',
    text: 'text-purple-300',
    desc: 'Éclot après 5 rounds : 1 champion aléatoire (sans choix) + 2 objets aléatoires (hors Œuf).'
  },
  pandoraBox: {
    key: 'pandoraBox',
    name: 'Boîte de Pandore',
    icon: '📦',
    category: 'Épique',
    weight: 4,
    border: 'border-fuchsia-500 ring-1 ring-fuchsia-400/50',
    bg: 'bg-fuchsia-950/40',
    text: 'text-fuchsia-300',
    desc: 'Relance aléatoirement tous les champions vivants de ton roster sans changer sa taille.'
  },
  mainCharacterSyndrome: {
    key: 'mainCharacterSyndrome',
    name: 'Syndrome du Main Character',
    icon: '👑',
    category: 'Épique',
    weight: 4,
    border: 'border-amber-400 ring-1 ring-amber-400/60',
    bg: 'bg-amber-950/40',
    text: 'text-amber-300',
    desc: 'Permet de choisir 1 champion au choix dans la liste totale (hors champions déjà morts). Ce champion doit faire partie des 3 champions les plus maîtrisés sur le compte LoL.'
  }
};

const LORE_EVENTS = [
  {
    id: 'black_rose_shrine',
    title: 'L’Autel Secret de la Rose Noire',
    loreText:
      'Dans les catacombes de Noxus, LeBlanc vous propose un pacte mystérieux sous l’œil attentif des miroirs d’illusion.',
    choiceA: 'Offrir une partie de son énergie (+Risque de perte de LP contre un Objet Épique)',
    choiceB: 'Refuser les illusions et purifier la magie environnante (+1 Consommable Commun sûr)',
    resolve: (choice) => {
      if (choice === 'A') {
        const rand = Math.random();
        if (rand > 0.3) {
          return { item: 'prismaticEgg', lpChange: -10, text: 'Le pacte sombre vous accorde un Œuf Prismatique au prix de 10 LP.' };
        }
        return { item: 'newStarter', lpChange: -15, text: 'La Rose Noire prend 15 LP mais vous offre un Nouveau Starter !' };
      }
      return { item: 'superBall', lpChange: 0, text: 'Vous choisissez la sagesse et repartez prudemment avec 1 Super Ball.' };
    }
  },
  {
    id: 'ornn_forge',
    title: 'La Forge de la Montagne Freljordienne',
    loreText:
      'Le Dieu-Forge Ornn frappe son enclume sacrée dans une chaleur étouffante. Il observe votre sac à dos d’un air renfrogné.',
    choiceA: 'Placer un fragment sur l’enclume pour tenter une forge héroïque',
    choiceB: 'Demander poliment une bénédiction pour votre équipement',
    resolve: (choice) => {
      if (choice === 'A') {
        return { item: 'aegisOfValor', text: 'Ornn façonne votre fragment et forge une Égide of Valor brillante !' };
      }
      return { item: 'trade2for1', text: 'Ornn vous tend un Échange 2 pour 1 sans dire un mot.' };
    }
  },
  {
    id: 'bard_chimes',
    title: 'Le Carillon Céleste de Bard',
    loreText:
      'Un portail doré s’ouvre dans la jungle. Bard flotte en laissant derrière lui des vibrations harmonieuses et mystiques.',
    choiceA: 'Tendre la main vers la résonance céleste',
    choiceB: 'Suivre les Meeps à travers la faille lumineuse',
    resolve: (choice) => {
      if (choice === 'A') {
        return { item: 'rappel', text: 'Les carillons célestes s’animent : vous obtenez 1 Rappel !' };
      }
      return { item: 'reroll', text: 'Les Meeps sautillent et vous déposent 1 Reroll 1 pour 1.' };
    }
  }
];

const memoryStorageFallback = new Map();

function readStorageItem(key) {
  try {
    const val = window.localStorage.getItem(key);
    if (val !== null) return val;
  } catch {
    // Fallback sandbox
  }
  return memoryStorageFallback.get(key) ?? null;
}

function writeStorageItem(key, value) {
  memoryStorageFallback.set(key, value);
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Fallback sandbox
  }
}

function createEmptyRunState() {
  return {
    isRunActive: false,
    starterPool: [],
    roster: [],
    bench: [],
    inventory: {
      masterBall: 0,
      superBall: 0,
      rappel: 0,
      aegisOfValor: 0,
      reroll: 0,
      trade2for1: 0,
      champFragment: 0,
      agilityCloak: 0,
      neekoTail: 0,
      prismaticEgg: 0,
      newStarter: 0,
      pandoraBox: 0,
      mainCharacterSyndrome: 0
    },
       eggProgress: 0,
    consecutiveLosses: 0,
    consecutiveWins: 0,
    darkAntoineUnlocked: false,
    games: [],
    betweenRoundActions: [],
    rankIndex: 0,
    lp: 0
  };
}


function createEmptyDexState() {
  return {
    champions: {},
    stats: {
      totalRuns: 0,
      totalWins: 0,
      maxRoundReached: 0,
      maxLp: 0
    }
  };
}


function normalizeRunState(raw) {
  const base = createEmptyRunState();
  if (!raw || typeof raw !== 'object') return base;
  const inv = raw.inventory && typeof raw.inventory === 'object' ? raw.inventory : {};
  const safeInt = (v, fb) => (Number.isFinite(Number(v)) ? Math.trunc(Number(v)) : fb);

  return {
    isRunActive: Boolean(raw.isRunActive),
    starterPool: Array.isArray(raw.starterPool) ? raw.starterPool.map(String) : [],
    roster: Array.isArray(raw.roster)
      ? raw.roster.map((c) => ({
          id: String(c.id),
          lives: Math.max(0, safeInt(c.lives, 0)),
          wins: Math.max(0, safeInt(c.wins, 0)),
          captured: true
        }))
      : [],
    bench: Array.isArray(raw.bench)
      ? raw.bench.map((c) => ({
          id: String(c.id),
          lives: Math.max(1, safeInt(c.lives, 1)),
          wins: Math.max(0, safeInt(c.wins, 0)),
          captured: true
        }))
      : [],
    inventory: {
      masterBall: Math.max(0, safeInt(inv.masterBall, 0)),
      superBall: Math.max(0, safeInt(inv.superBall, 0)),
      rappel: Math.max(0, safeInt(inv.rappel, 0)),
      aegisOfValor: Math.max(0, safeInt(inv.aegisOfValor, 0)),
      reroll: Math.max(0, safeInt(inv.reroll, 0)),
      trade2for1: Math.max(0, safeInt(inv.trade2for1, 0)),
      champFragment: Math.max(0, safeInt(inv.champFragment, 0)),
      agilityCloak: Math.max(0, safeInt(inv.agilityCloak, 0)),
      neekoTail: Math.max(0, safeInt(inv.neekoTail, 0)),
      prismaticEgg: Math.max(0, safeInt(inv.prismaticEgg, 0)),
      newStarter: Math.max(0, safeInt(inv.newStarter, 0)),
      pandoraBox: Math.max(0, safeInt(inv.pandoraBox, 0)),
      mainCharacterSyndrome: Math.max(0, safeInt(inv.mainCharacterSyndrome, 0))
    },
    eggProgress: Math.max(0, safeInt(raw.eggProgress, 0)),
   consecutiveLosses: Math.max(0, safeInt(raw.consecutiveLosses, 0)),
    consecutiveWins: Math.max(0, safeInt(raw.consecutiveWins, 0)),
    darkAntoineUnlocked: Boolean(raw.darkAntoineUnlocked),
    games: Array.isArray(raw.games) ? raw.games : [],
        betweenRoundActions: Array.isArray(raw.betweenRoundActions)
      ? raw.betweenRoundActions
      : [],
    rankIndex: Math.min(RANKS.length - 1, Math.max(0, safeInt(raw.rankIndex, 0))),
    lp: Math.min(100, Math.max(0, safeInt(raw.lp, 0)))
  };
}

function findChampionById(id) {
  return (
    ALL_CHAMPIONS.find((c) => c.id === id) || {
      id,
      name: id,
      role: 'Champion',
      icon: '⚔️'
    }
  );
}

function getDisobedienceRules(aliveCount) {
  if (aliveCount <= 1) return { maxPlays: Infinity, windowSize: 10, isInfinite: true };
  if (aliveCount <= 3) return { maxPlays: 5, windowSize: 10, isInfinite: false };
  if (aliveCount <= 5) return { maxPlays: 4, windowSize: 7, isInfinite: false };
  return { maxPlays: 3, windowSize: 5, isInfinite: false };
}
function getRoundSchedule(games, startRound, count = 10) {
  const latestCapture = games.find(
    (game) => game.roundType === 'capture' || game.roundType === 'arena_capture'
  );

  let nextCaptureRound = 1;

  if (latestCapture) {
    if (latestCapture.gameNumber === 1) {
      nextCaptureRound = 2;
    } else if (latestCapture.gameNumber === 2) {
      nextCaptureRound = 3;
    } else {
      nextCaptureRound = latestCapture.gameNumber + 3;
    }
  }

  const rounds = [];

  for (let roundNum = startRound; roundNum < startRound + count; roundNum++) {
    const isRival = roundNum >= 10 && roundNum % 10 === 0;
    const isLore = !isRival && roundNum >= 5 && roundNum % 10 === 5;
    const isCapture = !isRival && !isLore && roundNum >= nextCaptureRound;

    rounds.push({
      roundNum,
      isLore,
      isRival,
      isCap: isCapture
    });

    if (isCapture) {
      nextCaptureRound = roundNum + 3;
    }
  }

  return rounds;
}
function getChampionStatsFromGames(champId, games) {
  let wins = 0;
  let losses = 0;
  let activeStreak = 0;
  let streakBroken = false;

  for (const g of games) {
    if (g.championId === champId) {
      if (g.isWin) {
        wins += 1;
        if (!streakBroken) activeStreak += 1;
      } else {
        losses += 1;
        streakBroken = true;
      }
    }
  }

  return { wins, losses, activeStreak };
}

function pickWeightedItem(excludeKeys = new Set()) {
  const items = Object.values(ITEM_META).filter((item) => !excludeKeys.has(item.key));
  const totalWeight = items.reduce((acc, curr) => acc + curr.weight, 0);
  let random = Math.random() * totalWeight;

  for (const item of items) {
    if (random < item.weight) {
      return item.key;
    }
    random -= item.weight;
  }
  return items[0]?.key || 'superBall';
}

function getItemRewardAmount(itemKey) {
  return itemKey === 'champFragment' ? 2 : 1;
}

function formatItemRewardLabel(itemKey) {
  const amount = getItemRewardAmount(itemKey);
  return amount > 1 ? `${ITEM_META[itemKey].name} (x${amount})` : ITEM_META[itemKey].name;
}

function pickRandomDistinct(pool, count, excludeIds = new Set()) {
  const candidates = pool.filter((item) => {
    const id = typeof item === 'string' ? item : item.id;
    return !excludeIds.has(id);
  });
  const copy = [...candidates];
  const result = [];
  while (result.length < count && copy.length > 0) {
    const idx = Math.floor(Math.random() * copy.length);
    result.push(copy.splice(idx, 1)[0]);
  }
  return result;
}

function getAntoineBackpackStatus(consecutiveLosses = 0, isRunPossible = true) {
  const safeLosses = Math.max(0, Number(consecutiveLosses) || 0);
  const isDark = isRunPossible && safeLosses >= 3;
  if (isDark) {
    return {
      name: 'Dark Antoine',
      badge: '🖤🧥',
      statusTag: 'CAPUCHE • MUET • INUTILE',
      description: 'Capuche vissée sur la tête après 3 défaites consécutives. Toujours inutile, et muet.'
    };
  }
  return {
    name: 'Antoine',
    badge: '🧍',
    statusTag: 'LÉGENDAIRE • INUTILE',
    description: 'Présent en permanence dans le sac à dos. Aucun effet en jeu, mais toujours là.'
  };
}

function ChampionPortrait({ champion, sizeClass = 'w-11 h-11', textClass = 'text-xl' }) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [champion.id]);

  const portraitUrl = `${DDRAGON_SQUARE_BASE}/${encodeURIComponent(champion.id)}.png`;

  return (
    <div
      className={`${sizeClass} rounded-xl bg-slate-950 border border-slate-800 overflow-hidden flex items-center justify-center shrink-0 relative`}
    >
      {!imgFailed ? (
        <img
          src={portraitUrl}
          alt={champion.name}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover"
        />
      ) : (
        <span className={`${textClass} select-none`} aria-hidden="true">
          {champion.icon}
        </span>
      )}
    </div>
  );
}

function DarkAntoineReveal({ onClose }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-black transition-opacity duration-1000 ${
        visible ? 'bg-opacity-95 opacity-100' : 'bg-opacity-0 opacity-0'
      }`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(148,163,184,0.18),_transparent_65%)]" />

      <div
        className={`relative mx-4 max-w-lg text-center transition-all duration-1000 ${
          visible ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-8 scale-75 opacity-0'
        }`}
      >
        <div className="mb-5 text-7xl animate-pulse">💀</div>

        <div className="mb-3 text-xs font-black uppercase tracking-[0.5em] text-slate-400">
          Une présence obscure s'éveille
        </div>

        <h1 className="mb-4 text-4xl font-black uppercase tracking-wider text-slate-100 drop-shadow-[0_0_20px_rgba(148,163,184,0.8)] sm:text-6xl">
          Dark Antoine
        </h1>

        <div className="mx-auto mb-6 h-px w-48 bg-gradient-to-r from-transparent via-slate-400 to-transparent" />

        <p className="mb-8 text-sm font-bold tracking-widest text-slate-400 sm:text-base">
          TROIS DÉFAITES CONSECUTIVES. UNE SEULE CONSÉQUENCE.
          <br />
          LE MONDE NE SERA PLUS LE MÊME.
        </p>

        <button
          onClick={onClose}
          className="rounded-xl border border-slate-400/60 bg-gradient-to-r from-gray-800 to-slate-700 px-8 py-4 text-sm font-black uppercase tracking-widest text-white shadow-[0_0_25px_rgba(148,163,184,0.25)] transition hover:scale-105 hover:from-gray-700 hover:to-slate-600"
        >
          Affronter les ténèbres sous la capuche
        </button>
      </div>
    </div>
  );
}

// ==========================================
// ONGLET SAISIE DE PARTIE
// ==========================================


function GameFormTab({
  runState,
  setRunState,
  nextGameNumber,
  nextRoundType,
  getRoundLabel,
  getDisobedienceInfo,
  registerDexCapture,
  registerDexMatchResult,
    onFinishGame,
  onDarkAntoine,
  deadChampIdsSet,
  theme,
  onRequestRestartRun,
  onOpenInventory
}) {
  const { roster, inventory, consecutiveLosses, consecutiveWins, games, lp, rankIndex } = runState;
  const aliveChampions = useMemo(() => roster.filter((c) => c.lives > 0), [roster]);
  const playableChampions = useMemo(
    () => aliveChampions.filter((c) => !getDisobedienceInfo(c.id).isDisobedient),
    [aliveChampions, getDisobedienceInfo]
  );
  const isSoftlocked = aliveChampions.length === 0 || playableChampions.length === 0;

  const [selectedChampId, setSelectedChampId] = useState(() => playableChampions[0]?.id || aliveChampions[0]?.id || '');
  const [result, setResult] = useState('win');

  const [enemySearch, setEnemySearch] = useState('');
  const [killedEnemies, setKilledEnemies] = useState([]);
  const [formError, setFormError] = useState('');

  // ÉTATS D'UTILISATION DES OBJETS & POKÉBALLS
  const [useAegis, setUseAegis] = useState(false);
  const [useAgilityCloak, setUseAgilityCloak] = useState(false);
  const [cloakStolenChampId, setCloakStolenChampId] = useState('');
  const [selectedBall, setSelectedBall] = useState('none');
  const [preferredTargetId, setPreferredTargetId] = useState('');

  const ownedChampIdsSet = useMemo(() => {
    const s = new Set(deadChampIdsSet);
    roster.forEach((c) => s.add(c.id));
    (runState.bench || []).forEach((c) => s.add(c.id));
    return s;
  }, [deadChampIdsSet, roster, runState.bench]);

  const cloakCandidates = useMemo(() => {
    return ALL_CHAMPIONS.filter((c) => !ownedChampIdsSet.has(c.id));
  }, [ownedChampIdsSet]);

  useEffect(() => {
    if (!playableChampions.some((c) => c.id === selectedChampId)) {
      setSelectedChampId(playableChampions[0]?.id || aliveChampions[0]?.id || '');
    }
  }, [playableChampions, aliveChampions, selectedChampId]);

  useEffect(() => {
    if (!useAgilityCloak) {
      setCloakStolenChampId('');
      return;
    }
    if (!cloakCandidates.some((c) => c.id === cloakStolenChampId)) {
      setCloakStolenChampId(cloakCandidates[0]?.id || '');
    }
  }, [useAgilityCloak, cloakCandidates, cloakStolenChampId]);

  useEffect(() => {
    if (useAgilityCloak && selectedBall !== 'none') {
      setSelectedBall('none');
    }
  }, [useAgilityCloak, selectedBall]);

  const capturePool = useMemo(() => {
    const base = killedEnemies.filter((id) => !ownedChampIdsSet.has(id));
    if (
      useAgilityCloak &&
      cloakStolenChampId &&
      !ownedChampIdsSet.has(cloakStolenChampId) &&
      !base.includes(cloakStolenChampId)
    ) {
      return [...base, cloakStolenChampId];
    }
    return base;
  }, [killedEnemies, ownedChampIdsSet, useAgilityCloak, cloakStolenChampId]);

  useEffect(() => {
    if (capturePool.length === 0) {
      setPreferredTargetId('');
    } else if (!capturePool.includes(preferredTargetId)) {
      setPreferredTargetId(capturePool[0]);
    }
  }, [capturePool, preferredTargetId]);

  const activeDiso = selectedChampId ? getDisobedienceInfo(selectedChampId) : { isDisobedient: false, count: 0, windowSize: 10 };
  const isStreakBonusEligible = result === 'win' && consecutiveWins + 1 >= 3;
  const isCaptureEligible = result === 'win' && (nextRoundType === 'capture' || nextRoundType === 'arena_capture');

  const computedCaptureProbas = useMemo(() => {
    if (capturePool.length === 0) return [];
    if (selectedBall === 'masterBall' && preferredTargetId) {
      return capturePool.map((id) => ({
        id,
        pct: id === preferredTargetId ? 100 : 0,
        isTarget: id === preferredTargetId
      }));
    }
    if (selectedBall === 'superBall' && preferredTargetId) {
      const othersCount = Math.max(0, capturePool.length - 1);
      const otherShare = othersCount > 0 ? Math.round(40 / othersCount) : 0;
      return capturePool.map((id) => ({
        id,
        pct: id === preferredTargetId ? 60 : otherShare,
        isTarget: id === preferredTargetId
      }));
    }
    const equalShare = Math.round(100 / capturePool.length);
    return capturePool.map((id) => ({
      id,
      pct: equalShare,
      isTarget: id === preferredTargetId
    }));
  }, [capturePool, selectedBall, preferredTargetId]);

  const availableEnemiesForKill = useMemo(() => {
    return ALL_CHAMPIONS.filter((c) => !killedEnemies.includes(c.id) && !ownedChampIdsSet.has(c.id));
  }, [killedEnemies, ownedChampIdsSet]);

  const filteredEnemiesSearch = useMemo(() => {
    const query = enemySearch.trim().toLowerCase();
    if (!query) return availableEnemiesForKill.slice(0, 12);
    return availableEnemiesForKill
      .filter((c) => c.name.toLowerCase().includes(query) || c.role.toLowerCase().includes(query))
      .slice(0, 18);
  }, [availableEnemiesForKill, enemySearch]);

  const handleAddKilledEnemy = (champId) => {
    if (killedEnemies.length >= 5) return;
    setKilledEnemies((prev) => [...prev, champId]);
  };

  const handleRemoveKilledEnemy = (champId) => {
    setKilledEnemies((prev) => prev.filter((id) => id !== champId));
  };

  const handleSubmitGame = (e) => {
    e.preventDefault();
    setFormError('');

    if (!selectedChampId) {
      setFormError('Sélectionne un champion vivant avant de valider la partie.');
      return;
    }

    if (activeDiso.isDisobedient) {
      setFormError(
        `IMPOSSIBLE DE VALIDER : ${findChampionById(selectedChampId).name} a atteint ${activeDiso.count}/${activeDiso.windowSize} games récentes et désobéit.`
      );
      return;
    }

    if (result === 'win' && useAegis && (inventory.aegisOfValor || 0) <= 0) {
      setFormError("Tu n'as plus d'Égide of Valor disponible.");
      return;
    }

    if (result === 'win' && useAgilityCloak) {
      if ((inventory.agilityCloak || 0) <= 0) {
        setFormError("Tu n'as plus de Cape d'Agilité disponible.");
        return;
      }
      if (!cloakStolenChampId || ownedChampIdsSet.has(cloakStolenChampId)) {
        setFormError('Choisis un champion allié valide (ni dans ton roster ni mort) à ajouter au pool.');
        return;
      }
    }

    if (result === 'win' && selectedBall === 'superBall' && (inventory.superBall || 0) <= 0) {
      setFormError("Tu n'as plus de Super Ball disponible.");
      return;
    }

    if (result === 'win' && selectedBall === 'masterBall' && (inventory.masterBall || 0) <= 0) {
      setFormError("Tu n'as plus de Master Ball disponible.");
      return;
    }

    const activeChamp = findChampionById(selectedChampId);
    const isWin = result === 'win';
   const isArenaRound = nextRoundType.startsWith('arena');
    const isRivalRound = nextRoundType === 'rival';

        const nextConsecutiveWins = isWin ? (consecutiveWins || 0) + 1 : 0;
    const nextConsecutiveLosses = !isWin ? (consecutiveLosses || 0) + 1 : 0;
    const unlockDarkAntoine =
      !runState.darkAntoineUnlocked && nextConsecutiveLosses >= 3;

    const streakBonus = isWin && nextConsecutiveWins >= 3 ? 20 : 0;
    const baseLpWin = isWin && useAegis ? 40 : 20;

   const lpDelta = isRivalRound
  ? 0
  : isWin
  ? baseLpWin + streakBonus
  : isArenaRound
  ? -20
  : 0;
    let nextLp = Math.min(100, Math.max(0, lp + lpDelta));
    let nextRankIndex = rankIndex;
    let promotedRankName = null;

    const nextInventory = { ...inventory };
    const gainedItems = [];
    const usedItems = [];

    if (isWin && isArenaRound) {
      nextRankIndex = Math.min(RANKS.length - 1, rankIndex + 1);
      promotedRankName = RANKS[nextRankIndex].name;
      nextLp = 0;

      const promoItem1 = pickWeightedItem();
      const promoItem2 = pickWeightedItem();
      nextInventory[promoItem1] = (nextInventory[promoItem1] || 0) + getItemRewardAmount(promoItem1);
      nextInventory[promoItem2] = (nextInventory[promoItem2] || 0) + getItemRewardAmount(promoItem2);
      gainedItems.push(
        `Récompense Promotion : ${formatItemRewardLabel(promoItem1)} & ${formatItemRewardLabel(promoItem2)}`
      );
    }

    if (isWin && useAegis) {
      nextInventory.aegisOfValor = Math.max(0, (nextInventory.aegisOfValor || 0) - 1);
      usedItems.push('Égide of Valor');
    }

    if (isWin && useAgilityCloak && cloakStolenChampId) {
      nextInventory.agilityCloak = Math.max(0, (nextInventory.agilityCloak || 0) - 1);
      const stolenMeta = findChampionById(cloakStolenChampId);
      usedItems.push(`Cape d'Agilité (${stolenMeta.name} ajouté au pool)`);
    }

    if (isWin && selectedBall === 'superBall') {
      nextInventory.superBall = Math.max(0, (nextInventory.superBall || 0) - 1);
      usedItems.push('Super Ball');
    } else if (isWin && selectedBall === 'masterBall') {
      nextInventory.masterBall = Math.max(0, (nextInventory.masterBall || 0) - 1);
      usedItems.push('Master Ball');
    }

    const updatedRoster = roster.map((c) => {
      if (c.id !== selectedChampId) return c;
      if (!isWin) {
        return { ...c, lives: 0 };
      }
      const updatedWins = (c.wins || 0) + 1;
      if (updatedWins % 3 === 0) {
        const rewardKey = pickWeightedItem();
        nextInventory[rewardKey] = (nextInventory[rewardKey] || 0) + getItemRewardAmount(rewardKey);
        gainedItems.push(`${formatItemRewardLabel(rewardKey)} (3 victoires avec ${activeChamp.name})`);
      }
      return { ...c, wins: updatedWins };
    });

   registerDexMatchResult(isWin, nextGameNumber);

if (killedEnemies.length === 5 && isWin) {
  nextInventory.masterBall += 1;
  gainedItems.push('Master Ball (Équipe ennemie éliminée en Victoire)');
  registerDexCapture(selectedChampId, true);
}
    // CAPTURE : Actif en round capture OU si une Ball / Cape est utilisée en round standard victorieux
    const isBallOrCloakUsed = selectedBall !== 'none' || useAgilityCloak;
    const canAttemptCapture = isWin && (isCaptureEligible || isBallOrCloakUsed);

    let capturedChamp = null;
    if (canAttemptCapture && capturePool.length > 0) {
      const validPool = capturePool.filter((id) => !ownedChampIdsSet.has(id));
      if (validPool.length > 0) {
        let pickedId = null;
        const targetCandidate = validPool.includes(preferredTargetId) ? preferredTargetId : validPool[0];

        if (!useAgilityCloak && selectedBall === 'masterBall') {
          pickedId = targetCandidate;
        } else if (!useAgilityCloak && selectedBall === 'superBall') {
          if (Math.random() < 0.6) {
            pickedId = targetCandidate;
          } else {
            const others = validPool.filter((id) => id !== targetCandidate);
            pickedId = others.length > 0 ? others[Math.floor(Math.random() * others.length)] : targetCandidate;
          }
        } else {
          pickedId = validPool[Math.floor(Math.random() * validPool.length)];
        }

        if (pickedId) {
          capturedChamp = findChampionById(pickedId);
          registerDexCapture(pickedId);
        }
      }
    }

    let promoBonusChamp = null;
    if (isWin && isArenaRound) {
      const promoExcludeIds = new Set(ownedChampIdsSet);
      if (capturedChamp) {
        promoExcludeIds.add(capturedChamp.id);
      }
      const [freePromoChamp] = pickRandomDistinct(ALL_CHAMPIONS, 1, promoExcludeIds);
      if (freePromoChamp) {
        promoBonusChamp = freePromoChamp;
        gainedItems.push(`Champion offert (Promotion ${promotedRankName}) : ${freePromoChamp.name}`);
        registerDexCapture(freePromoChamp.id);
      }
    }

    if (nextGameNumber % 5 === 0) {
      nextInventory.trade2for1 += 1;
      gainedItems.push('Échange 2 pour 1 (Bonus tous les 5 rounds)');
    }

    const summary = {
      gameNumber: nextGameNumber,
      roundType: nextRoundType,
      championId: selectedChampId,
      championName: activeChamp.name,
      championIcon: activeChamp.icon,
      isWin,
      lpDelta,
      streakBonus,
      promotedRankName,
      capturedChamp,
      promoBonusChamp,
      gainedItems,
      usedItems
    };

    setRunState((prev) => {
      const nextEggProgress = (prev.inventory.prismaticEgg || 0) > 0 ? (prev.eggProgress || 0) + 1 : prev.eggProgress;

      let finalRoster = [...updatedRoster];

      // CORRECTION : Intégration systématique du champion capturé
      if (capturedChamp && !finalRoster.some((c) => c.id === capturedChamp.id) && finalRoster.filter((c) => c.lives > 0).length < 6) {
        finalRoster.push({ id: capturedChamp.id, lives: 1, wins: 0, captured: true });
      }

      // Intégration du champion offert en promotion si présent et place disponible
      if (promoBonusChamp && !finalRoster.some((c) => c.id === promoBonusChamp.id) && finalRoster.filter((c) => c.lives > 0).length < 6) {
        finalRoster.push({ id: promoBonusChamp.id, lives: 1, wins: 0, captured: true });
      }

      return {
        ...prev,
        roster: finalRoster,
        inventory: nextInventory,
        eggProgress: nextEggProgress,
        consecutiveWins: nextConsecutiveWins,
        consecutiveLosses: nextConsecutiveLosses,
        darkAntoineUnlocked: prev.darkAntoineUnlocked || unlockDarkAntoine,
        games: [summary, ...games],
        lp: nextLp,
        rankIndex: nextRankIndex
      };
    });
    
    if (unlockDarkAntoine) {
      onDarkAntoine();
    }
    setKilledEnemies([]);
    setUseAegis(false);
    setUseAgilityCloak(false);
    setCloakStolenChampId('');
    setSelectedBall('none');
    onFinishGame(summary, capturedChamp, promoBonusChamp);
  };

  return (
    <>
      {isSoftlocked && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`max-w-md w-full ${theme.cardBg} border border-red-500/70 rounded-3xl p-6 space-y-5 shadow-2xl text-center`}>
            <div className="mx-auto w-12 h-12 rounded-2xl bg-red-950/80 border border-red-500/50 flex items-center justify-center text-red-400">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-black text-white uppercase">Aucun champion disponible</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                {aliveChampions.length === 0
                  ? 'Tous tes champions sont K.O. : impossible de valider une nouvelle partie.'
                  : 'Tous tes champions vivants ont atteint leur limite de parties récentes et désobéissent : impossible de valider une partie.'}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
              {(inventory.rappel || 0) > 0 && (
                <button
                  type="button"
                  onClick={onOpenInventory}
                  className={`flex-1 py-2.5 px-4 rounded-xl ${theme.subCardBg} border ${theme.border} text-xs font-black uppercase text-cyan-300 hover:opacity-90`}
                               >
                  Aller à l&apos;Inventaire (Rappel)
                </button>
              )}
              <button
                type="button"
                onClick={onRequestRestartRun}
                className="flex-1 py-2.5 px-4 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-black uppercase"
                           >
                Relancer une run
              </button>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmitGame} className={`max-w-3xl mx-auto ${theme.cardBg} border ${theme.border} rounded-3xl p-6 space-y-6`}>
        <div className={`flex flex-wrap justify-between items-center gap-2 border-b ${theme.subBorder} pb-3`}>
          <h2 className="text-lg font-black text-slate-100 uppercase">Valider Game #{nextGameNumber}</h2>
          <span className={`text-xs font-bold border px-3 py-1 rounded-xl ${theme.badgeBg}`}>
            {getRoundLabel(nextRoundType)}
          </span>
        </div>

        {formError && (
          <div className="bg-red-950/80 border border-red-500/60 text-red-200 text-xs font-bold p-3 rounded-xl flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
            <span>{formError}</span>
          </div>
        )}

        {/* 1. CHAMPION JOUÉ */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase text-slate-300">1. Champion Joué dans la Game</label>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
            {aliveChampions.map((c) => {
              const meta = findChampionById(c.id);
              const diso = getDisobedienceInfo(c.id);
              const isSelected = c.id === selectedChampId;

              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedChampId(c.id)}
                  className={`p-2 rounded-2xl border text-center flex flex-col items-center gap-1.5 transition-all ${
                    isSelected
                      ? theme.selectedCard
                      : `${theme.subCardBg} ${theme.subBorder} hover:border-white/40`
                  }`}
                >
                  <ChampionPortrait champion={meta} sizeClass="w-10 h-10" textClass="text-xl" />
                   <span className={`text-[9px] font-bold ${diso.isDisobedient ? 'text-red-400 font-black' : 'text-slate-400'}`}>
                    {diso.isDisobedient ? 'DÉSOBÉIT' : `${diso.count}/${diso.windowSize} réc.`}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. RÉSULTAT */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase text-slate-300">2. Résultat de la Partie</label>
          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => setResult('win')}
              className={`flex-1 py-3.5 rounded-2xl font-black text-xs uppercase border transition-all ${
                result === 'win'
                  ? 'bg-emerald-950/80 border-emerald-400 text-emerald-300'
                  : `${theme.subCardBg} ${theme.subBorder} text-slate-400`
              }`}
            >
              Victoire {isStreakBonusEligible ? '(+20 LP Bonus)' : ''}
            </button>
        
            <button
              type="button"
              onClick={() => {
                setResult('loss');
                setUseAegis(false);
                setUseAgilityCloak(false);
                setCloakStolenChampId('');
                setSelectedBall('none');
              }}
              className={`flex-1 py-3.5 rounded-2xl font-black text-xs uppercase border transition-all ${
                result === 'loss'
                  ? 'bg-red-950/80 border-red-400 text-red-300'
                  : `${theme.subCardBg} ${theme.subBorder} text-slate-400`
              }`}
            >
               Défaite
            </button>
          </div>
        </div>

        {/* 3. ENNEMIS TUÉS */}
        <div className={`space-y-3 ${theme.subCardBg} p-4 rounded-2xl border ${theme.subBorder}`}>
          <div className="flex justify-between items-center">
            <label className="text-xs font-bold uppercase text-slate-300 flex items-center gap-2">
              <Skull className="w-4 h-4 text-red-400" /> 3. Ennemis Tués ({killedEnemies.length}/5)
            </label>
            {killedEnemies.length === 5 && (
              <span className="text-[10px] font-black text-cyan-300 bg-cyan-950 border border-cyan-500/40 px-2.5 py-0.5 rounded-full">
                👑 5 ENNEMIS TUÉS (Master Ball en Victoire)
              </span>
            )}
          </div>

          {killedEnemies.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {killedEnemies.map((id, idx) => {
                const meta = findChampionById(id);
                return (
                  <span
                    key={`${id}-${idx}`}
                    className="bg-red-950/70 border border-red-800/60 text-red-200 text-xs px-2.5 py-1 rounded-xl flex items-center gap-1.5 font-bold"
                  >
                    {meta.icon} {meta.name}
                    <button type="button" onClick={() => handleRemoveKilledEnemy(id)} className="hover:text-white">
                      <X className="w-3.5 h-3.5" />
                        </button>
                
                  </span>
                );
              })}
            </div>
          )}

          {killedEnemies.length < 5 && (
            <div className="space-y-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-3" />
                <input
                  type="text"
                  placeholder="Rechercher un champion tué..."
                  value={enemySearch}
                  onChange={(e) => setEnemySearch(e.target.value)}
                  className={`w-full ${theme.cardBg} border ${theme.subBorder} rounded-xl pl-9 pr-3 py-2 text-xs text-slate-200`}
                />
              </div>

              <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto">
                {filteredEnemiesSearch.map((champ) => (
                  <button
                    key={champ.id}
                    type="button"
                    onClick={() => handleAddKilledEnemy(champ.id)}
                    className={`${theme.cardBg} hover:opacity-80 border ${theme.subBorder} text-slate-300 text-xs px-2.5 py-1 rounded-xl flex items-center gap-1.5`}
                  >
                    <ChampionPortrait champion={champ} sizeClass="w-5 h-5" textClass="text-xs" />
                    <span>{champ.name}</span>
                              </button>
              
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 4. OBJETS & POKÉBALLS À UTILISER */}
        <div className={`space-y-3 ${theme.subCardBg} p-4 rounded-2xl border ${theme.subBorder}`}>
          <label className="text-xs font-bold uppercase text-slate-300 flex items-center gap-2">
            <Package className={`w-4 h-4 ${theme.accentText}`} /> 4. Objets &amp; Pokéballs à utiliser
          </label>
          {result === 'loss' && (
            <p className="text-[11px] font-bold text-red-300 bg-red-950/40 border border-red-500/30 rounded-xl px-3 py-2">
              Consommables indisponibles en cas de défaite : aucun objet ne sera utilisé.
            </p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
            <button
              type="button"
              disabled={result !== 'win' || (inventory.aegisOfValor || 0) <= 0}
              onClick={() => setUseAegis((v) => !v)}
              className={`p-3 rounded-xl border text-left flex items-center justify-between transition-all ${
                useAegis
                  ? 'border-cyan-400 bg-cyan-950/60 text-cyan-200'
                  : (inventory.aegisOfValor || 0) > 0
                  ? `${theme.cardBg} ${theme.subBorder} text-slate-200 hover:border-cyan-500/40`
                  : `${theme.subCardBg} border-slate-900 text-slate-600 cursor-not-allowed`
              }`}
            >
              <div>
                <div className="font-bold">🛡️ Égide of Valor ({inventory.aegisOfValor || 0})</div>
                <div className="text-[10px] text-slate-400">Double les LP de base (+40 LP)</div>
              </div>
              <span
                className={`w-4 h-4 rounded border flex items-center justify-center ${
                  useAegis ? 'bg-cyan-500 border-cyan-300 text-slate-950' : 'border-slate-600'
                }`}
             >
                 {useAegis && <Check className="w-3 h-3 stroke-[3]" />}
              </span>
            </button>
              
            <button
              type="button"
              disabled={result !== 'win' || (inventory.agilityCloak || 0) <= 0}
              onClick={() => setUseAgilityCloak((v) => !v)}
              className={`p-3 rounded-xl border text-left flex items-center justify-between transition-all ${
                useAgilityCloak
                  ? 'border-amber-400 bg-amber-950/60 text-amber-200'
                  : (inventory.agilityCloak || 0) > 0
                  ? `${theme.cardBg} ${theme.subBorder} text-slate-200 hover:border-amber-500/40`
                  : `${theme.subCardBg} border-slate-900 text-slate-600 cursor-not-allowed`
              }`}
            >
              <div>
                <div className="font-bold">🧥 Cape d&apos;Agilité ({inventory.agilityCloak || 0})</div>
                <div className="text-[10px] text-slate-400">Ajoute 1 champion allié dans le pool de capture (bloque les Balls)</div>
              </div>
              <span
                className={`w-4 h-4 rounded border flex items-center justify-center ${
                  useAgilityCloak ? 'bg-amber-500 border-amber-300 text-slate-950' : 'border-slate-600'
                }`}
              >
                {useAgilityCloak && <Check className="w-3 h-3 stroke-[3]" />}
              </span>
            </button>
        
          </div>

          {useAgilityCloak && (
            <div className="bg-amber-950/30 border border-amber-500/40 rounded-xl p-3 space-y-2">
              <div className="text-[11px] font-black uppercase text-amber-300">
                Champion allié à ajouter au pool de capture :
              </div>
              <select
                value={cloakStolenChampId}
                onChange={(e) => setCloakStolenChampId(e.target.value)}
                className={`w-full ${theme.cardBg} border border-amber-500/40 rounded-xl px-3 py-2 text-xs text-slate-100 font-bold`}
              >
                {cloakCandidates.map((c) => (
                  <option key={c.id} value={c.id} className="bg-slate-900">
                    {c.icon} {c.name} ({c.role})
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="space-y-2 pt-1">
            <div className="text-[11px] font-bold uppercase text-slate-400">Pokéball en Round Capture :</div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
              <button
                type="button"
                onClick={() => setSelectedBall('none')}
                className={`py-2.5 px-3 rounded-xl font-black border transition-all ${
                  selectedBall === 'none'
                    ? theme.selectedCard
                    : `${theme.cardBg} ${theme.subBorder} text-slate-400`
                }`}
              >
                Aucune Ball
              </button>
              <button
                type="button"
                disabled={result !== 'win' || (inventory.superBall || 0) <= 0 || useAgilityCloak}
                onClick={() => setSelectedBall('superBall')}
                className={`py-2.5 px-3 rounded-xl font-black border transition-all ${
                  selectedBall === 'superBall'
                    ? 'bg-cyan-950/80 border-cyan-400 text-cyan-200'
                    : (inventory.superBall || 0) > 0 && !useAgilityCloak
                    ? `${theme.cardBg} ${theme.subBorder} text-slate-200 hover:border-cyan-500/50`
                    : `${theme.subCardBg} border-slate-900 text-slate-600 cursor-not-allowed`
                }`}
              >
                🔵🔴 Super Ball ({inventory.superBall || 0})
              </button>
              <button
                type="button"
                disabled={result !== 'win' || (inventory.masterBall || 0) <= 0 || useAgilityCloak}
                onClick={() => setSelectedBall('masterBall')}
                className={`py-2.5 px-3 rounded-xl font-black border transition-all ${
                  selectedBall === 'masterBall'
                    ? 'bg-purple-950/90 border-purple-300 text-purple-100'
                    : (inventory.masterBall || 0) > 0 && !useAgilityCloak
                    ? `${theme.cardBg} ${theme.subBorder} text-purple-300 hover:border-purple-400/60`
                    : `${theme.subCardBg} border-slate-900 text-slate-600 cursor-not-allowed`
                }`}
              >
                🟣🟣 Master Ball ({inventory.masterBall || 0})
              </button>
            </div>
          </div>

          {!useAgilityCloak && selectedBall !== 'none' && capturePool.length > 0 && (
            <div className={`${theme.cardBg} border ${theme.subBorder} rounded-xl p-3 space-y-2`}>
              <div className="text-[11px] font-bold uppercase text-slate-300">
                Cible prioritaire ({selectedBall === 'masterBall' ? '100% garantie' : '60% de chance'}) :
              </div>
              <div className="flex flex-wrap gap-1.5">
                {capturePool.map((id) => {
                  const meta = findChampionById(id);
                  const active = id === preferredTargetId;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setPreferredTargetId(id)}
                      className={`px-2.5 py-1 rounded-xl border text-xs font-bold flex items-center gap-1 ${
                        active
                          ? theme.selectedCard
                          : `${theme.subCardBg} ${theme.subBorder} text-slate-400 hover:text-slate-200`
                      }`}
                    >
                      <span>{meta.icon}</span>
                      <span>{meta.name}</span>
                            </button>
                
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* PROBABILITÉS DE CAPTURE PAR CHAMPION */}
        {capturePool.length > 0 && (
          <div className={`${theme.cardBg} border ${theme.border} p-4 rounded-2xl space-y-3`}>
            <div className="flex justify-between items-center text-xs">
              <span className={`font-black uppercase ${theme.accentText} flex items-center gap-1.5`}>
                <Target className={`w-4 h-4 ${theme.accentText}`} /> Probabilités de Capture
              </span>
              <span className="text-[11px] text-slate-400 font-bold">
                {isCaptureEligible || selectedBall !== 'none' || useAgilityCloak ? 'Actif en Victoire' : 'Round sans capture'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {computedCaptureProbas.map((entry) => {
                const meta = findChampionById(entry.id);
                return (
                  <div
                    key={entry.id}
                    className={`px-3 py-2 rounded-xl border flex items-center justify-between text-xs font-bold ${
                      entry.isTarget && selectedBall !== 'none'
                        ? theme.selectedCard
                        : `${theme.subCardBg} ${theme.subBorder} text-slate-200`
                    }`}
                  >
                    <span className="truncate flex items-center gap-1.5">
                      <span>{meta.icon}</span>
                      <span>{meta.name}</span>
                    </span>
                    <span className="font-black text-amber-300 ml-2">{entry.pct}%</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <button
          type="submit"
          className={`w-full py-4 ${theme.primaryBtn} font-black text-xs uppercase rounded-2xl shadow-xl transition-all`}
        >
          Valider et résoudre le match
            </button>
      </form>
    </>
  );
}

// ==========================================
// ONGLET ROSTER (TIMELINE + CARTES CHAMPIONS)
// ==========================================
function RosterTab({ runState, getDisobedienceInfo, theme }) {
  const { roster, games } = runState;
  const aliveChampions = roster.filter((c) => c.lives > 0);
  const deadChampions = roster.filter((c) => c.lives <= 0);
  const nextGameNumber = games.length + 1;

  const upcomingRounds = useMemo(
  () => getRoundSchedule(games, nextGameNumber, 10),
  [games, nextGameNumber]
);

  return (
    <div className="space-y-6">
      <div className={`${theme.cardBg} border ${theme.border} rounded-3xl p-5 space-y-3`}>
        <div className="flex justify-between items-center text-xs">
          <span className="font-black text-slate-200 uppercase tracking-wider">Évolution des Rounds à Venir</span>
          <span className="text-slate-400">Round Actuel : #{nextGameNumber}</span>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2">
          {upcomingRounds.map((rd) => (
            <div
              key={rd.roundNum}
              className={`p-3 rounded-2xl border text-center min-w-[85px] shrink-0 flex flex-col justify-between ${
                rd.roundNum === nextGameNumber
                  ? theme.selectedCard
                  : `${theme.subCardBg} ${theme.subBorder}`
              }`}
            >
              <div className="text-[10px] font-black text-slate-400">R#{rd.roundNum}</div>
              <div className="my-1.5 flex flex-col items-center gap-1">
                {rd.isLore && <span className="text-xs">📜</span>}
                {rd.isRival && <span className="text-xs">⚔️</span>}
                {rd.isCap && <span className={`text-[10px] font-bold ${theme.accentText}`}>🎯 Cap</span>}
                {!rd.isLore && !rd.isRival && !rd.isCap && <span className="text-xs text-slate-500">⚔️</span>}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-black text-slate-200 uppercase tracking-wider">
          Roster Actif ({aliveChampions.length}/6 Vivants)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {aliveChampions.map((c) => {
            const meta = findChampionById(c.id);
            const stats = getChampionStatsFromGames(c.id, games);
            const diso = getDisobedienceInfo(c.id);

            return (
              <div
                key={c.id}
                className={`p-4 rounded-3xl border ${theme.cardBg} flex flex-col justify-between space-y-3 ${
                  diso.isDisobedient ? 'border-red-500/70 ring-1 ring-red-500/40' : theme.border
                }`}
              >
                <div className="flex items-center gap-3">
                  <ChampionPortrait champion={meta} sizeClass="w-12 h-12" textClass="text-2xl" />
                  <div className="min-w-0 flex-1">
                    <div className="font-black text-sm text-white truncate">{meta.name}</div>
                    <div className="text-[10px] text-slate-400 font-bold uppercase">{meta.role}</div>
                  </div>
                </div>

                <div className={`${theme.subCardBg} p-2.5 rounded-2xl border ${theme.subBorder} text-[11px] space-y-1`}>
                  <div className="flex justify-between text-slate-300">
                    <span>Victoires :</span>
                    <span className="font-bold text-emerald-400">{c.wins || 0}</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Série en cours :</span>
                    <span className="font-bold text-amber-400">{stats.activeStreak}V</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Parties récentes :</span>
                    <span className={diso.isDisobedient ? 'text-red-400 font-black' : 'text-slate-300'}>
                      {diso.isInfinite ? 'Illimité (Solo)' : `${diso.count}/${diso.windowSize}`}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {deadChampions.length > 0 && (
        <div className="space-y-2 pt-2">
          <h4 className="text-xs font-black text-red-400 uppercase tracking-wider">Champions K.O. ({deadChampions.length})</h4>
          <div className="flex flex-wrap gap-2">
            {deadChampions.map((c) => {
              const meta = findChampionById(c.id);
              return (
                <span
                  key={c.id}
                  className="bg-red-950/40 border border-red-900/60 text-red-300 text-xs px-3 py-1.5 rounded-2xl flex items-center gap-2 font-bold"
                >
                  <Skull className="w-3.5 h-3.5 text-red-400" />
                  {meta.icon} {meta.name}
                </span>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

// ==========================================
// ONGLET INVENTAIRE
// ==========================================
function InventoryTab({ runState, setRunState, deadChampIdsSet, registerDexCapture, onTriggerSwapModal, currentUserId, theme }) {
  const { inventory, consecutiveLosses, isRunActive, roster, bench, eggProgress } = runState;
    const runStateRef = useRef(runState);
  runStateRef.current = runState;
  const antoine = getAntoineBackpackStatus(consecutiveLosses, isRunActive);

  const [starterChoicePool, setStarterChoicePool] = useState([]);
  const [fragmentChoicePool, setFragmentChoicePool] = useState([]);
  const [actionMsg, setActionMsg] = useState('');

  // Sélecteurs interactifs d'objets
  const [rappelTargetId, setRappelTargetId] = useState('');
  const [rerollTargetId, setRerollTargetId] = useState('');
  const [trade1Id, setTrade1Id] = useState('');
  const [trade2Id, setTrade2Id] = useState('');
  const [neekoPlayers, setNeekoPlayers] = useState([]);
const [neekoLoading, setNeekoLoading] = useState(false);
const [neekoOpen, setNeekoOpen] = useState(false);
const [neekoError, setNeekoError] = useState('');
const [neekoPlayerId, setNeekoPlayerId] = useState('');
const [neekoChampionId, setNeekoChampionId] = useState('');
  const [mainCharSearch, setMainCharSearch] = useState('');
  const [mainCharTargetId, setMainCharTargetId] = useState('');

  const aliveRoster = useMemo(() => roster.filter((c) => c.lives > 0), [roster]);
  const deadRoster = useMemo(() => roster.filter((c) => c.lives <= 0), [roster]);

  const ownedItems = useMemo(
    () => Object.values(ITEM_META).filter((item) => (inventory[item.key] || 0) > 0),
    [inventory]
  );

  const excludedPoolIds = useMemo(() => {
    const set = new Set(deadChampIdsSet);
    roster.forEach((c) => set.add(c.id));
    (bench || []).forEach((c) => set.add(c.id));
    return set;
  }, [deadChampIdsSet, roster, bench]);

  const eligiblePoolChamps = useMemo(
    () => ALL_CHAMPIONS.filter((c) => !excludedPoolIds.has(c.id)),
    [excludedPoolIds]
  );

  const filteredMainCharChamps = useMemo(() => {
    const q = mainCharSearch.trim().toLowerCase();
    if (!q) return eligiblePoolChamps.slice(0, 24);
    return eligiblePoolChamps.filter((c) => c.name.toLowerCase().includes(q) || c.role.toLowerCase().includes(q)).slice(0, 24);
  }, [eligiblePoolChamps, mainCharSearch]);

  useEffect(() => {
    if (!deadRoster.some((c) => c.id === rappelTargetId)) {
      setRappelTargetId(deadRoster[0]?.id || '');
    }
  }, [deadRoster, rappelTargetId]);

  useEffect(() => {
    if (!aliveRoster.some((c) => c.id === rerollTargetId)) {
      setRerollTargetId(aliveRoster[0]?.id || '');
    }
    if (!aliveRoster.some((c) => c.id === trade1Id)) {
      setTrade1Id(aliveRoster[0]?.id || '');
    }
    if (!aliveRoster.some((c) => c.id === trade2Id) || trade2Id === trade1Id) {
      const second = aliveRoster.find((c) => c.id !== (trade1Id || aliveRoster[0]?.id));
      setTrade2Id(second?.id || '');
    }
  }, [aliveRoster, rerollTargetId, trade1Id, trade2Id]);

  useEffect(() => {
    if (!eligiblePoolChamps.some((c) => c.id === mainCharTargetId)) {
      setMainCharTargetId(eligiblePoolChamps[0]?.id || '');
    }
  }, [eligiblePoolChamps, mainCharTargetId]);

  const handleHatchPrismaticEgg = () => {
    if ((inventory.prismaticEgg || 0) <= 0 || eggProgress < 5) return;
    const [randomChamp] = pickRandomDistinct(ALL_CHAMPIONS, 1, excludedPoolIds);
    const bonusItems = [
      pickWeightedItem(new Set(['prismaticEgg'])),
      pickWeightedItem(new Set(['prismaticEgg']))
    ];

    if (randomChamp && aliveRoster.length >= 6) {
      setRunState((prev) => ({
        ...prev,
        eggProgress: 0,
        inventory: {
          ...prev.inventory,
          prismaticEgg: Math.max(0, prev.inventory.prismaticEgg - 1)
        }
      }));
      onTriggerSwapModal(randomChamp, '🥚 Œuf Prismatique', bonusItems);
      return;
    }

    setRunState((prev) => {
      const nextInv = {
        ...prev.inventory,
        prismaticEgg: Math.max(0, prev.inventory.prismaticEgg - 1)
      };
      bonusItems.forEach((key) => {
        nextInv[key] = (nextInv[key] || 0) + getItemRewardAmount(key);
      });
      const nextRoster =
        randomChamp && !prev.roster.some((c) => c.id === randomChamp.id)
          ? [...prev.roster, { id: randomChamp.id, lives: 1, wins: 0, captured: true }]
          : prev.roster;

      return {
        ...prev,
        eggProgress: 0,
        inventory: nextInv,
        roster: nextRoster
      };
    });

    if (randomChamp) registerDexCapture(randomChamp.id);
    setActionMsg(
      `🥚 Œuf Prismatique éclos : ${randomChamp ? randomChamp.name : 'Aucun champion dispo'} + ${bonusItems
        .map((k) => formatItemRewardLabel(k))
        .join(' & ')} !`
    );
  };

  const handleUseNewStarter = () => {
    if ((inventory.newStarter || 0) <= 0) return;
    setStarterChoicePool(pickRandomDistinct(ALL_CHAMPIONS, 3, excludedPoolIds));
  };

  const handlePickNewStarter = (champ) => {
    if (aliveRoster.length >= 6) {
      setRunState((prev) => ({
        ...prev,
        inventory: { ...prev.inventory, newStarter: Math.max(0, prev.inventory.newStarter - 1) }
      }));
      onTriggerSwapModal(champ, '🌟 Nouveau Starter');
      setStarterChoicePool([]);
      return;
    }

    setRunState((prev) => ({
      ...prev,
      inventory: { ...prev.inventory, newStarter: Math.max(0, prev.inventory.newStarter - 1) },
      roster: prev.roster.some((c) => c.id === champ.id)
        ? prev.roster
        : [...prev.roster, { id: champ.id, lives: 1, wins: 0, captured: true }]
    }));
    registerDexCapture(champ.id);
    setStarterChoicePool([]);
    setActionMsg(`🌟 Nouveau Starter activé : ${champ.name} rejoint le roster !`);
  };

  const handleRevealFragments = () => {
    if ((inventory.champFragment || 0) < 3) return;
    setFragmentChoicePool(pickRandomDistinct(ALL_CHAMPIONS, 3, excludedPoolIds));
  };

  const handlePickFragmentChampion = (champ) => {
    if (aliveRoster.length >= 6) {
      setRunState((prev) => ({
        ...prev,
        inventory: { ...prev.inventory, champFragment: Math.max(0, prev.inventory.champFragment - 3) }
      }));
      onTriggerSwapModal(champ, '🧩 Fragments de Champion (x3)');
      setFragmentChoicePool([]);
      return;
    }

    setRunState((prev) => ({
      ...prev,
      inventory: { ...prev.inventory, champFragment: Math.max(0, prev.inventory.champFragment - 3) },
      roster: prev.roster.some((c) => c.id === champ.id)
        ? prev.roster
        : [...prev.roster, { id: champ.id, lives: 1, wins: 0, captured: true }]
    }));
    registerDexCapture(champ.id);
    setFragmentChoicePool([]);
    setActionMsg(`🧩 3 Fragments assemblés : ${champ.name} rejoint le roster !`);
  };

  const handleUseRappel = () => {
    if ((inventory.rappel || 0) <= 0 || !rappelTargetId) return;
    if (aliveRoster.length >= 6) {
      setActionMsg('Impossible de ressusciter un champion quand ton roster actif est déjà à 6/6.');
      return;
    }
    const meta = findChampionById(rappelTargetId);
    setRunState((prev) => ({
      ...prev,
      inventory: { ...prev.inventory, rappel: Math.max(0, prev.inventory.rappel - 1) },
      roster: prev.roster.map((c) => (c.id === rappelTargetId ? { ...c, lives: 1 } : c))
    }));
    setActionMsg(`💚 Rappel utilisé : ${meta.name} est revenu à la vie !`);
  };

 
const handleUseReroll = () => {
  if ((inventory.reroll || 0) <= 0 || !rerollTargetId) return;

  const [replacement] = pickRandomDistinct(
    ALL_CHAMPIONS,
    1,
    excludedPoolIds
  );

  if (!replacement) {
    setActionMsg('Aucun nouveau champion disponible dans le pool pour le Reroll.');
    return;
  }

  const oldMeta = findChampionById(rerollTargetId);

  setRunState((prev) => ({
    ...prev,
    inventory: {
      ...prev.inventory,
      reroll: Math.max(0, prev.inventory.reroll - 1)
    },
    roster: prev.roster.map((c) =>
      c.id === rerollTargetId
        ? { id: replacement.id, lives: 1, wins: 0, captured: true }
        : c
    ),
    betweenRoundActions: [
      ...(prev.betweenRoundActions || []),
      {
        type: 'reroll',
        gameNumber: prev.games?.length || 0,
        item: 'Reroll 1 pour 1',
        description: `${oldMeta.name} remplacé par ${replacement.name}`,
        championBefore: oldMeta.name,
        championAfter: replacement.name
      }
    ]
  }));

  registerDexCapture(replacement.id);

  setActionMsg(
    `🔂 Reroll 1 pour 1 : ${oldMeta.name} a été échangé contre ${replacement.name} !`
  );
};


 
const handleUseTrade2for1 = () => {
  if (
    (inventory.trade2for1 || 0) <= 0 ||
    !trade1Id ||
    !trade2Id ||
    trade1Id === trade2Id
  ) return;

  const [replacement] = pickRandomDistinct(
    ALL_CHAMPIONS,
    1,
    excludedPoolIds
  );

  if (!replacement) {
    setActionMsg('Aucun champion disponible pour cet échange.');
    return;
  }

  const name1 = findChampionById(trade1Id).name;
  const name2 = findChampionById(trade2Id).name;

  setRunState((prev) => ({
    ...prev,
    inventory: {
      ...prev.inventory,
      trade2for1: Math.max(0, prev.inventory.trade2for1 - 1)
    },
    roster: prev.roster
      .filter((c) => c.id !== trade1Id && c.id !== trade2Id)
      .concat({
        id: replacement.id,
        lives: 1,
        wins: 0,
        captured: true
      }),
    betweenRoundActions: [
      ...(prev.betweenRoundActions || []),
      {
        type: 'trade2for1',
        gameNumber: prev.games?.length || 0,
        item: 'Échange 2 pour 1',
        description: `${name1} et ${name2} échangés contre ${replacement.name}`,
        championsBefore: [name1, name2],
        championAfter: replacement.name
      }
    ]
  }));

  registerDexCapture(replacement.id);

  setActionMsg(
    `🔀 Échange 2 pour 1 : ${name1} & ${name2} remplacés par ${replacement.name} !`
  );
};


 const handleOpenNeekoSelector = async () => {
  if ((inventory.neekoTail || 0) <= 0) return;

  setNeekoLoading(true);
  setNeekoError('');
  setNeekoPlayers([]);
  setNeekoPlayerId('');
  setNeekoChampionId('');

  try {
    const { data, error } = await getCommunityPlayers();
    if (error) throw error;

    const players = (data || []).filter(
      (player) =>
        player.user_id !== currentUserId &&
        player.username &&
        (player.roster || []).some(
          (champ) => Number(champ.lives) > 0
        )
    );

    setNeekoPlayers(players);
    setNeekoOpen(true);
  } catch (error) {
    setNeekoError(
      error.message || 'Impossible de charger les rosters.'
    );
    setNeekoOpen(true);
  } finally {
    setNeekoLoading(false);
  }
};



const handleUseNeekoTail = async () => {
  if (
    (inventory.neekoTail || 0) <= 0 ||
    !neekoPlayerId ||
    !neekoChampionId ||
    neekoLoading
  ) {
    return;
  }

  setNeekoLoading(true);
  setNeekoError('');

  try {
    const { data, error } = await getCommunityPlayers();
    if (error) throw error;

    const latestPlayers = (data || []).filter(
      (player) =>
        player.user_id !== currentUserId &&
        player.username &&
        (player.roster || []).some(
          (champ) => Number(champ.lives) > 0
        )
    );

    setNeekoPlayers(latestPlayers);

    const targetPlayer = latestPlayers.find(
      (player) => player.user_id === neekoPlayerId
    );

    const sourceChampion = targetPlayer?.roster?.find(
      (champ) =>
        champ.id === neekoChampionId &&
        Number(champ.lives) > 0
    );

    if (!sourceChampion) {
      setActionMsg(
        'Ce champion n’est plus vivant dans le roster de ce joueur. Sélectionne un autre champion.'
      );
      setNeekoChampionId('');
      return;
    }

    // Relire l'état personnel après le chargement réseau.
    const latestOwnState = runStateRef.current;
    const latestInventory = latestOwnState.inventory || {};
    const latestRoster = latestOwnState.roster || [];
    const latestBench = latestOwnState.bench || [];

    if ((latestInventory.neekoTail || 0) <= 0) {
      setActionMsg('Tu ne possèdes plus de Queue de Neeko.');
      return;
    }

    const latestExcludedIds = new Set(deadChampIdsSet);
    latestRoster.forEach((champ) => latestExcludedIds.add(champ.id));
    latestBench.forEach((champ) => latestExcludedIds.add(champ.id));

    if (latestExcludedIds.has(sourceChampion.id)) {
      setActionMsg(
        'Tu possèdes déjà ce champion ou il est indisponible.'
      );
      setNeekoChampionId('');
      return;
    }

    const chosen = findChampionById(sourceChampion.id);

    if (!chosen?.id) {
      setActionMsg('Champion introuvable dans le catalogue.');
      return;
    }

    const latestAliveCount = latestRoster.filter(
      (champ) => Number(champ.lives) > 0
    ).length;

    if (latestAliveCount >= 6) {
         onTriggerSwapModal(
  chosen,
  '🦊 Queue de Neeko',
  null,
  {
    consumeItemKey: 'neekoTail',
    neekoSourcePlayerId: neekoPlayerId,
    neekoSourcePlayerName: targetPlayer.username,
    neekoSourceChampionId: neekoChampionId
  }
);

      setNeekoOpen(false);
      return;
    }

     // Vérification finale avec l'état le plus récent.
    const currentState = runStateRef.current;
    const currentInventory = currentState.inventory || {};
    const currentRoster = currentState.roster || [];

    const alreadyOwned = currentRoster.some(
      (champ) => champ.id === chosen.id
    );

    const aliveCount = currentRoster.filter(
      (champ) => Number(champ.lives) > 0
    ).length;

    if (
      (currentInventory.neekoTail || 0) <= 0 ||
      alreadyOwned ||
      aliveCount >= 6
    ) {
      setActionMsg(
        'Ton roster ou ton inventaire a changé. Vérifie ton roster avant de réessayer.'
      );
      return;
    }

      const nextState = {
      ...currentState,
      inventory: {
        ...currentInventory,
        neekoTail: currentInventory.neekoTail - 1
      },
      roster: [
        ...currentRoster,
        {
          id: chosen.id,
          lives: 1,
          wins: 0,
          captured: true
        }
      ],
      betweenRoundActions: [
        ...(currentState.betweenRoundActions || []),
        {
          type: 'neeko',
          gameNumber: currentState.games?.length || 0,
          item: 'Queue de Neeko',
          description: `${chosen.name} copié depuis le roster de ${targetPlayer.username}`,
          championAfter: chosen.name,
          sourcePlayer: targetPlayer.username
        }
      ]
    };

    runStateRef.current = nextState;
    setRunState(nextState);

    registerDexCapture(chosen.id);

    setActionMsg(
      `🦊 Queue de Neeko : ${chosen.name} a été copié depuis le roster de ${targetPlayer.username} !`
    );

    setNeekoOpen(false);
  } catch (error) {
    setNeekoError(
      error.message || 'Impossible de vérifier le roster adverse.'
    );
  } finally {
    setNeekoLoading(false);
  }
};


  const handleUsePandoraBox = () => {
    if ((inventory.pandoraBox || 0) <= 0 || aliveRoster.length === 0) return;
    const replacements = pickRandomDistinct(ALL_CHAMPIONS, aliveRoster.length, excludedPoolIds);
    if (replacements.length < aliveRoster.length) {
      setActionMsg('Pas assez de champions restants dans le pool pour ouvrir la Boîte de Pandore.');
      return;
    }
    let idx = 0;
    setRunState((prev) => ({
      ...prev,
      inventory: { ...prev.inventory, pandoraBox: Math.max(0, prev.inventory.pandoraBox - 1) },
      roster: prev.roster.map((c) => {
        if (c.lives <= 0) return c;
        const rep = replacements[idx++];
        return { id: rep.id, lives: 1, wins: 0, captured: true };
      })
    }));
    replacements.forEach((rep) => registerDexCapture(rep.id));
    setActionMsg(`📦 Boîte de Pandore ouverte : tout ton roster actif a été relancé (${replacements.map((r) => r.name).join(', ')}) !`);
  };

  const handleUseMainCharacter = () => {
    if ((inventory.mainCharacterSyndrome || 0) <= 0 || !mainCharTargetId) return;
    const chosen = findChampionById(mainCharTargetId);
    if (aliveRoster.length >= 6) {
      setRunState((prev) => ({
        ...prev,
        inventory: {
          ...prev.inventory,
          mainCharacterSyndrome: Math.max(0, prev.inventory.mainCharacterSyndrome - 1)
        }
      }));
      onTriggerSwapModal(chosen, '👑 Syndrome du Main Character');
      return;
    }
    setRunState((prev) => ({
      ...prev,
      inventory: {
        ...prev.inventory,
        mainCharacterSyndrome: Math.max(0, prev.inventory.mainCharacterSyndrome - 1)
      },
      roster: prev.roster.some((c) => c.id === chosen.id)
        ? prev.roster
        : [...prev.roster, { id: chosen.id, lives: 1, wins: 0, captured: true }]
    }));
    registerDexCapture(chosen.id);
    setActionMsg(`👑 Syndrome du Main Character : ${chosen.name} rejoint ton roster !`);
  };

  return (
    <div className="space-y-6">
      {actionMsg && (
        <div className="bg-emerald-950/70 border border-emerald-500/50 text-emerald-200 text-xs font-bold p-3.5 rounded-2xl flex items-center justify-between">
          <span>{actionMsg}</span>
          <button type="button" onClick={() => setActionMsg('')}>
            <X className="w-4 h-4" />
        </button>
        </div>
      )}

      <div className="p-4 rounded-2xl border border-amber-400 ring-2 ring-amber-400/60 bg-amber-950/35 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{antoine.badge}</span>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-black text-sm text-amber-300">{antoine.name}</span>
              <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-200 border border-amber-400/40">
                {antoine.statusTag}
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-0.5">{antoine.description}</p>
          </div>
        </div>
      </div>

      {ownedItems.length === 0 ? (
        <div className={`${theme.cardBg} border ${theme.border} rounded-3xl p-8 text-center text-xs text-slate-400 font-bold`}>
          Ton sac à dos est vide pour le moment (à part Antoine).
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {ownedItems.map((item) => {
            const qty = inventory[item.key] || 0;
            return (
              <div
                key={item.key}
                className={`p-4 rounded-2xl border ${item.border} ${item.bg} flex flex-col justify-between gap-2`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="text-2xl">{item.icon}</span>
                    <div>
                      <div className={`font-black text-sm ${item.text}`}>{item.name}</div>
                      <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">
                        {item.category}
                      </span>
                    </div>
                  </div>
                  <span className="text-lg font-black text-white bg-slate-950/80 px-2.5 py-0.5 rounded-xl border border-slate-800">
                    x{qty}
                  </span>
                </div>
                <p className="text-xs text-slate-300/90 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      )}

      {/* FRAGMENTS DE CHAMPION (x3) */}
      {(inventory.champFragment || 0) >= 3 && (
        <div className={`${theme.cardBg} border ${theme.border} rounded-2xl p-4 space-y-3`}>
          <div className="text-xs font-black uppercase text-slate-200">
            🧩 Assembler 3 Fragments de Champion ({inventory.champFragment} disponibles)
          </div>
          {fragmentChoicePool.length === 0 ? (
            <button
              type="button"
              onClick={handleRevealFragments}
              className={`px-4 py-2 rounded-xl ${theme.primaryBtn} font-black text-xs uppercase`}
            >
              Révéler 3 Champions
          </button>
          ) : (
            <div className="flex flex-wrap gap-2">
              {fragmentChoicePool.map((champ) => (
                <button
                  key={champ.id}
                  type="button"
                  onClick={() => handlePickFragmentChampion(champ)}
                  className={`px-3 py-2 rounded-xl ${theme.subCardBg} border ${theme.border} text-xs font-bold text-white hover:opacity-90`}
                >
                  {champ.icon} {champ.name}
                    </button>
            
              ))}
            </div>
          )}
        </div>
      )}

      {/* RAPPEL */}
      {(inventory.rappel || 0) > 0 && (
        <div className={`${theme.cardBg} border border-cyan-500/40 rounded-2xl p-4 space-y-3`}>
          <div className="text-xs font-black uppercase text-cyan-300">💚 Utiliser un Rappel</div>
          {deadRoster.length === 0 ? (
            <div className="text-xs text-slate-400">Aucun champion K.O. à ressusciter.</div>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={rappelTargetId}
                onChange={(e) => setRappelTargetId(e.target.value)}
                className={`${theme.subCardBg} border ${theme.subBorder} rounded-xl px-3 py-2 text-xs text-white font-bold`}
              >
                {deadRoster.map((c) => {
                  const meta = findChampionById(c.id);
                  return (
                    <option key={c.id} value={c.id} className="bg-slate-900">
                      {meta.icon} {meta.name}
                    </option>
                  );
                })}
              </select>
              <button
                type="button"
                onClick={handleUseRappel}
                className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-black text-xs uppercase"
              >
                Ressusciter
           </button>
            </div>
          )}
        </div>
      )}

      {/* REROLL 1 POUR 1 */}
      {(inventory.reroll || 0) > 0 && aliveRoster.length > 0 && (
        <div className={`${theme.cardBg} border border-cyan-500/40 rounded-2xl p-4 space-y-3`}>
          <div className="text-xs font-black uppercase text-cyan-300">🔂 Utiliser un Reroll 1 pour 1</div>
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={rerollTargetId}
              onChange={(e) => setRerollTargetId(e.target.value)}
              className={`${theme.subCardBg} border ${theme.subBorder} rounded-xl px-3 py-2 text-xs text-white font-bold`}
            >
              {aliveRoster.map((c) => {
                const meta = findChampionById(c.id);
                return (
                  <option key={c.id} value={c.id} className="bg-slate-900">
                    {meta.icon} {meta.name}
                  </option>
                );
              })}
            </select>
            <button
              type="button"
              onClick={handleUseReroll}
              className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-black text-xs uppercase"
            >
              Relancer ce champion
         </button>
          </div>
        </div>
      )}

      {/* ÉCHANGE 2 POUR 1 */}
      {(inventory.trade2for1 || 0) > 0 && aliveRoster.length >= 2 && (
        <div className={`${theme.cardBg} border ${theme.border} rounded-2xl p-4 space-y-3`}>
          <div className="text-xs font-black uppercase text-slate-200">🔀 Utiliser un Échange 2 pour 1</div>
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={trade1Id}
              onChange={(e) => setTrade1Id(e.target.value)}
              className={`${theme.subCardBg} border ${theme.subBorder} rounded-xl px-3 py-2 text-xs text-white font-bold`}
            >
              {aliveRoster.map((c) => {
                const meta = findChampionById(c.id);
                return (
                  <option key={c.id} value={c.id} className="bg-slate-900">
                    {meta.icon} {meta.name}
                  </option>
                );
              })}
            </select>
            <span className="text-xs font-black text-slate-400">+</span>
            <select
              value={trade2Id}
              onChange={(e) => setTrade2Id(e.target.value)}
              className={`${theme.subCardBg} border ${theme.subBorder} rounded-xl px-3 py-2 text-xs text-white font-bold`}
            >
              {aliveRoster
                .filter((c) => c.id !== trade1Id)
                .map((c) => {
                  const meta = findChampionById(c.id);
                  return (
                    <option key={c.id} value={c.id} className="bg-slate-900">
                      {meta.icon} {meta.name}
                    </option>
                  );
                })}
            </select>
            <button
              type="button"
              onClick={handleUseTrade2for1}
              className={`px-4 py-2 rounded-xl ${theme.primaryBtn} font-black text-xs uppercase`}
            >
              Échanger contre 1 aléatoire
         </button>
          </div>
        </div>
      )}

      
{/* QUEUE DE NEEKO */}
{(inventory.neekoTail || 0) > 0 && (
  <div className={`${theme.cardBg} border border-cyan-500/40 rounded-2xl p-4 space-y-3`}>
    <div className="text-xs font-black uppercase text-cyan-300">
      🦊 Utiliser une Queue de Neeko
    </div>

    {!neekoOpen ? (
      <button
        type="button"
        onClick={handleOpenNeekoSelector}
        disabled={neekoLoading}
        className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-black text-xs uppercase disabled:opacity-50"
      >
        {neekoLoading ? 'Chargement...' : 'Inspecter les joueurs'}
      </button>
    ) : (
      <div className="space-y-3">
        {neekoLoading ? (
          <p className="text-xs text-slate-400">
            Actualisation des rosters...
          </p>
        ) : neekoError ? (
          <p className="text-xs text-red-400">{neekoError}</p>
        ) : neekoPlayers.length === 0 ? (
          <p className="text-xs text-slate-400">
            Aucun autre joueur ne possède de champion vivant dans son roster.
          </p>
        ) : (
          <>
            <div className="text-[11px] font-black uppercase text-slate-400">
              1. Choisir un joueur à inspecter
            </div>

            <div className="flex flex-wrap gap-2">
              {neekoPlayers.map((player) => (
                <button
                  key={player.user_id}
                  type="button"
                  onClick={() => {
                    setNeekoPlayerId(player.user_id);
                    setNeekoChampionId('');
                  }}
                  className={`px-3 py-2 rounded-xl border text-xs font-bold ${
                    neekoPlayerId === player.user_id
                      ? theme.selectedCard
                      : `${theme.subCardBg} ${theme.subBorder} text-slate-300`
                  }`}
                >
                  {player.username}
                </button>
              ))}
            </div>

            {neekoPlayerId && (() => {
              const selectedPlayer = neekoPlayers.find(
                (player) => player.user_id === neekoPlayerId
              );

              const availableChampions = (
                selectedPlayer?.roster || []
              ).filter(
                (champ) =>
                  Number(champ.lives) > 0 &&
                  !excludedPoolIds.has(champ.id)
              );

              return (
                <div className="space-y-2">
                  <div className="text-[11px] font-black uppercase text-slate-400">
                    2. Roster actif de {selectedPlayer?.username}
                  </div>

                  {availableChampions.length === 0 ? (
                    <p className="text-xs text-slate-400">
                      Aucun champion vivant disponible à copier.
                    </p>
                  ) : (
                    <div className="grid grid-cols-2 gap-2">
                      {availableChampions.map((champ) => {
                        const meta = findChampionById(champ.id);
                        const selected = neekoChampionId === champ.id;

                        return (
                          <button
                            key={champ.id}
                            type="button"
                            onClick={() => setNeekoChampionId(champ.id)}
                            className={`p-2 rounded-xl border text-left flex items-center gap-2 ${
                              selected
                                ? theme.selectedCard
                                : `${theme.subCardBg} ${theme.subBorder}`
                            }`}
                          >
                            <span className="text-lg">{meta.icon}</span>
                            <span className="text-xs font-bold text-white">
                              {meta.name}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })()}
          </>
        )}

        <div className="flex flex-wrap gap-2 pt-1">
          <button
            type="button"
            onClick={handleUseNeekoTail}
            disabled={!neekoPlayerId || !neekoChampionId || neekoLoading}
            className="flex-1 px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-black text-xs uppercase disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Copier ce champion
          </button>

          <button
            type="button"
            onClick={() => {
              setNeekoOpen(false);
              setNeekoPlayerId('');
              setNeekoChampionId('');
              setNeekoError('');
            }}
            className={`px-4 py-2 rounded-xl ${theme.subCardBg} border ${theme.subBorder} text-xs font-bold text-slate-300`}
          >
            Annuler
          </button>
        </div>
      </div>
    )}
  </div>
)}


      {/* ŒUF PRISMATIQUE */}
      {(inventory.prismaticEgg || 0) > 0 && (
        <div className={`${theme.cardBg} border border-purple-500/50 rounded-2xl p-4 flex items-center justify-between gap-3`}>
          <div className="text-xs font-bold text-purple-200">
            🥚 Œuf Prismatique ({eggProgress}/5 rounds) — Éclosion : 1 champion aléatoire + 2 objets
          </div>
          <button
            type="button"
            disabled={eggProgress < 5}
            onClick={handleHatchPrismaticEgg}
            className={`px-4 py-2 rounded-xl text-xs font-black uppercase ${
              eggProgress >= 5
                ? 'bg-purple-600 hover:bg-purple-500 text-white'
                : 'bg-slate-800 text-slate-500 cursor-not-allowed'
            }`}
          >
            Faire éclore
        </button>
        </div>
      )}

      {/* NOUVEAU STARTER */}
      {(inventory.newStarter || 0) > 0 && (
        <div className={`${theme.cardBg} border border-cyan-500/40 rounded-2xl p-4 space-y-3`}>
          <div className="text-xs font-black uppercase text-cyan-300">🌟 Nouveau Starter Rare</div>
          {starterChoicePool.length === 0 ? (
            <button
              type="button"
              onClick={handleUseNewStarter}
              className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-black text-xs uppercase"
            >
              Révéler 3 Starters
          </button>
          ) : (
            <div className="flex flex-wrap gap-2">
              {starterChoicePool.map((champ) => (
                <button
                  key={champ.id}
                  type="button"
                  onClick={() => handlePickNewStarter(champ)}
                  className="px-3 py-2 rounded-xl bg-cyan-950 border border-cyan-400 text-xs font-bold text-cyan-200"
                >
                  {champ.icon} {champ.name}
                    </button>
            
              ))}
            </div>
          )}
        </div>
      )}

      {/* BOÎTE DE PANDORE */}
      {(inventory.pandoraBox || 0) > 0 && aliveRoster.length > 0 && (
        <div className={`${theme.cardBg} border border-fuchsia-500/50 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3`}>
          <div className="text-xs font-bold text-fuchsia-200">
            📦 Boîte de Pandore — Relance aléatoirement tous les champions vivants de ton roster ({aliveRoster.length}).
          </div>
          <button
            type="button"
            onClick={handleUsePandoraBox}
            className="px-4 py-2 rounded-xl bg-fuchsia-600 hover:bg-fuchsia-500 text-white font-black text-xs uppercase"
          >
            Ouvrir la Boîte
        </button>
        </div>
      )}

      {/* SYNDROME DU MAIN CHARACTER */}
      {(inventory.mainCharacterSyndrome || 0) > 0 && (
        <div className={`${theme.cardBg} border border-amber-400/50 rounded-2xl p-4 space-y-3`}>
          <div className="space-y-1">
            <div className="text-xs font-black uppercase text-amber-300">👑 Syndrome du Main Character (Épique)</div>
            <p className="text-[11px] text-slate-300">
              Choisis 1 champion dans la liste totale (hors champions déjà morts). Ce champion doit faire partie des 3 champions les plus maîtrisés sur ton compte LoL.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              placeholder="Filtrer par nom..."
              value={mainCharSearch}
              onChange={(e) => setMainCharSearch(e.target.value)}
              className={`${theme.subCardBg} border ${theme.subBorder} rounded-xl px-3 py-2 text-xs text-white`}
            />
            <select
              value={mainCharTargetId}
              onChange={(e) => setMainCharTargetId(e.target.value)}
              className={`${theme.subCardBg} border ${theme.subBorder} rounded-xl px-3 py-2 text-xs text-white font-bold`}
            >
              {filteredMainCharChamps.map((c) => (
                <option key={c.id} value={c.id} className="bg-slate-900">
                  {c.icon} {c.name} ({c.role})
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={handleUseMainCharacter}
              className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-black text-xs uppercase"
            >
              Recruter ce Main
          </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ==========================================
// ONGLET BIBLIOTHÈQUE / DEX
// ==========================================
function DexTab({ dexState, theme }) {
  const [search, setSearch] = useState('');
  const capturedMap = dexState?.champions || {};

  const filteredChamps = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ALL_CHAMPIONS.filter((c) => c.name.toLowerCase().includes(q) || c.role.toLowerCase().includes(q));
  }, [search]);

  const totalCaptured = useMemo(
    () => Object.values(capturedMap).filter((data) => (data.captures || 0) > 0).length,
    [capturedMap]
  );

  return (
    <div className="space-y-4">
      <div className={`${theme.cardBg} border ${theme.border} rounded-3xl p-5 flex flex-wrap justify-between items-center gap-4`}>
        <div>
          <h2 className="text-lg font-black text-white uppercase">Invocateur Dex</h2>
          <p className="text-xs text-slate-400">Progression globale de capture de votre profil.</p>
        </div>
        <div className="text-right">
          <div className={`text-2xl font-black ${theme.accentText}`}>
            {totalCaptured} / {ALL_CHAMPIONS.length}
          </div>
          <div className="text-[10px] font-bold text-slate-500 uppercase">Champions Capturés</div>
        </div>
      </div>

      <div className="relative">
        <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
        <input
          type="text"
          placeholder="Rechercher un champion dans la bibliothèque..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className={`w-full ${theme.cardBg} border ${theme.border} rounded-2xl pl-10 pr-4 py-2.5 text-xs text-slate-200`}
        />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2.5">
        {filteredChamps.map((champ) => {
          const data = capturedMap[champ.id] || { captures: 0 };
          const isCaptured = (data.captures || 0) > 0;

          return (
            <div
              key={champ.id}
              className={`p-3 rounded-2xl border text-center flex flex-col items-center gap-2 ${
                isCaptured ? `${theme.cardBg} ${theme.border} text-slate-100` : `${theme.subCardBg} ${theme.subBorder} opacity-40`
              }`}
            >
              <ChampionPortrait champion={champ} sizeClass="w-10 h-10" textClass="text-xl" />
              <div className="min-w-0 w-full">
                <div className="text-xs font-bold truncate">{champ.name}</div>
                <div className="text-[9px] text-slate-400 font-medium">{champ.role}</div>
              </div>
              {isCaptured && (
                <span className={`text-[9px] font-black px-2 py-0.5 rounded-full border ${theme.badgeBg}`}>
                  x{data.captures}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ==========================================
// ONGLET SUCCÈS
// ==========================================
function AchievementsTab({ runState, dexState, theme }) {
  const { games, rankIndex, roster, consecutiveWins } = runState;
  const capturedCount = Object.values(dexState?.champions || {}).filter((d) => (d.captures || 0) > 0).length;
  const totalWins = games.filter((g) => g.isWin).length;
  const maxStreak = games.reduce((best, g) => {
    if (!g.isWin) return best;
    return Math.max(best, g.streakBonus > 0 ? 3 : 1);
  }, consecutiveWins || 0);

  const achievementsList = [
    {
      id: 'first_win',
      name: 'Premier Sang',
      desc: 'Gagne ta première partie en NexusLocke',
      icon: '🗡️',
      current: totalWins,
      target: 1,
      unlocked: totalWins >= 1
    },
    {
      id: 'veteran_10_wins',
      name: 'Vétéran des Arènes',
      desc: 'Remporte 10 victoires au cours de ta run',
      icon: '🏅',
      current: totalWins,
      target: 10,
      unlocked: totalWins >= 10
    },
    {
      id: 'streak_3',
      name: 'Sur la Vague',
      desc: 'Réalise une série de 3 victoires consécutives',
      icon: '🔥',
      current: maxStreak,
      target: 3,
      unlocked: maxStreak >= 3
    },
    {
      id: 'team_ace',
      name: 'Cinq d’un coup',
      desc: 'Élimine les 5 ennemis dans une même game et remporte la partie',
      icon: '👑',
      current: games.some((g) => g.gainedItems?.some((i) => i.includes('Master Ball'))) ? 1 : 0,
      target: 1,
      unlocked: games.some((g) => g.gainedItems?.some((i) => i.includes('Master Ball')))
    },
    {
      id: 'full_roster_6',
      name: 'Équipe Complète',
      desc: 'Atteins 6 champions vivants dans ton roster',
      icon: '⚔️',
      current: roster.filter((c) => c.lives > 0).length,
      target: 6,
      unlocked: roster.filter((c) => c.lives > 0).length >= 6
    },
    {
      id: 'dex_10',
      name: 'Collectionneur',
      desc: 'Capture au moins 10 champions dans la bibliothèque',
      icon: '📚',
      current: capturedCount,
      target: 10,
      unlocked: capturedCount >= 10
    },
    {
      id: 'rank_silver',
      name: 'Ascension',
      desc: 'Atteins le rang Argent ou supérieur',
      icon: '🥈',
      current: rankIndex,
      target: 2,
      unlocked: rankIndex >= 2
    }
  ];

  const unlockedTotal = achievementsList.filter((a) => a.unlocked).length;

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <div className={`${theme.cardBg} border ${theme.border} rounded-3xl p-5 flex flex-wrap justify-between items-center gap-4`}>
        <div>
          <h2 className="text-lg font-black text-white uppercase">Succès d&apos;Invocateur</h2>
          <p className="text-xs text-slate-400">Suis tes accomplissements et ta progression sur la run et le Dex.</p>
        </div>
        <div className="text-right">
          <div className={`text-2xl font-black ${theme.accentText}`}>
            {unlockedTotal} / {achievementsList.length}
          </div>
          <div className="text-[10px] font-bold text-slate-500 uppercase">Succès Débloqués</div>
        </div>
      </div>

      <div className="space-y-2.5">
        {achievementsList.map((ach) => {
          const pct = Math.min(100, Math.round((Math.min(ach.current, ach.target) / ach.target) * 100));
          return (
            <div
              key={ach.id}
              className={`p-4 rounded-2xl border space-y-2.5 transition-all ${
                ach.unlocked
                  ? theme.selectedCard
                  : `${theme.cardBg} ${theme.subBorder} text-slate-300`
              }`}
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{ach.icon}</span>
                  <div>
                    <div className="font-black text-xs uppercase text-white">{ach.name}</div>
                    <div className="text-xs text-slate-400">{ach.desc}</div>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <span
                    className={`text-xs font-black px-3 py-1 rounded-xl uppercase ${
                      ach.unlocked
                        ? theme.badgeBg
                        : `${theme.subCardBg} text-slate-400 border ${theme.subBorder}`
                    }`}
                  >
                    {ach.unlocked ? 'Débloqué' : `${Math.min(ach.current, ach.target)}/${ach.target}`}
                  </span>
                </div>
              </div>

              <div className={`w-full ${theme.subCardBg} rounded-full h-1.5 border ${theme.subBorder} overflow-hidden`}>
                <div
                  className={`h-full transition-all ${ach.unlocked ? 'bg-amber-400' : 'bg-white/40'}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ==========================================
// ONGLET RANG & ARÈNE
// ==========================================
function RankTab({ runState, theme }) {
  const { rankIndex, lp } = runState;
  const currentRank = RANKS[rankIndex] || RANKS[0];

  return (
    <div className={`max-w-2xl mx-auto ${theme.cardBg} border ${theme.border} rounded-3xl p-6 space-y-6 text-center`}>
      <div className="space-y-2">
        <span className="text-5xl">{currentRank.badge}</span>
        <h2 className="text-2xl font-black text-white uppercase">{currentRank.name}</h2>
        <div className="text-xs font-bold text-slate-400">Progression Actuelle : {lp} / 100 LP</div>
      </div>

      <div className={`w-full ${theme.subCardBg} rounded-full h-3 border ${theme.subBorder} overflow-hidden`}>
        <div className="bg-gradient-to-r from-amber-400 to-emerald-400 h-full transition-all" style={{ width: `${lp}%` }} />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-2">
        {RANKS.map((rk, idx) => (
          <div
            key={rk.name}
            className={`p-2.5 rounded-2xl border text-center ${
              idx === rankIndex ? theme.selectedCard : `${theme.subCardBg} ${theme.subBorder} text-slate-500`
            }`}
          >
            <div className="text-lg">{rk.badge}</div>
            <div className="text-[10px] font-bold truncate">{rk.name}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CommunityTab({ theme, currentUserId }) {
  const [players, setPlayers] = useState([]);
  const [selectedPlayerId, setSelectedPlayerId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;

    const loadPlayers = async () => {
      setLoading(true);
      setError('');

      try {
        const { data, error: requestError } =
          await getCommunityLeaderboard();

        if (requestError) throw requestError;

        if (!cancelled) {
          setPlayers(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || 'Impossible de charger le classement.');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadPlayers();

    return () => {
      cancelled = true;
    };
  }, []);

  const selectedPlayer = players.find(
    (player) => player.user_id === selectedPlayerId
  );

  const renderChampionList = (champions, emptyMessage, isDead = false) => {
    if (!champions || champions.length === 0) {
      return (
        <p className="text-xs text-slate-500 italic">
          {emptyMessage}
        </p>
      );
    }

    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {champions.map((champ, index) => {
          const meta = findChampionById(champ.id);

          return (
            <div
              key={`${champ.id}-${index}`}
              className={`p-2 rounded-xl border flex items-center gap-2 ${
                isDead
                  ? 'bg-red-950/30 border-red-500/30 opacity-70'
                  : `${theme.subCardBg} ${theme.subBorder}`
              }`}
            >
              <ChampionPortrait
                champion={meta}
                sizeClass="w-9 h-9"
                textClass="text-lg"
              />
              <div className="min-w-0">
                <div className="text-xs font-black text-white truncate">
                  {meta.name}
                </div>
                <div className="text-[10px] text-slate-400">
                  {isDead ? '☠️ Éliminé' : `${champ.wins || 0} victoire(s)`}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  if (loading) {
    return (
      <div className={`${theme.cardBg} border ${theme.border} rounded-3xl p-8 text-center text-sm text-slate-400`}>
        Chargement du classement...
      </div>
    );
  }

  if (error) {
    return (
      <div className={`${theme.cardBg} border border-red-500/40 rounded-3xl p-6 text-center space-y-3`}>
        <p className="text-sm font-bold text-red-300">{error}</p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="px-4 py-2 rounded-xl bg-red-700 text-white text-xs font-bold"
        >
          Réessayer
        </button>
      </div>
    );
  }

  if (selectedPlayer) {
    const rank = RANKS[selectedPlayer.rank_index] || RANKS[0];

    return (
      <div className="max-w-4xl mx-auto space-y-4">
        <button
          type="button"
          onClick={() => setSelectedPlayerId(null)}
          className="text-xs font-bold text-slate-400 hover:text-white"
        >
          ← Retour au classement
        </button>

        <div className={`${theme.cardBg} border ${theme.border} rounded-3xl p-6 space-y-5`}>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-xs text-slate-400 font-bold uppercase">
                Profil joueur
              </div>
              <h2 className="text-2xl font-black text-white">
                {selectedPlayer.username}
                {selectedPlayer.user_id === currentUserId && (
                  <span className="ml-2 text-xs text-emerald-400">Toi</span>
                )}
              </h2>
            </div>

            <div className="text-center">
              <div className="text-4xl">{rank.badge}</div>
              <div className={`font-black ${theme.accentText}`}>
                {rank.name}
              </div>
              <div className="text-xs text-slate-400">
                {selectedPlayer.current_lp} / 100 LP
              </div>
            </div>
          </div>

          <div className={`h-2 rounded-full overflow-hidden ${theme.subCardBg}`}>
            <div
              className="h-full bg-gradient-to-r from-amber-400 to-emerald-400"
              style={{
                width: `${Math.min(100, Math.max(0, selectedPlayer.current_lp))}%`
              }}
            />
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className={`rounded-xl p-3 text-center ${theme.subCardBg}`}>
              <div className="text-xl font-black text-white">
                {selectedPlayer.total_runs}
              </div>
              <div className="text-[10px] text-slate-400">Runs</div>
            </div>
            <div className={`rounded-xl p-3 text-center ${theme.subCardBg}`}>
              <div className="text-xl font-black text-white">
                {selectedPlayer.unique_champions}
              </div>
              <div className="text-[10px] text-slate-400">Champions uniques</div>
            </div>
            <div className={`rounded-xl p-3 text-center ${theme.subCardBg}`}>
              <div className="text-xl font-black text-white">
                {selectedPlayer.max_lp}
              </div>
              <div className="text-[10px] text-slate-400">Meilleur LP</div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-4 space-y-3">
            <h3 className="text-sm font-black text-emerald-300 uppercase">
              Roster vivant
            </h3>
            {selectedPlayer.is_run_active
              ? renderChampionList(
                  selectedPlayer.alive_roster,
                  'Aucun champion vivant.'
                )
              : <p className="text-xs text-slate-500">Aucune run active.</p>}
          </div>

          <div className="border-t border-white/10 pt-4 space-y-3">
            <h3 className="text-sm font-black text-red-300 uppercase">
              Champions morts dans la run
            </h3>
            {selectedPlayer.is_run_active
              ? renderChampionList(
                  selectedPlayer.dead_roster,
                  'Aucun champion mort.',
                  true
                )
              : <p className="text-xs text-slate-500">Aucune run active.</p>}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-3">
      <div className={`${theme.cardBg} border ${theme.border} rounded-3xl p-5`}>
        <h2 className={`text-xl font-black uppercase ${theme.accentText}`}>
          Classement NexusLocke
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Classement des joueurs par rang, LP et nombre de runs.
          Sélectionne un joueur pour consulter son profil.
        </p>
      </div>

      {players.length === 0 ? (
        <div className={`${theme.cardBg} border ${theme.border} rounded-2xl p-6 text-center text-sm text-slate-400`}>
          Aucun joueur classé pour le moment.
        </div>
      ) : (
        players.map((player, index) => {
          const rank = RANKS[player.rank_index] || RANKS[0];

          return (
            <button
              key={player.user_id}
              type="button"
              onClick={() => setSelectedPlayerId(player.user_id)}
              className={`w-full ${theme.cardBg} border ${theme.border} hover:border-white/40 rounded-2xl p-4 flex items-center gap-3 text-left transition-all`}
            >
              <div className="w-8 text-center font-black text-slate-400">
                #{index + 1}
              </div>

              <div className="text-2xl">{rank.badge}</div>

              <div className="flex-1 min-w-0">
                <div className="font-black text-sm text-white truncate">
                  {player.username}
                  {player.user_id === currentUserId && (
                    <span className="ml-2 text-[10px] text-emerald-400">TOI</span>
                  )}
                </div>
                <div className="text-[10px] text-slate-400">
                  {rank.name} • {player.total_runs} runs
                </div>
              </div>

              <div className="text-right shrink-0">
                <div className="font-black text-amber-300">
                  {player.current_lp} LP
                </div>
                <div className="text-[10px] text-slate-500">
                  {player.unique_champions} champions
                </div>
              </div>

              <ChevronRight className="w-4 h-4 text-slate-500" />
            </button>
          );
        })
      )}
    </div>
  );
}

// ==========================================
// ONGLET HISTORIQUE
// ==========================================

function HistoryTab({ games, betweenRoundActions = [], theme }) {
  if (!games || games.length === 0) {
    return (
      <div className={`${theme.cardBg} border ${theme.border} rounded-3xl p-8 text-center text-xs text-slate-400 font-bold`}>
        Aucun match enregistré pour le moment.
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-3">
      {games.map((g, idx) => {
        const rewards = [
          ...(g.gainedItems || []),
          ...(g.capturedChamp
            ? [`Champion capturé : ${g.capturedChamp.name}`]
            : [])
        ];
          const actions = (betweenRoundActions || []).filter(
          (action) => action.gameNumber === g.gameNumber
        );

        return (
          <div
            key={idx}
            className={`p-4 rounded-2xl border space-y-3 ${
              g.isEvent
                ? 'bg-violet-950/20 border-violet-500/40'
                : g.isWin
                ? 'bg-emerald-950/20 border-emerald-500/40'
                : 'bg-red-950/20 border-red-500/40'
            }`}
          >
            <div className="flex flex-wrap justify-between items-start gap-3">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{g.championIcon}</span>
                <div>
                  <div className="font-black text-xs text-white">
                    Round #{g.gameNumber} — {g.championName}
                  </div>
                  <div className="text-[10px] font-bold text-slate-400">
                    {g.isEvent
                      ? `Lore — ${g.eventTitle} (choix ${g.eventChoice})`
                      : g.roundType}
                  </div>
                  {g.isEvent && g.eventResult && (
                    <div className="text-[10px] text-violet-300 mt-1">
                      {g.eventResult}
                    </div>
                  )}
                  {g.isRivalDuel && (
                    <div className="text-[10px] text-slate-300 mt-1">
                      Adversaire : {g.rivalUsername} — {g.rivalChampionName}
                    </div>
                  )}
                </div>
              </div>

              <div className="text-right">
                <div className={`font-black text-xs ${
                  g.isEvent
                    ? 'text-violet-300'
                    : g.isWin
                    ? 'text-emerald-400'
                    : 'text-red-400'
                }`}>
                  {g.isEvent
                    ? 'ÉVÉNEMENT'
                    : g.isWin
                    ? 'VICTOIRE'
                    : 'DÉFAITE'}
                </div>
                <div className="text-[10px] text-slate-400 font-bold">
                  {g.lpDelta >= 0 ? `+${g.lpDelta}` : g.lpDelta} LP
                </div>
              </div>
            </div>

            {rewards.length > 0 && (
              <div className={`${theme.subCardBg} border ${theme.subBorder} rounded-xl p-3 space-y-1.5`}>
                <div className="text-[10px] font-black uppercase tracking-wider text-emerald-300">
                  🎁 Récompenses obtenues
                </div>
                {rewards.map((item, rewardIdx) => (
                  <div key={rewardIdx} className="text-xs text-slate-200 flex items-start gap-2">
                    <span className="text-emerald-400">+</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            )}

            {g.usedItems?.length > 0 && (
              <div className={`${theme.subCardBg} border ${theme.subBorder} rounded-xl p-3 space-y-1.5`}>
                <div className="text-[10px] font-black uppercase tracking-wider text-amber-300">
                  📦 Objets consommés
                </div>
                {g.usedItems.map((item, itemIdx) => (
                  <div key={itemIdx} className="text-xs text-slate-300 flex items-start gap-2">
                    <span className="text-amber-400">−</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            )}
                        {actions.length > 0 && (
              <div className={`${theme.subCardBg} border ${theme.subBorder} rounded-xl p-3 space-y-1.5`}>
                <div className="text-[10px] font-black uppercase tracking-wider text-sky-300">
                  🔄 Actions entre les rounds
                </div>
                {actions.map((action, actionIdx) => (
                  <div key={actionIdx} className="text-xs text-slate-200">
                    <span className="font-bold text-sky-300">
                      {action.item}
                    </span>
                    <span> — {action.description}</span>
                  </div>
                ))}
              </div>
            )}

            {rewards.length === 0 && (!g.usedItems || g.usedItems.length === 0) && (
              <div className="text-[10px] text-slate-500 italic">
                Aucune récompense ni objet consommé enregistré.
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}


// ==========================================
// ONGLET RÈGLES COMPLET
// ==========================================
function RulesTab({ theme }) {
  return (
    <div className={`max-w-4xl mx-auto ${theme.cardBg} border ${theme.border} rounded-3xl p-6 space-y-6 text-xs text-slate-300 leading-relaxed`}>
      <div className={`border-b ${theme.subBorder} pb-3`}>
        <h2 className={`text-xl font-black uppercase ${theme.accentText}`}>Règles Officielles — NexusLocke</h2>
        <p className="text-slate-400 mt-1">Guide complet du jeu, taux de drop des objets et mécaniques des rounds.</p>
      </div>

      <div className="space-y-3">
        <h3 className={`text-sm font-black uppercase ${theme.accentText}`}>Règles de Base du NexusLocke</h3>
        <ul className="list-disc pl-5 space-y-1 text-slate-300">
          <li><strong>Mort définitive :</strong> un champion perdu en défaite passe à 0 vie et ne peut plus être joué (sauf résurrection via Rappel).</li>
          <li><strong>Cap du Roster (6 Max) :</strong> Ton roster ne peut jamais dépasser 6 champions vivants. Si tu en captures un 7ème, une fenêtre d’échange s’ouvre.</li>
          <li><strong>Désobéissance Dynamique :</strong> Selon la taille de ton roster (1 solo = illimité, 2-3 = 5/10, 4-5 = 4/7, 6 = 3/5 games récentes max).</li>
          <li><strong>Rounds Capture &amp; Arène :</strong> Captures aux games 1, 2 puis toutes les 3 games. À 100 LP, le round devient une Épreuve d’Arène.</li>
          <li><strong>LP &amp; Pénalités :</strong> +20 LP en victoire (+20 bonus dès la 3e victoire de suite). Cap à 100 LP. Défaite en Arène = retour à 80 LP.</li>
          <li><strong>Master Ball :</strong> Offerte sur une victoire en ayant éliminé les 5 champions ennemis distincts dans la partie.</li>
        </ul>
      </div>

      <div className={`border-t ${theme.subBorder} pt-4 space-y-2`}>
        <h3 className={`text-sm font-black uppercase ${theme.accentText}`}>Round Arène (Promotion) &amp; Récompenses</h3>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>Déclenchement :</strong> Dès que vous atteignez le plafond de <strong>100 LP</strong>, le prochain round devient automatiquement un <strong>Round Arène (Promotion)</strong> (cumulable avec un Round Capture si les cycles coïncident).</li>
          <li><strong>Récompenses de Victoire :</strong> Vous montez immédiatement au <strong>rang supérieur</strong> (remise à 0 LP) et vous recevez <strong>2 objets aléatoires</strong> ainsi que <strong>1 champion aléatoire offert</strong> directement ajouté à votre roster (avec échange si vous êtes déjà à 6/6).</li>
          <li><strong>En cas de Défaite :</strong> Votre champion joué meurt définitivement et vous redescendez à <strong>80 LP</strong> (il faudra regagner un match standard pour retenter l’Arène).</li>
        </ul>
      </div>

      <div className={`border-t ${theme.subBorder} pt-4 space-y-2`}>
        <h3 className={`text-sm font-black uppercase ${theme.accentText}`}>Rounds Spéciaux (Lore &amp; Rivals)</h3>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>Événements Lore (#5, #15, #25...) :</strong> Choix narratifs à 2 options offrant consommables ou bonus.</li>
          <li><strong>Rounds Rival (#10, #20, #30...) :</strong> Duel 1v1 avec un ami présent tiré au sort. Ton champion survit même en cas de défaite.</li>
        </ul>
      </div>

      <div className={`border-t ${theme.subBorder} pt-4 space-y-3`}>
        <h3 className={`text-sm font-black uppercase ${theme.accentText}`}>Objets &amp; Raretés</h3>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>Taux de drop par rareté :</strong> 70% Objets Communs • 25% Objets Rares • 5% Objets Épiques.</li>
        </ul>

        <div className="space-y-2 pt-1">
          <div className="font-black text-slate-200 uppercase text-[11px]">Objets Communs (70%)</div>
          <ul className="list-disc pl-5 space-y-1">
            <li>Super Ball : 60% de chances de capturer la cible choisie lors d’un round Capture.</li>
            <li>Fragment de Champion : Obtenus 2 par 2 ; 3 fragments permettent de choisir 1 champion parmi 3.</li>
            <li>Échange 2 pour 1 : Échange 2 champions vivants contre 1 champion aléatoire.</li>
            <li>Cape d’Agilité : Ajoute 1 champion allié dans le pool de capture (bloque les Balls).</li>
            <li>Égide of Valor : Double les LP de base d’une victoire (+40 LP au lieu de +20 LP).</li>
          </ul>
        </div>

        <div className="space-y-2 pt-1">
          <div className="font-black text-cyan-300 uppercase text-[11px]">Objets Rares (25%)</div>
          <ul className="list-disc pl-5 space-y-1">
            <li>Master Ball : Capture garantie (100%) de la cible choisie sur une victoire en round Capture.</li>
            <li>Rappel : Ramène un champion K.O. à la vie.</li>
            <li>Reroll 1 pour 1 : Échange 1 champion de ton roster contre 1 autre champion aléatoire.</li>
            <li>Queue de Neeko : Acquiert un champion issu du roster d’un allié.</li>
            <li>Nouveau Starter : Tire 3 nouveaux starters et te permet d’en choisir 1 pour ton roster.</li>
          </ul>
        </div>

        <div className="space-y-2 pt-1">
          <div className="font-black text-purple-300 uppercase text-[11px]">Objets Épiques (5%)</div>
          <ul className="list-disc pl-5 space-y-1">
            <li>Œuf Prismatique : Éclot après 5 rounds et octroie 1 champion aléatoire (sans choix) + 2 objets aléatoires (hors Œuf).</li>
            <li>Boîte de Pandore : Relance aléatoirement tous les champions vivants de ton roster sans changer sa taille.</li>
            <li>Syndrome du Main Character : Permet d’ajouter 1 champion de son choix dans la liste totale (hors champions déjà morts). Ce champion doit faire partie des 3 champions les plus maîtrisés sur le compte LoL.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// COMPOSANT PRINCIPAL APP
// ==========================================
export default function App() {
  
  const [authSession, setAuthSession] = useState(null);
  const [authReady, setAuthReady] = useState(false);
const [authProfile, setAuthProfile] = useState(null);
const [authProfileReady, setAuthProfileReady] = useState(false);
const [authError, setAuthError] = useState('');
const [authMessage, setAuthMessage] = useState('');
const [authEmail, setAuthEmail] = useState('');
const [authPassword, setAuthPassword] = useState('');
const [authUsername, setAuthUsername] = useState('');
const [authMode, setAuthMode] = useState('login');
const [authLoading, setAuthLoading] = useState(false);
  

  useEffect(() => {
    if (!authSession?.user?.id) {
      setAuthProfile(null);
      setActivePlayer(null);
      setAuthProfileReady(true);
      return;
    }

    let cancelled = false;
    setAuthProfileReady(false);

    const loadProfile = async () => {
      setAuthError('');

      try {
        const { data, error } = await getMyProfile(authSession.user.id);
        if (error) throw error;
        if (cancelled) return;

      setAuthProfile(data);
setAuthUsername(data?.username || '');
setActivePlayer(data?.username || null);
      } catch (error) {
        if (cancelled) return;
        console.error('Erreur de chargement du profil :', error);
        setAuthError('Impossible de charger ton profil. Réessaie.');
      } finally {
        if (!cancelled) setAuthProfileReady(true);
      }
    };

    loadProfile();

    return () => {
      cancelled = true;
    };
  }, [authSession]);
  


  
  const handleEmailLogin = async () => {
    setAuthError('');
    setAuthMessage('');
    setAuthLoading(true);

    try {
      const { error } = await signInWithEmail({
        email: authEmail.trim(),
        password: authPassword,
      });

      if (error) throw error;
    } catch (error) {
      setAuthError(error.message || 'Connexion impossible.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleEmailSignup = async () => {
    setAuthError('');
    setAuthMessage('');
    setAuthLoading(true);

    try {
      const { data, error } = await signUpWithEmail({
        email: authEmail.trim(),
        password: authPassword,
        username: authUsername.trim(),
      });

      if (error) throw error;

      if (!data.session) {
        setAuthMessage(
          'Inscription réussie ! Vérifie ta boîte mail pour confirmer ton adresse avant de te connecter.'
        );
      } else {
        setAuthMessage('Compte créé avec succès !');
      }
    } catch (error) {
      setAuthError(error.message || 'Inscription impossible.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setAuthError('');
    setAuthMessage('');

    try {
      const { error } = await signInWithGoogle();
      if (error) throw error;
    } catch (error) {
      setAuthError(error.message || 'Connexion Google impossible.');
    }
  };

  const handleUsernameSave = async () => {
    setAuthError('');
    setAuthMessage('');
    setAuthLoading(true);

    try {
      const { data: username, error } = await setMyUsername(authUsername);
if (error) throw error;

      setAuthProfile((previous) => ({
        ...previous,
        username,
      }));

      setAuthMessage('Ton pseudo est enregistré !');
    } catch (error) {
      setAuthError(error.message || 'Impossible d’enregistrer ce pseudo.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    setAuthError('');

    try {
      const { error } = await signOut();
      if (error) throw error;

    setAuthProfile(null);
setActivePlayer(null);
setAuthUsername('');
    } catch (error) {
      setAuthError(error.message || 'Déconnexion impossible.');
    }
  };

  useEffect(() => {
    if (!isCloudConfigured || !supabase) {
      setAuthReady(true);
      return;
    }

    let mounted = true;

    supabase.auth.getSession().then(({ data, error }) => {
      if (!mounted) return;

      if (error) {
        console.error('Erreur de récupération de session :', error);
      }

      setAuthSession(data.session);
      setAuthReady(true);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setAuthSession(session);
      setAuthReady(true);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const [activePlayer, setActivePlayer] = useState(null);

  const [themeKey, setThemeKey] = useState(() => {
    const savedTheme = readStorageItem(THEME_STORAGE_KEY);
    return REGION_THEMES[savedTheme] ? savedTheme : 'shadowIsles';
  });

    useEffect(() => {
    writeStorageItem(THEME_STORAGE_KEY, themeKey);
  }, [themeKey]);

  const [runState, setRunState] = useState(createEmptyRunState);

  const theme = runState.darkAntoineUnlocked
    ? DARK_ANTOINE_THEME
    : REGION_THEMES[themeKey] || REGION_THEMES.shadowIsles;
  const runStateRef = useRef(runState);
runStateRef.current = runState;
const [dexState, setDexState] = useState(createEmptyDexState);
  const [cloudGameStateReady, setCloudGameStateReady] = useState(false);
const [cloudGameStateError, setCloudGameStateError] = useState('');
  const [cloudGameStateUserId, setCloudGameStateUserId] = useState(null);
  const [activeTab, setActiveTab] = useState('game');

  const [modalSummary, setModalSummary] = useState(null);
    const [darkAntoineModalOpen, setDarkAntoineModalOpen] = useState(false);
  const [pendingSwap, setPendingSwap] = useState(null);

  const [postMatchLoreEvent, setPostMatchLoreEvent] = useState(null);
  const [postMatchRivalOpen, setPostMatchRivalOpen] = useState(false);
  const [communityPlayers, setCommunityPlayers] = useState([]);
const [communityPlayersLoading, setCommunityPlayersLoading] = useState(false);
const [communityPlayersError, setCommunityPlayersError] = useState('');
  const [saveFeedback, setSaveFeedback] = useState('');
  const [restartConfirmOpen, setRestartConfirmOpen] = useState(false);

const [rivalPresentPlayers, setRivalPresentPlayers] = useState([]);
const [rivalRolledPlayer, setRivalRolledPlayer] = useState(null);
const [rivalOwnChampionId, setRivalOwnChampionId] = useState('');
const [rivalEnemyChampionId, setRivalEnemyChampionId] = useState('');
const [rivalOutcomeMsg, setRivalOutcomeMsg] = useState('');
  const [rivalOutcomeRewards, setRivalOutcomeRewards] = useState([]);
  
  useEffect(() => {
  if (!authSession?.user?.id) {
    setCommunityPlayers([]);
    return;
  }

  let cancelled = false;

  const loadCommunityPlayers = async () => {
    setCommunityPlayersLoading(true);
    setCommunityPlayersError('');

    try {
      const { data, error } = await getCommunityPlayers();
      if (error) throw error;

      if (!cancelled) {
        setCommunityPlayers(
          (data || []).filter(
            (player) =>
              player.user_id !== authSession.user.id &&
              player.username
          )
        );
      }
    } catch (error) {
      if (!cancelled) {
        setCommunityPlayersError(
          error.message || 'Impossible de charger les joueurs.'
        );
      }
    } finally {
      if (!cancelled) setCommunityPlayersLoading(false);
    }
  };

  loadCommunityPlayers();

  return () => {
    cancelled = true;
  };
}, [authSession?.user?.id]);

useEffect(() => {
  const userId = authSession?.user?.id;

  if (!userId) {
  setCloudGameStateReady(false);
  setCloudGameStateUserId(null);
  return;
}

  let cancelled = false;

  const loadCloudGameState = async () => {
    setCloudGameStateReady(false);
    setCloudGameStateError('');
    setCloudGameStateUserId(null);

    try {
      const { data, error } = await getMyGameState(userId);

      if (error) throw error;
      if (cancelled) return;

      if (data) {
  const loadedRun = normalizeRunState(data.run_state || {});

  if (!loadedRun.isRunActive && (!loadedRun.starterPool || loadedRun.starterPool.length === 0)) {
    loadedRun.starterPool = pickRandomDistinct(ALL_CHAMPIONS, 3).map(
      (champ) => champ.id
    );
  }

  setRunState(loadedRun);

  const rawDex = data.dex_state || {};

  setDexState({
    champions:
      rawDex.champions && typeof rawDex.champions === 'object'
        ? rawDex.champions
        : {},
    stats: {
      totalRuns: Number(rawDex.stats?.totalRuns) || 0,
      totalWins: Number(rawDex.stats?.totalWins) || 0,
      maxRoundReached: Number(rawDex.stats?.maxRoundReached) || 0,
      maxLp: Number(rawDex.stats?.maxLp) || 0,
    },
  });
} else {
  const freshRun = {
    ...createEmptyRunState(),
    starterPool: pickRandomDistinct(ALL_CHAMPIONS, 3).map(
      (champ) => champ.id
    ),
  };

  setRunState(freshRun);
  setDexState(createEmptyDexState());
}

setCloudGameStateUserId(userId);
    } catch (error) {
      if (cancelled) return;

      console.error('Erreur de chargement cloud :', error);
      setCloudGameStateError(
        error.message || 'Impossible de charger ta sauvegarde cloud.'
      );
    } finally {
      if (!cancelled) setCloudGameStateReady(true);
    }
  };

  loadCloudGameState();

  return () => {
    cancelled = true;
  };
}, [authSession?.user?.id]);

 useEffect(() => {
  const userId = authSession?.user?.id;

  if (
    !userId ||
    !cloudGameStateReady ||
    cloudGameStateUserId !== userId ||
    cloudGameStateError
  ) {
    return;
  }

  const timeoutId = setTimeout(async () => {
    try {
      const { error } = await saveMyGameState({
        userId,
        runState,
        dexState,
      });

      if (error) throw error;
    } catch (error) {
      console.error('Erreur de sauvegarde cloud :', error);
      setSaveFeedback('Erreur lors de la sauvegarde cloud.');
    }
  }, 700);

  return () => clearTimeout(timeoutId);
}, [
  authSession?.user?.id,
  cloudGameStateReady,
  cloudGameStateUserId,
  cloudGameStateError,
  runState,
  dexState,
]);

 // Fin du useEffect de sauvegarde cloud précédent

useEffect(() => {
  if (!cloudGameStateReady) return;

  const currentLp = Number(runState.lp) || 0;

  setDexState((prev) => {
    const previousMax = Number(prev.stats?.maxLp) || 0;

    if (currentLp <= previousMax) return prev;

    return {
      ...prev,
      stats: {
        ...prev.stats,
        maxLp: currentLp
      }
    };
  });
}, [runState.lp, cloudGameStateReady]);

const registerDexCapture = useCallback((champId, isAce = false) => {
    setDexState((prev) => {
      const current = prev.champions[champId] || { captures: 0, aceCount: 0 };
      return {
        ...prev,
        champions: {
          ...prev.champions,
          [champId]: {
            captures: (current.captures || 0) + 1,
            aceCount: (current.aceCount || 0) + (isAce ? 1 : 0)
          }
        }
      };
    });
  }, []);

const registerDexMatchResult = useCallback((isWin, roundNumber) => {
  setDexState((prev) => ({
    ...prev,
    stats: {
      ...prev.stats,
      totalWins: (prev.stats?.totalWins || 0) + (isWin ? 1 : 0),
      maxRoundReached: Math.max(
        prev.stats?.maxRoundReached || 0,
        roundNumber || 0
      ),
    },
  }));
}, []);

  const deadChampIdsSet = useMemo(() => {
    return new Set(runState.roster.filter((c) => c.lives <= 0).map((c) => c.id));
  }, [runState.roster]);

  const nextGameNumber = runState.games.length + 1;

const scheduledRound = getRoundSchedule(
  runState.games,
  nextGameNumber,
  1
)[0];

const isLoreRound = scheduledRound.isLore;
const isRivalRound = scheduledRound.isRival;
const isCaptureRound = scheduledRound.isCap;

// La Promotion attend un round Standard ou Capture.
// Elle ne peut jamais se déclencher sur Lore ou Rival.
const isPromotionRound =
  runState.lp >= 100 && !isLoreRound && !isRivalRound;

const nextRoundType =
  isLoreRound
    ? 'lore'
    : isRivalRound
    ? 'rival'
    : isPromotionRound && isCaptureRound
    ? 'arena_capture'
    : isPromotionRound
    ? 'arena'
    : isCaptureRound
    ? 'capture'
    : 'normal';
  
 


useEffect(() => {
  if (!isLoreRound || postMatchLoreEvent) return;

  const ev =
    LORE_EVENTS[Math.floor(Math.random() * LORE_EVENTS.length)] ||
    LORE_EVENTS[0];

  setPostMatchLoreEvent(ev);
}, [isLoreRound, nextGameNumber, postMatchLoreEvent]);
 
  const getRoundLabel = useCallback((roundType) => {
    if (roundType === 'lore') return '📜 Round Lore';
    if (roundType === 'rival') return '⚔️ Round Rival';
    if (roundType === 'arena_capture') return '🔥👑 Round Arène + Capture';
    if (roundType === 'arena') return '👑 Round Arène (Promotion)';
    if (roundType === 'capture') return '🎯 Round Capture';
    return '⚔️ Round Standard';
  }, []);

  const getDisobedienceInfo = useCallback(
    (champId) => {
      const aliveCount = runState.roster.filter((c) => c.lives > 0).length;
      const rules = getDisobedienceRules(aliveCount);
      if (rules.isInfinite) {
        return { count: 0, maxPlays: Infinity, windowSize: 10, isDisobedient: false, isInfinite: true };
      }

      const recentGames = runState.games.slice(0, rules.windowSize);
      const count = recentGames.filter((g) => g.championId === champId).length;
      return {
        count,
        maxPlays: rules.maxPlays,
        windowSize: rules.windowSize,
        isDisobedient: count >= rules.maxPlays,
        isInfinite: false
      };
    },
    [runState.roster, runState.games]
  );

  const handleSelectStarter = (champId) => {
    setRunState((prev) => ({
      ...prev,
      isRunActive: true,
      starterPool: [],
      roster: [{ id: champId, lives: 1, wins: 0, captured: true }],
      bench: [],
          consecutiveLosses: 0,
      consecutiveWins: 0,
      darkAntoineUnlocked: false,
    games: [],
    betweenRoundActions: [],
    rankIndex: 0,
      lp: 0
    }));
    registerDexCapture(champId);
  };

  const handleRestartRun = useCallback(() => {
const freshRun = {
  ...createEmptyRunState(),
  starterPool: pickRandomDistinct(ALL_CHAMPIONS, 3).map((champ) => champ.id),
};
setRunState(freshRun);
    setDexState((prev) => ({
      ...prev,
      stats: {
        ...prev.stats,
        totalRuns: (prev.stats?.totalRuns || 0) + 1
      }
    }));
    setActiveTab('game');
    setModalSummary(null);
    setPendingSwap(null);
    setPostMatchLoreEvent(null);
    setPostMatchRivalOpen(false);
    setRestartConfirmOpen(false);
    setSaveFeedback('Nouvelle run initialisée : choisis ton Starter !');
    setTimeout(() => setSaveFeedback(''), 3500);
  }, [activePlayer]);

  const handleFinishGame = (summary, capturedChamp, promoBonusChamp = null) => {
    setModalSummary(summary);

    const aliveCount = runState.roster.filter((c) => c.lives > 0).length;

    if (capturedChamp && aliveCount >= 6) {
      setPendingSwap({
        incomingChamp: capturedChamp,
        sourceLabel: '🎯 Capture de Round'
      });
    } else if (promoBonusChamp && aliveCount >= 6) {
      setPendingSwap({
        incomingChamp: promoBonusChamp,
        sourceLabel: `👑 Champion Offert (Promotion ${summary.promotedRankName || 'Rang Superior'})`
      });
    }
       };

 
const handleConfirmRosterSwap = async (replacedChampId) => {
  if (!pendingSwap) return;

  const swap = pendingSwap;

  try {
    // Pour Neeko, vérifier à nouveau le roster adverse au moment
    // exact où le joueur confirme le remplacement.
    if (swap.neekoSourcePlayerId && swap.neekoSourceChampionId) {
      const { data, error } = await getCommunityPlayers();
      if (error) throw error;

      const sourcePlayer = (data || []).find(
        (player) => player.user_id === swap.neekoSourcePlayerId
      );

      const sourceChampion = sourcePlayer?.roster?.find(
        (champ) =>
          champ.id === swap.neekoSourceChampionId &&
          Number(champ.lives) > 0
      );

      if (!sourceChampion) {
        setPendingSwap(null);
        setSaveFeedback(
          'La copie est annulée : ce champion n’est plus vivant dans le roster adverse.'
        );
        return;
      }
    }

    // Relire ton propre état après la vérification réseau.
    const latestState = runStateRef.current;
    const latestRoster = latestState.roster || [];
    const latestInventory = latestState.inventory || {};

    const replacedChampion = latestRoster.find(
      (champ) =>
        champ.id === replacedChampId &&
        Number(champ.lives) > 0
    );

    if (!replacedChampion) {
      setPendingSwap(null);
      setSaveFeedback(
        'Remplacement annulé : le champion sélectionné n’est plus vivant dans ton roster.'
      );
      return;
    }

    if (
      swap.consumeItemKey &&
      (latestInventory[swap.consumeItemKey] || 0) <= 0
    ) {
      setPendingSwap(null);
      setSaveFeedback('Remplacement annulé : tu ne possèdes plus cet objet.');
      return;
    }

   
    const latestBench = latestState.bench || [];

    const alreadyOwned =
      latestRoster.some(
        (champ) => champ.id === swap.incomingChamp.id
      ) ||
      latestBench.some(
        (champ) => champ.id === swap.incomingChamp.id
      );

    if (alreadyOwned) {
      setPendingSwap(null);
      setSaveFeedback(
        'Remplacement annulé : ce champion est déjà dans ton roster ou ta bench.'
      );
      return;
    }


    const nextInventory = { ...latestInventory };

    if (swap.consumeItemKey) {
      nextInventory[swap.consumeItemKey] = Math.max(
        0,
        (nextInventory[swap.consumeItemKey] || 0) - 1
      );
    }

    if (swap.bonusItems) {
      swap.bonusItems.forEach((key) => {
        nextInventory[key] = (nextInventory[key] || 0) + 1;
      });
    }

     const nextState = {
      ...latestState,
      roster: latestRoster
        .filter((champ) => champ.id !== replacedChampId)
        .concat({
          id: swap.incomingChamp.id,
          lives: 1,
          wins: 0,
          captured: true
        }),
      inventory: nextInventory,
      betweenRoundActions: swap.neekoSourcePlayerId
        ? [
            ...(latestState.betweenRoundActions || []),
            {
              type: 'neeko',
              gameNumber: latestState.games?.length || 0,
              item: 'Queue de Neeko',
              description: `${swap.incomingChamp.name} copié depuis ${swap.neekoSourcePlayerName}, en remplacement de ${findChampionById(replacedChampId).name}`,
              championBefore: findChampionById(replacedChampId).name,
              championAfter: swap.incomingChamp.name,
              sourcePlayer: swap.neekoSourcePlayerName
            }
          ]
        : (latestState.betweenRoundActions || [])
    };

    runStateRef.current = nextState;
    setRunState(nextState);

    registerDexCapture(swap.incomingChamp.id);
    setPendingSwap(null);
  } catch (error) {
    setPendingSwap(null);
    setSaveFeedback(
      error.message || 'Impossible de vérifier le roster adverse. Réessaie.'
    );
  }
};
     
const handleRollRivalInPopup = () => {
  const candidates = communityPlayers.filter((player) =>
    rivalPresentPlayers.includes(player.user_id)
  );

  if (candidates.length === 0) return;

  const picked = candidates[
    Math.floor(Math.random() * candidates.length)
  ];

  setRivalRolledPlayer(picked);
setRivalOwnChampionId('');
setRivalEnemyChampionId('');
setRivalOutcomeMsg('');
  setRivalOutcomeRewards([]);
};
  

const handleResolveRivalMatch = (isWin) => {
  if (
    !rivalRolledPlayer ||
    !rivalOwnChampionId ||
    !rivalEnemyChampionId ||
    rivalOutcomeMsg
  ) {
    return;
  }

  const ownChampion = runState.roster.find(
    (champ) =>
      champ.id === rivalOwnChampionId &&
      Number(champ.lives) > 0
  );

  const enemyChampion = rivalRolledPlayer.roster?.find(
    (champ) =>
      champ.id === rivalEnemyChampionId &&
      Number(champ.lives) > 0
  );

  if (!ownChampion || !enemyChampion) {
    setRivalOutcomeMsg(
      'Un des champions sélectionnés n’est plus disponible.'
    );
    return;
  }

  const ownMeta = findChampionById(ownChampion.id);
  const enemyMeta = findChampionById(enemyChampion.id);

  if (!ownMeta || !enemyMeta) {
    setRivalOutcomeMsg('Impossible de retrouver les informations des champions.');
    return;
  }

  const nextWins = (ownChampion.wins || 0) + (isWin ? 1 : 0);

  const bonusItemKey = isWin ? pickWeightedItem() : null;
  const thirdWinRewardKey =
    isWin && nextWins % 3 === 0
      ? pickWeightedItem()
      : null;

  const isFiveRoundReward = nextGameNumber % 5 === 0;

  const gainedItems = [];

  if (bonusItemKey) {
    gainedItems.push(formatItemRewardLabel(bonusItemKey));
  }

  if (thirdWinRewardKey) {
    gainedItems.push(
      `${formatItemRewardLabel(thirdWinRewardKey)} (3 victoires avec ${ownMeta.name})`
    );
  }

  if (isFiveRoundReward) {
    gainedItems.push(
      'Échange 2 pour 1 (Bonus tous les 5 rounds)'
    );
  }

  setRunState((prev) => {
    const nextInventory = { ...prev.inventory };

    [bonusItemKey, thirdWinRewardKey].forEach((key) => {
      if (!key) return;

      nextInventory[key] =
        (nextInventory[key] || 0) + getItemRewardAmount(key);
    });

    if (isFiveRoundReward) {
      nextInventory.trade2for1 =
        (nextInventory.trade2for1 || 0) + 1;
    }

    const nextRoster = prev.roster.map((champ) =>
      champ.id === rivalOwnChampionId
        ? { ...champ, wins: nextWins }
        : champ
    );

    const rivalSummary = {
      gameNumber: nextGameNumber,
      roundType: 'rival',
      championId: rivalOwnChampionId,
      championName: ownMeta.name,
      championIcon: ownMeta.icon,
      rivalUsername: rivalRolledPlayer.username,
      rivalChampionId: rivalEnemyChampionId,
      rivalChampionName: enemyMeta.name,
      isWin,
      lpDelta: 0,
      gainedItems,
      isRivalDuel: true
    };

    return {
      ...prev,
      roster: nextRoster,
      inventory: nextInventory,
      games: [rivalSummary, ...prev.games]
    };
  });

  registerDexMatchResult(isWin, nextGameNumber);
  setRivalOutcomeRewards(gainedItems);

  setRivalOutcomeMsg(
    isWin
      ? `🏆 Victoire contre ${rivalRolledPlayer.username} avec ${ownMeta.name} !`
      : `⚔️ Défaite contre ${rivalRolledPlayer.username} avec ${ownMeta.name}. Ton champion survit !`
  );
};


const handleResolveLoreChoice = (choice) => {
  if (!postMatchLoreEvent) return;

  const result = postMatchLoreEvent.resolve(choice);
  const lpDelta = result.lpChange || 0;
  const gainedItems = [];

  if (result.item) {
    gainedItems.push(formatItemRewardLabel(result.item));
  }

  const isFiveRoundReward = nextGameNumber % 5 === 0;

  if (isFiveRoundReward) {
    gainedItems.push('Échange 2 pour 1 (Bonus tous les 5 rounds)');
  }

  setRunState((prev) => {
    const nextInventory = { ...prev.inventory };

    if (result.item) {
      nextInventory[result.item] =
        (nextInventory[result.item] || 0) + 1;
    }

    if (isFiveRoundReward) {
      nextInventory.trade2for1 =
        (nextInventory.trade2for1 || 0) + 1;
    }

    return {
      ...prev,
      lp: Math.min(100, Math.max(0, prev.lp + lpDelta)),
      inventory: nextInventory,
      games: [
        {
          gameNumber: nextGameNumber,
          roundType: 'lore',
          isEvent: true,
          eventTitle: postMatchLoreEvent.title,
          eventChoice: choice,
          eventResult: result.text || '',
          championId: null,
          championName: 'Événement Lore',
          championIcon: '📜',
          isWin: null,
          lpDelta,
          gainedItems
        },
        ...prev.games
      ]
    };
  });

  setDexState((prev) => ({
    ...prev,
    stats: {
      ...prev.stats,
      maxRoundReached: Math.max(
        prev.stats?.maxRoundReached || 0,
        nextGameNumber
      )
    }
  }));

  if (gainedItems.length > 0) {
    setSaveFeedback(
      `Récompenses du round ${nextGameNumber} : ${gainedItems.join(' • ')}`
    );
  }

  setPostMatchLoreEvent(null);
};


    if (!authReady) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-6">
        <div className="text-center space-y-3">
          <div className="text-2xl font-black">NexusLocke</div>
          <p className="text-sm text-slate-400">
            Chargement de ton compte...
          </p>
        </div>
      </div>
    );
  }

  if (!authSession) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-slate-900 border border-slate-700 rounded-3xl p-8 space-y-5 shadow-2xl">
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-black">NexusLocke</h1>
            <p className="text-sm text-slate-400">
              Connecte-toi pour retrouver ton profil de joueur.
            </p>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setAuthMode('login')}
              className={`flex-1 rounded-xl p-3 font-bold ${authMode === 'login' ? 'bg-cyan-700' : 'bg-slate-800'}`}
            >
              Connexion
               </button>
        
            <button
              type="button"
              onClick={() => setAuthMode('signup')}
              className={`flex-1 rounded-xl p-3 font-bold ${authMode === 'signup' ? 'bg-cyan-700' : 'bg-slate-800'}`}
            >
              Inscription
               </button>
        
          </div>

          <input
            type="email"
            value={authEmail}
            onChange={(e) => setAuthEmail(e.target.value)}
            placeholder="Adresse e-mail"
            className="w-full rounded-xl bg-slate-800 border border-slate-700 p-3 text-white"
          />

          <input
            type="password"
            value={authPassword}
            onChange={(e) => setAuthPassword(e.target.value)}
            placeholder="Mot de passe"
            className="w-full rounded-xl bg-slate-800 border border-slate-700 p-3 text-white"
          />

          {authError && (
            <p className="text-sm text-red-400">{authError}</p>
          )}

          {authMessage && (
            <p className="text-sm text-emerald-400">{authMessage}</p>
          )}

          <button
            type="button"
            disabled={authLoading}
            onClick={authMode === 'login' ? handleEmailLogin : handleEmailSignup}
            className="w-full rounded-xl bg-cyan-700 hover:bg-cyan-600 disabled:opacity-50 p-3 font-black"
          >
            {authLoading ? 'Chargement...' : authMode === 'login' ? 'Se connecter' : 'Créer mon compte'}
      </button>

          <div className="flex items-center gap-3 text-slate-500 text-xs">
            <div className="h-px bg-slate-700 flex-1" />
            OU
            <div className="h-px bg-slate-700 flex-1" />
          </div>

          <button
            type="button"
            onClick={handleGoogleLogin}
            className="w-full rounded-xl bg-white text-slate-900 hover:bg-slate-200 p-3 font-black"
          >
            Continuer avec Google
            </button>
      
        </div>
      </div>
    );
  }
if (authSession && !authProfileReady) {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-6">
      <p>Chargement de ton profil joueur...</p>
    </div>
  );
}
  if (authSession && authProfile && !cloudGameStateReady && !cloudGameStateError) {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-6">
      <p>Chargement de ta sauvegarde cloud...</p>
    </div>
  );
}

if (authSession && authProfile && cloudGameStateError) {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-slate-900 border border-red-500/40 rounded-3xl p-8 space-y-4 text-center">
        <h1 className="text-2xl font-black">Sauvegarde inaccessible</h1>
        <p className="text-sm text-red-300">{cloudGameStateError}</p>
        <button
          type="button"
          onClick={handleLogout}
          className="w-full rounded-xl bg-cyan-700 p-3 font-black"
        >
            Retour à la connexion 
          </button>
        </div>
      </div>
  );
}
    if (authSession && authProfileReady && !authProfile) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-slate-900 border border-red-500/40 rounded-3xl p-8 space-y-4 text-center">
          <h1 className="text-2xl font-black">Profil indisponible</h1>
          <p className="text-sm text-slate-300">
            Impossible de charger ton profil joueur. Vérifie ta connexion puis reconnecte-toi.
          </p>
          {authError && (
            <p className="text-sm text-red-400">{authError}</p>
          )}
          <button
            type="button"
            onClick={handleLogout}
            className="w-full rounded-xl bg-cyan-700 hover:bg-cyan-600 p-3 font-black"
          >
            Retour à la connexion
       </button>
        </div>
      </div>
    );
  }
  if (authSession && authProfile && !authProfile.username) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-slate-900 border border-slate-700 rounded-3xl p-8 space-y-5">
          <h1 className="text-3xl font-black text-center">Bienvenue sur NexusLocke !</h1>

          <p className="text-sm text-slate-300 text-center">
            Choisis ton pseudo de joueur. Il sera unique et associé définitivement à ton compte.
          </p>

          <input
            type="text"
            value={authUsername}
            onChange={(e) => setAuthUsername(e.target.value)}
            maxLength={16}
            placeholder="Ton pseudo (3 à 16 caractères)"
            className="w-full rounded-xl bg-slate-800 border border-slate-700 p-3 text-white"
          />

          <p className="text-xs text-slate-400">
            Lettres, chiffres et underscore (_) uniquement.
          </p>

          {authError && (
            <p className="text-sm text-red-400">{authError}</p>
          )}

          {authMessage && (
            <p className="text-sm text-emerald-400">{authMessage}</p>
          )}

          <button
            type="button"
            onClick={handleUsernameSave}
            disabled={authLoading || !/^[A-Za-z0-9_]{3,16}$/.test(authUsername)}
            className="w-full rounded-xl bg-cyan-700 hover:bg-cyan-600 disabled:opacity-40 p-3 font-black"
          >
            {authLoading ? 'Enregistrement...' : 'Valider mon pseudo'}
                      </button>
      
        </div>
      </div>
    );
  }

     return (
    <div className={`min-h-screen ${theme.pageBg} text-slate-100 flex flex-col transition-colors`}>
      <header className={`${theme.headerBg} border-b ${theme.border} p-4 shadow-md`}>
        <div className="max-w-6xl mx-auto flex flex-wrap justify-between items-center gap-3">
          <div className="flex items-center gap-3">
       <button
  type="button"
  onClick={handleLogout}
  className={`text-xs font-bold ${theme.accentText} hover:underline`}
>
  Déconnexion ({authProfile?.username})
</button>
             
            <span className={`text-xs font-black border px-3 py-1 rounded-xl ${theme.badgeBg}`}>
              {RANKS[runState.rankIndex]?.badge} {RANKS[runState.rankIndex]?.name} • {runState.lp} LP
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className={`flex items-center gap-1.5 ${theme.subCardBg} border ${theme.border} rounded-xl px-2.5 py-1`}>
              <Palette className={`w-3.5 h-3.5 ${theme.accentText}`} />
              <select
                value={themeKey}
                onChange={(e) => setThemeKey(e.target.value)}
                aria-label="Changer de thème régional"
                className="bg-transparent text-xs font-bold text-slate-100 focus:outline-none cursor-pointer"
              >
                {Object.values(REGION_THEMES).map((t) => (
                  <option key={t.id} value={t.id} className="bg-slate-900 text-slate-100">
                    {t.icon} {t.name}
                  </option>
                ))}
              </select>
            </div>

            <span className={`font-black ${theme.accentText} text-xs uppercase tracking-wider`}>
              Game #{nextGameNumber} • {getRoundLabel(nextRoundType)}
            </span>

            <div className="flex items-center gap-1.5">
      
              {runState.isRunActive && (
                <button
                  type="button"
                  onClick={() => setRestartConfirmOpen(true)}
                  title="Relancer une run"
                  className="flex items-center gap-1 bg-red-950/80 hover:bg-red-900/90 border border-red-500/50 rounded-xl px-2.5 py-1 text-xs font-bold text-red-200 transition-all"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-red-400" />
                  <span className="hidden sm:inline">Relancer une run</span>
                </button>
              )}
            </div>
          </div>
        </div>
        {saveFeedback && (
          <div className={`max-w-6xl mx-auto mt-2 text-xs font-bold ${theme.accentText} text-right`}>
            {saveFeedback}
          </div>
        )}
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto p-4 space-y-6">
        {!runState.isRunActive ? (
          <div className={`max-w-2xl mx-auto ${theme.cardBg} border ${theme.border} p-8 rounded-3xl text-center space-y-6`}>
            <div className="space-y-1">
              <h2 className="text-xl font-black text-white uppercase">Choisis ton Starter Héroïque</h2>
              <p className="text-xs text-slate-400">Ce champion sera le premier membre actif de ton Roster.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
             {runState.starterPool.map((champId) => {
  const c = findChampionById(champId);
  return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => handleSelectStarter(c.id)}
                  className={`p-5 ${theme.subCardBg} border ${theme.subBorder} hover:border-white/50 rounded-3xl text-center flex flex-col items-center gap-3 transition-all`}
                >
                  <ChampionPortrait champion={c} sizeClass="w-16 h-16" textClass="text-3xl" />
                  <div>
                    <div className="font-black text-sm text-white">{c.name}</div>
                    <div className={`text-[10px] font-bold ${theme.accentText} uppercase`}>{c.role}</div>
                  </div>
                </button>  
              );
             })}
              
            </div>
          </div>
        ) : (
          <>
            <nav className={`flex flex-wrap gap-2 ${theme.cardBg} p-2 rounded-2xl border ${theme.border} text-xs font-bold`}>
              <button
                type="button"
                onClick={() => setActiveTab('game')}
                className={`px-4 py-2 rounded-xl transition-all ${
                  activeTab === 'game' ? theme.primaryBtn : 'text-slate-400 hover:text-white'
                }`}
              >
                Saisir une game
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('roster')}
                className={`px-4 py-2 rounded-xl transition-all ${
                  activeTab === 'roster' ? theme.primaryBtn : 'text-slate-400 hover:text-white'
                }`}
              >
                Roster
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('inventory')}
                className={`px-4 py-2 rounded-xl transition-all ${
                  activeTab === 'inventory' ? theme.primaryBtn : 'text-slate-400 hover:text-white'
                }`}
              >
                Inventaire
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('dex')}
                className={`px-4 py-2 rounded-xl transition-all ${
                  activeTab === 'dex' ? theme.primaryBtn : 'text-slate-400 hover:text-white'
                }`}
              >
                Bibliothèque
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('achievements')}
                className={`px-4 py-2 rounded-xl transition-all ${
                  activeTab === 'achievements' ? theme.primaryBtn : 'text-slate-400 hover:text-white'
                }`}
              >
                Succès
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('rank')}
                className={`px-4 py-2 rounded-xl transition-all ${
                  activeTab === 'rank' ? theme.primaryBtn : 'text-slate-400 hover:text-white'
                }`}
              >
                Rang &amp; Arène
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('history')}
                className={`px-4 py-2 rounded-xl transition-all ${
                  activeTab === 'history' ? theme.primaryBtn : 'text-slate-400 hover:text-white'
                }`}
              >
                Historique
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('rules')}
                className={`px-4 py-2 rounded-xl transition-all ${
                  activeTab === 'rules' ? theme.primaryBtn : 'text-slate-400 hover:text-white'
                }`}
                          >
                Règles
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('community')}
                className={`px-4 py-2 rounded-xl transition-all ${
                  activeTab === 'community'
                    ? theme.primaryBtn
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Classement
              </button>
            </nav>

         {activeTab === 'game' && (
  isRivalRound ? (
    <div className={`${theme.cardBg} border ${theme.border} rounded-3xl p-8 text-center space-y-3`}>
      <div className="text-3xl">⚔️</div>
      <h2 className="text-lg font-black text-white">
        Round Rival
      </h2>
      <p className="text-sm text-slate-400">
        Ce round se déroule dans la fenêtre de duel. Aucun combat classique n'est à saisir.
      </p>
            <button
        type="button"
        onClick={() => {
          setRivalRolledPlayer(null);
          setRivalOwnChampionId('');
          setRivalEnemyChampionId('');
          setRivalOutcomeMsg('');
          setRivalOutcomeRewards([]);
          setPostMatchRivalOpen(true);
        }}
        className={`w-full py-3 rounded-xl ${theme.primaryBtn} font-black uppercase text-xs`}
      >
        ⚔️ Lancer le Round Rival #{nextGameNumber}
      </button>
    </div>
  ) : (
  <GameFormTab
                runState={runState}
                setRunState={setRunState}
                nextGameNumber={nextGameNumber}
                nextRoundType={nextRoundType}
                getRoundLabel={getRoundLabel}
                getDisobedienceInfo={getDisobedienceInfo}
                registerDexCapture={registerDexCapture}
                registerDexMatchResult={registerDexMatchResult}
                onFinishGame={handleFinishGame}
                onDarkAntoine={() => setDarkAntoineModalOpen(true)}
                deadChampIdsSet={deadChampIdsSet}
                theme={theme}
                onRequestRestartRun={() => setRestartConfirmOpen(true)}
                onOpenInventory={() => setActiveTab('inventory')}
            />
  )
)}

            {activeTab === 'roster' && <RosterTab runState={runState} getDisobedienceInfo={getDisobedienceInfo} theme={theme} />}

            {activeTab === 'inventory' && (
              <InventoryTab
                runState={runState}
                setRunState={setRunState}
                deadChampIdsSet={deadChampIdsSet}
                registerDexCapture={registerDexCapture}
                 currentUserId={authSession?.user?.id}
               onTriggerSwapModal={(champ, source, bonus, options = {}) =>
  setPendingSwap({
    incomingChamp: champ,
    sourceLabel: source,
    bonusItems: bonus,
    ...options
  })
}
                theme={theme}
              />
            )}

            {activeTab === 'dex' && <DexTab dexState={dexState} theme={theme} />}
            {activeTab === 'achievements' && <AchievementsTab runState={runState} dexState={dexState} theme={theme} />}
            {activeTab === 'rank' && <RankTab runState={runState} theme={theme} />}
            {activeTab === 'history' && (
          <HistoryTab
              games={runState.games}
            betweenRoundActions={runState.betweenRoundActions}
            theme={theme}
          />
      )}
            {activeTab === 'community' && (
              <CommunityTab
                theme={theme}
                currentUserId={authSession?.user?.id}
              />
            )}
          </>
        )}
      </main>

      {restartConfirmOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`max-w-md w-full ${theme.cardBg} border ${theme.border} rounded-3xl p-6 space-y-4 shadow-2xl`}>
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="text-base font-black text-white uppercase flex items-center gap-2">
                <RotateCcw className="w-4 h-4 text-red-400" /> Relancer une run
              </h3>
              <button
                type="button"
                onClick={() => setRestartConfirmOpen(false)}
                className="text-slate-400 hover:text-white"
                aria-label="Fermer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Es-tu sûr de vouloir réinitialiser ta run en cours pour <strong>{activePlayer}</strong> ? Ta progression de run (roster, inventaire, LP et historique) sera remise à zéro.
            </p>
            <div className="flex gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setRestartConfirmOpen(false)}
                className={`flex-1 py-2.5 rounded-xl ${theme.subCardBg} border ${theme.subBorder} text-xs font-bold text-slate-300 hover:text-white`}
              >
                Annuler
              </button>
              <button
                type="button"
                onClick={handleRestartRun}
                className="flex-1 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-black uppercase"
              >
                Confirmer
              </button>
            </div>
          </div>
        </div>
      )}

      {modalSummary && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`max-w-md w-full ${theme.cardBg} border ${theme.border} rounded-3xl p-6 space-y-5 shadow-2xl`}>
            <div className={`flex items-center justify-between border-b ${theme.subBorder} pb-3.5`}>
              <h3 className="text-lg font-black text-white uppercase tracking-wide">
                RÉSOLUTION GAME #{modalSummary.gameNumber}
              </h3>
              <button
                type="button"
                onClick={() => setModalSummary(null)}
                className="text-slate-400 hover:text-white transition-colors"
                aria-label="Fermer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2.5 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-slate-400 font-medium">Champion :</span>
                <span className="font-black text-white flex items-center gap-1.5">
                  <span>{modalSummary.championIcon}</span>
                  <span>{modalSummary.championName}</span>
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-slate-400 font-medium">Résultat :</span>
                <span
                  className={`font-black uppercase tracking-wider ${
                    modalSummary.isWin ? 'text-emerald-400' : 'text-red-400'
                  }`}
                >
                  {modalSummary.isWin ? 'VICTOIRE' : 'DÉFAITE'}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-slate-400 font-medium">LP :</span>
                <span
                  className={`font-black ${
                    modalSummary.lpDelta > 0
                      ? 'text-amber-400'
                      : modalSummary.lpDelta < 0
                      ? 'text-red-400'
                      : 'text-slate-300'
                  }`}
                >
                  {modalSummary.lpDelta >= 0 ? `+${modalSummary.lpDelta} LP` : `${modalSummary.lpDelta} LP`}
                </span>
              </div>

              {modalSummary.promotedRankName && (
                <div className="pt-1 font-black text-emerald-400 flex items-center gap-2 text-sm">
                  <span>👑</span>
                  <span>Promotion au rang {modalSummary.promotedRankName} !</span>
                </div>
              )}
            </div>

            {modalSummary.capturedChamp && (
              <div className="bg-emerald-950/60 border border-emerald-500/50 rounded-2xl px-4 py-3 text-emerald-300 font-black text-sm flex items-center gap-2">
                <span>🎯</span>
                <span>Nouveau champion capturé : {modalSummary.capturedChamp.name} !</span>
              </div>
            )}

            {modalSummary.gainedItems?.length > 0 && (
              <div className={`${theme.subCardBg} border ${theme.border} rounded-2xl p-4 space-y-1.5`}>
                <div className={`text-[11px] font-black uppercase tracking-wider ${theme.accentText}`}>
                  RÉCOMPENSES OBTENUES :
                </div>
                <ul className="space-y-1 text-xs text-slate-200 font-semibold">
                  {modalSummary.gainedItems.map((itemText, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <span className={theme.accentText}>•</span>
                      <span>{itemText}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {modalSummary.usedItems?.length > 0 && (
              <div className={`${theme.subCardBg} border ${theme.subBorder} rounded-2xl px-4 py-2.5 text-[11px] text-slate-400`}>
                <span className="font-bold text-slate-300">Objets consommés : </span>
                {modalSummary.usedItems.join(', ')}
              </div>
            )}

            <button
              type="button"
              onClick={() => setModalSummary(null)}
              className={`w-full py-3.5 rounded-2xl ${theme.primaryBtn} font-black text-xs uppercase tracking-wider transition-all`}
            >
              CONTINUER
            </button>
          </div>
        </div>
      )}

      {pendingSwap && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`max-w-xl w-full ${theme.cardBg} border ${theme.border} rounded-3xl p-6 space-y-4 shadow-2xl`}>
            <div className="space-y-1">
              <div className={`text-[11px] font-black uppercase ${theme.accentText}`}>
                {pendingSwap.sourceLabel} • Roster Complet (6/6)
              </div>
              <h3 className="text-lg font-black text-white">
                Échanger avec {pendingSwap.incomingChamp.icon} {pendingSwap.incomingChamp.name} ?
              </h3>
              <p className="text-xs text-slate-400">Choisis un champion de ton roster actuel à remplacer.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-80 overflow-y-auto">
              {runState.roster
                .filter((c) => c.lives > 0)
                .map((c) => {
                  const meta = findChampionById(c.id);
                  const stats = getChampionStatsFromGames(c.id, runState.games);
                  const diso = getDisobedienceInfo(c.id);

                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => handleConfirmRosterSwap(c.id)}
                      className={`p-3 rounded-2xl ${theme.subCardBg} hover:opacity-90 border ${theme.subBorder} hover:border-white/50 text-left flex items-center justify-between gap-2 transition-all`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <ChampionPortrait champion={meta} sizeClass="w-10 h-10" textClass="text-lg" />
                        <div className="min-w-0">
                          <div className="font-black text-xs text-white truncate">{meta.name}</div>
                          <div className="text-[10px] text-slate-300 font-bold">
                            {stats.wins}V / {stats.losses}D • Série : {stats.activeStreak}V
                          </div>
                          <div className="text-[10px] text-slate-400">
                            {diso.isInfinite ? 'Solo' : `${diso.count}/${diso.windowSize} réc.`}
                          </div>
                        </div>
                      </div>
                      <span className={`text-[10px] font-black uppercase ${theme.accentText} shrink-0`}>Remplacer</span>
                    </button>
                  );
                })}
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setPendingSwap(null)}
                className={`px-4 py-2 rounded-xl ${theme.subCardBg} hover:opacity-80 border ${theme.subBorder} text-xs font-bold text-slate-300`}
              >
                Refuser l’échange
              </button>
            </div>
          </div>
        </div>
      )}

      {postMatchLoreEvent && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`max-w-lg w-full ${theme.cardBg} border ${theme.border} rounded-3xl p-6 space-y-4 shadow-2xl`}>
            <div className={`text-xs font-black uppercase ${theme.accentText} flex items-center gap-2`}>
              <Compass className={`w-4 h-4 ${theme.accentText}`} /> Événement Lore — {postMatchLoreEvent.title}
            </div>
            <p className="text-xs text-slate-300 italic">{postMatchLoreEvent.loreText}</p>
            <div className="grid grid-cols-1 gap-2.5">
              <button
                type="button"
                onClick={() => handleResolveLoreChoice('A')}
                className={`p-3.5 rounded-2xl ${theme.subCardBg} hover:opacity-90 border ${theme.subBorder} hover:border-white/50 text-xs font-bold text-left text-slate-100`}
              >
                Option A : {postMatchLoreEvent.choiceA}
              </button>
              <button
                type="button"
                onClick={() => handleResolveLoreChoice('B')}
                className={`p-3.5 rounded-2xl ${theme.subCardBg} hover:opacity-90 border ${theme.subBorder} hover:border-white/50 text-xs font-bold text-left text-slate-100`}
              >
                Option B : {postMatchLoreEvent.choiceB}
              </button>
            </div>
          </div>
        </div>
      )}

      {postMatchRivalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`max-w-lg w-full ${theme.cardBg} border ${theme.border} rounded-3xl p-6 space-y-4 shadow-2xl`}>
            <div className="flex items-center justify-between">
              <span className={`text-xs font-black uppercase ${theme.accentText}`}>⚔️ Défi Rival (1v1)</span>
              <button
                type="button"
                onClick={handleRollRivalInPopup}
                className={`px-3 py-1.5 rounded-xl ${theme.primaryBtn} text-xs font-black uppercase flex items-center gap-1`}
              >
                <Dices className="w-3.5 h-3.5" /> Tirer le Rival
              </button>
            </div>

            <div className="space-y-1.5">
              <div className="text-[11px] font-bold uppercase text-slate-300">Joueurs présents :</div>
              <div className="flex flex-wrap gap-1.5">
               {communityPlayersLoading ? (
  <p className="text-xs text-slate-400">
    Chargement des joueurs...
  </p>
) : communityPlayersError ? (
  <p className="text-xs text-red-400">
    {communityPlayersError}
  </p>
) : communityPlayers.length === 0 ? (
  <p className="text-xs text-slate-400">
    Aucun autre joueur inscrit pour le moment.
  </p>
) : (
  <div className="flex flex-wrap gap-1.5">
    {communityPlayers.map((player) => {
      const checked = rivalPresentPlayers.includes(player.user_id);

      return (
        <button
          key={player.user_id}
          type="button"
          onClick={() =>
            setRivalPresentPlayers((prev) =>
              prev.includes(player.user_id)
                ? prev.filter((id) => id !== player.user_id)
                : [...prev, player.user_id]
            )
          }
          className={`px-2.5 py-1 rounded-xl border text-xs font-bold ${
            checked
              ? theme.selectedCard
              : `${theme.subCardBg} ${theme.subBorder} text-slate-400`
          }`}
        >
          {player.username}
        </button>
      );
    })}
  </div>
)}
            </div>
            </div>
            {rivalRolledPlayer && (
              <div className={`${theme.subCardBg} border ${theme.subBorder} rounded-2xl p-3.5 space-y-3 text-xs`}>
                <div className={`font-bold ${theme.accentText}`}>
                 Rival tiré : <span className="text-white font-black">{rivalRolledPlayer.username}</span>
                  <div className="space-y-2">
  <div className="text-[10px] font-black uppercase text-slate-400">
    Ton champion
  </div>

  <div className="grid grid-cols-2 gap-2">
    {runState.roster
      .filter((champ) => champ.lives > 0)
      .map((champ) => {
        const meta = findChampionById(champ.id);
        const selected = rivalOwnChampionId === champ.id;

        return (
          <button
            key={champ.id}
            type="button"
            onClick={() => setRivalOwnChampionId(champ.id)}
            className={`p-2 rounded-xl border text-left flex items-center gap-2 ${
              selected ? theme.selectedCard : `${theme.cardBg} ${theme.subBorder}`
            }`}
          >
            <span className="text-lg">{meta.icon}</span>
            <span className="text-xs font-bold text-white">{meta.name}</span>
          </button>
        );
      })}
  </div>
</div>
                </div>
              
               
<div className="space-y-2">
 {(rivalRolledPlayer.roster || []).filter(
  (champ) => Number(champ.lives) > 0
).length > 0 ? (
    <>
      <div className="text-[10px] font-black uppercase text-slate-400">
        Roster adverse
      </div>

      <div className="grid grid-cols-2 gap-2">
       {(rivalRolledPlayer.roster || [])
  .filter((champ) => Number(champ.lives) > 0)
  .map((champ, index) => {
          const champion = ALL_CHAMPIONS.find(
            (c) => c.id === champ.id
          );
          const selected = rivalEnemyChampionId === champ.id;
          const isAlive = Number(champ.lives) > 0;

          return (
            <button
              key={`${champ.id}-${index}`}
              type="button"
              disabled={!isAlive}
              onClick={() => setRivalEnemyChampionId(champ.id)}
              className={`rounded-xl border p-2 flex items-center gap-2 text-left ${
                selected
                  ? theme.selectedCard
                  : `${theme.subBorder} ${theme.cardBg}`
              } ${
                !isAlive ? 'opacity-40 cursor-not-allowed' : ''
              }`}
            >
              <span className="text-lg">
                {champion?.icon || '❔'}
              </span>
              <div className="min-w-0">
                <div className="text-xs font-bold text-white truncate">
                  {champion?.name || champ.id}
                </div>
                <div className="text-[10px] text-slate-400">
                  {champ.wins || 0} victoire(s)
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </>
  ) : (
    <p className="text-xs text-slate-400">
      Ce joueur n'a pas encore de roster enregistré.
    </p>
  )}
</div>
                {!rivalOutcomeMsg ? (
                 <div className="flex gap-2 pt-1">
                <button
                type="button"
                onClick={() => handleResolveRivalMatch(true)}
                disabled={!rivalOwnChampionId || !rivalEnemyChampionId}
               className="flex-1 rounded-xl bg-emerald-700 hover:bg-emerald-600 p-3 text-xs font-black disabled:opacity-40 disabled:cursor-not-allowed"
              >
                      Victoire (+1 Objet)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleResolveRivalMatch(false)}
                      disabled={!rivalOwnChampionId || !rivalEnemyChampionId}
                     className="flex-1 rounded-xl bg-red-800 hover:bg-red-700 p-3 text-xs font-black disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      Défaite (Champion sauf)
                    </button>
                  </div>
                ) : (
                   <div className="space-y-3 pt-1">
                   <div className={`font-bold ${theme.accentText}`}>
  {rivalOutcomeMsg}
</div>

{rivalOutcomeRewards.length > 0 && (
  <div className={`${theme.subCardBg} border ${theme.border} rounded-xl p-3 space-y-2`}>
    <div className={`text-[11px] font-black uppercase ${theme.accentText}`}>
      Récompenses obtenues
    </div>
    <ul className="space-y-1 text-xs text-slate-200">
      {rivalOutcomeRewards.map((item, index) => (
        <li key={index}>🎁 {item}</li>
      ))}
    </ul>
  </div>
)}
                    <button
                      type="button"
                      onClick={() => {
                        setPostMatchRivalOpen(false);
                        setRivalOutcomeMsg('');
                        setRivalOutcomeRewards([]);
                      }}
                      className={`w-full py-2.5 rounded-xl ${theme.primaryBtn} font-black uppercase`}
                    >
                      Terminer le Round Rival
                                       </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {darkAntoineModalOpen && (
        <DarkAntoineReveal
          onClose={() => setDarkAntoineModalOpen(false)}
        />
      )}
    </div>
  );
}
