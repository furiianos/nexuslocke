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
  Upload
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

const STORAGE_PREFIX = 'nexuslocke_profiles_v7_';
const DEX_PREFIX = 'nexuslocke_dex_v7_';
const ACTIVE_PROFILE_KEY = 'nexuslocke_active_profile_v7';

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
    games: [],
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
      maxRoundReached: 0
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
    games: Array.isArray(raw.games) ? raw.games : [],
    rankIndex: Math.min(RANKS.length - 1, Math.max(0, safeInt(raw.rankIndex, 0))),
    lp: Math.min(100, Math.max(0, safeInt(raw.lp, 0)))
  };
}

function loadProfileRunState(playerName) {
  if (!playerName) return createEmptyRunState();
  const raw = readStorageItem(`${STORAGE_PREFIX}${playerName}`);
  if (!raw) return createEmptyRunState();
  try {
    return normalizeRunState(JSON.parse(raw));
  } catch {
    return createEmptyRunState();
  }
}

function saveProfileRunState(playerName, runState) {
  if (!playerName) return;
  try {
    writeStorageItem(`${STORAGE_PREFIX}${playerName}`, JSON.stringify(runState));
  } catch {
    // Ignore storage errors
  }
}

function loadProfileDex(playerName) {
  if (!playerName) return createEmptyDexState();
  const raw = readStorageItem(`${DEX_PREFIX}${playerName}`);
  if (!raw) return createEmptyDexState();
  try {
    const parsed = JSON.parse(raw);
    return {
      champions: parsed.champions && typeof parsed.champions === 'object' ? parsed.champions : {},
      stats: {
        totalRuns: Number(parsed.stats?.totalRuns) || 0,
        totalWins: Number(parsed.stats?.totalWins) || 0,
        maxRoundReached: Number(parsed.stats?.maxRoundReached) || 0
      }
    };
  } catch {
    return createEmptyDexState();
  }
}

function saveProfileDex(playerName, dexState) {
  if (!playerName) return;
  try {
    writeStorageItem(`${DEX_PREFIX}${playerName}`, JSON.stringify(dexState));
  } catch {
    // Ignore storage errors
  }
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
  deadChampIdsSet,
  theme
}) {
  const { roster, inventory, consecutiveLosses, consecutiveWins, games, lp, rankIndex } = runState;
  const aliveChampions = useMemo(() => roster.filter((c) => c.lives > 0), [roster]);

  const [selectedChampId, setSelectedChampId] = useState(() => aliveChampions[0]?.id || '');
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
    if (!aliveChampions.some((c) => c.id === selectedChampId)) {
      setSelectedChampId(aliveChampions[0]?.id || '');
    }
  }, [aliveChampions, selectedChampId]);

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

    if (useAegis && (inventory.aegisOfValor || 0) <= 0) {
      setFormError("Tu n'as plus d'Égide of Valor disponible.");
      return;
    }

    if (useAgilityCloak) {
      if ((inventory.agilityCloak || 0) <= 0) {
        setFormError("Tu n'as plus de Cape d'Agilité disponible.");
        return;
      }
      if (!cloakStolenChampId || ownedChampIdsSet.has(cloakStolenChampId)) {
        setFormError('Choisis un champion allié valide (ni dans ton roster ni mort) à ajouter au pool.');
        return;
      }
    }

    if (selectedBall === 'superBall' && (inventory.superBall || 0) <= 0) {
      setFormError("Tu n'as plus de Super Ball disponible.");
      return;
    }

    if (selectedBall === 'masterBall' && (inventory.masterBall || 0) <= 0) {
      setFormError("Tu n'as plus de Master Ball disponible.");
      return;
    }

    const activeChamp = findChampionById(selectedChampId);
    const isWin = result === 'win';
    const isArenaRound = nextRoundType.startsWith('arena');

    const nextConsecutiveWins = isWin ? (consecutiveWins || 0) + 1 : 0;
    const nextConsecutiveLosses = !isWin ? (consecutiveLosses || 0) + 1 : 0;

    const streakBonus = isWin && nextConsecutiveWins >= 3 ? 20 : 0;
    const baseLpWin = useAegis ? 40 : 20;

    const lpDelta = isWin ? baseLpWin + streakBonus : isArenaRound ? -20 : 0;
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

    if (useAegis) {
      nextInventory.aegisOfValor = Math.max(0, (nextInventory.aegisOfValor || 0) - 1);
      usedItems.push('Égide of Valor');
    }

    if (useAgilityCloak && cloakStolenChampId) {
      nextInventory.agilityCloak = Math.max(0, (nextInventory.agilityCloak || 0) - 1);
      const stolenMeta = findChampionById(cloakStolenChampId);
      usedItems.push(`Cape d'Agilité (${stolenMeta.name} ajouté au pool)`);
    }

    if (selectedBall === 'superBall') {
      nextInventory.superBall = Math.max(0, (nextInventory.superBall || 0) - 1);
      usedItems.push('Super Ball');
    } else if (selectedBall === 'masterBall') {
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

    if (killedEnemies.length === 5 && isWin) {
      nextInventory.masterBall += 1;
      gainedItems.push('Master Ball (Équipe ennemie éliminée en Victoire)');
      registerDexCapture(selectedChampId, true);
    } else {
      registerDexMatchResult(selectedChampId, isWin);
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
      if (capturedChamp && !finalRoster.some((c) => c.id === capturedChamp.id) && finalRoster.length < 6) {
        finalRoster.push({ id: capturedChamp.id, lives: 1, wins: 0, captured: true });
      }

      // Intégration du champion offert en promotion si présent et place disponible
      if (promoBonusChamp && !finalRoster.some((c) => c.id === promoBonusChamp.id) && finalRoster.length < 6) {
        finalRoster.push({ id: promoBonusChamp.id, lives: 1, wins: 0, captured: true });
      }

      return {
        ...prev,
        roster: finalRoster,
        inventory: nextInventory,
        eggProgress: nextEggProgress,
        consecutiveWins: nextConsecutiveWins,
        consecutiveLosses: nextConsecutiveLosses,
        games: [summary, ...games],
        lp: nextLp,
        rankIndex: nextRankIndex
      };
    });

    setKilledEnemies([]);
    setUseAegis(false);
    setUseAgilityCloak(false);
    setCloakStolenChampId('');
    setSelectedBall('none');
    onFinishGame(summary, capturedChamp, promoBonusChamp);
  };

  return (
    <form onSubmit={handleSubmitGame} className={`max-w-3xl mx-auto ${theme.cardBg} border ${theme.border} rounded-3xl p-6 space-y-6 transition-colors`}>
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
        <label className={`text-xs font-bold uppercase ${theme.accentText}`}>1. Champion Joué dans la Game</label>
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
                <span className="text-[11px] font-bold truncate w-full text-slate-100">{meta.name}</span>
                <span className={`text-[9px] font-bold ${diso.isDisobedient ? 'text-red-400 font-black' : theme.accentText}`}>
                  {diso.isDisobedient ? 'DÉSOBÉIT' : `${diso.count}/${diso.windowSize} réc.`}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. RÉSULTAT */}
      <div className="space-y-2">
        <label className={`text-xs font-bold uppercase ${theme.accentText}`}>2. Résultat de la Partie</label>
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
            onClick={() => setResult('loss')}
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
            <span className={`text-[10px] font-black border px-2.5 py-0.5 rounded-full ${theme.badgeBg}`}>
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

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
          <button
            type="button"
            disabled={(inventory.aegisOfValor || 0) <= 0}
            onClick={() => setUseAegis((v) => !v)}
            className={`p-3 rounded-xl border text-left flex items-center justify-between transition-all ${
              useAegis
                ? theme.selectedCard
                : (inventory.aegisOfValor || 0) > 0
                ? `${theme.cardBg} ${theme.subBorder} text-slate-200 hover:border-white/40`
                : 'border-white/5 bg-black/20 text-slate-600 cursor-not-allowed'
            }`}
          >
            <div>
              <div className="font-bold">🛡️ Égide of Valor ({inventory.aegisOfValor || 0})</div>
              <div className="text-[10px] text-slate-400">Double les LP de base (+40 LP)</div>
            </div>
            <span
              className={`w-4 h-4 rounded border flex items-center justify-center ${
                useAegis ? `${theme.primaryBtn}` : 'border-slate-600'
              }`}
            >
              {useAegis && <Check className="w-3 h-3 stroke-[3]" />}
            </span>
          </button>

          <button
            type="button"
            disabled={(inventory.agilityCloak || 0) <= 0}
            onClick={() => setUseAgilityCloak((v) => !v)}
            className={`p-3 rounded-xl border text-left flex items-center justify-between transition-all ${
              useAgilityCloak
                ? theme.selectedCard
                : (inventory.agilityCloak || 0) > 0
                ? `${theme.cardBg} ${theme.subBorder} text-slate-200 hover:border-white/40`
                : 'border-white/5 bg-black/20 text-slate-600 cursor-not-allowed'
            }`}
          >
            <div>
              <div className="font-bold">🧥 Cape d&apos;Agilité ({inventory.agilityCloak || 0})</div>
              <div className="text-[10px] text-slate-400">Ajoute 1 champion allié dans le pool de capture (bloque les Balls)</div>
            </div>
            <span
              className={`w-4 h-4 rounded border flex items-center justify-center ${
                useAgilityCloak ? `${theme.primaryBtn}` : 'border-slate-600'
              }`}
            >
              {useAgilityCloak && <Check className="w-3 h-3 stroke-[3]" />}
            </span>
          </button>
        </div>

        {useAgilityCloak && (
          <div className={`${theme.cardBg} border ${theme.border} rounded-xl p-3 space-y-2`}>
            <div className={`text-[11px] font-black uppercase ${theme.accentText}`}>
              Champion allié à ajouter au pool de capture :
            </div>
            <select
              value={cloakStolenChampId}
              onChange={(e) => setCloakStolenChampId(e.target.value)}
              className={`w-full ${theme.subCardBg} border ${theme.border} rounded-xl px-3 py-2 text-xs text-slate-100 font-bold`}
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
          <div className={`text-[11px] font-bold uppercase ${theme.accentText}`}>Pokéball en Round Capture :</div>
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
              disabled={(inventory.superBall || 0) <= 0 || useAgilityCloak}
              onClick={() => setSelectedBall('superBall')}
              className={`py-2.5 px-3 rounded-xl font-black border transition-all ${
                selectedBall === 'superBall'
                  ? theme.selectedCard
                  : (inventory.superBall || 0) > 0 && !useAgilityCloak
                  ? `${theme.cardBg} ${theme.subBorder} text-slate-200 hover:border-white/40`
                  : 'border-white/5 bg-black/20 text-slate-600 cursor-not-allowed'
              }`}
            >
              🔵🔴 Super Ball ({inventory.superBall || 0})
            </button>

            <button
              type="button"
              disabled={(inventory.masterBall || 0) <= 0 || useAgilityCloak}
              onClick={() => setSelectedBall('masterBall')}
              className={`py-2.5 px-3 rounded-xl font-black border transition-all ${
                selectedBall === 'masterBall'
                  ? theme.selectedCard
                  : (inventory.masterBall || 0) > 0 && !useAgilityCloak
                  ? `${theme.cardBg} ${theme.subBorder} text-slate-200 hover:border-white/40`
                  : 'border-white/5 bg-black/20 text-slate-600 cursor-not-allowed'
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
        <div className={`${theme.subCardBg} border ${theme.border} p-4 rounded-2xl space-y-3 shadow-inner`}>
          <div className="flex justify-between items-center text-xs">
            <span className={`font-black uppercase ${theme.accentText} flex items-center gap-1.5`}>
              <Target className={`w-4 h-4 ${theme.accentText}`} /> Probabilités de Capture
            </span>
            <span className={`text-[11px] ${theme.accentText} font-bold`}>
              {isCaptureEligible ? 'Actif en Victoire' : 'Round sans capture'}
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
                      : `${theme.cardBg} ${theme.subBorder} text-slate-200`
                  }`}
                >
                  <span className="truncate flex items-center gap-1.5">
                    <span>{meta.icon}</span>
                    <span>{meta.name}</span>
                  </span>
                  <span className={`font-black ${theme.accentText} ml-2`}>{entry.pct}%</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <button
        type="submit"
        className={`w-full py-4 ${theme.primaryBtn} font-black text-xs uppercase tracking-wider rounded-2xl transition-all`}
      >
        Valider et résoudre le match
      </button>
    </form>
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

  const upcomingRounds = useMemo(() => {
    const list = [];
    for (let r = nextGameNumber; r < nextGameNumber + 10; r++) {
      const isLore = r >= 5 && r % 10 === 5;
      const isRival = r >= 10 && r % 10 === 0;
      const isCap = r === 1 || r === 2 || r % 3 === 0;
      list.push({ roundNum: r, isLore, isRival, isCap });
    }
    return list;
  }, [nextGameNumber]);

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
                    <span className={`font-bold ${theme.accentText}`}>{stats.activeStreak}V</span>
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
function InventoryTab({ runState, setRunState, deadChampIdsSet, registerDexCapture, onTriggerSwapModal, theme }) {
  const { inventory, consecutiveLosses, isRunActive, roster, bench, eggProgress } = runState;
  const antoine = getAntoineBackpackStatus(consecutiveLosses, isRunActive);

  const [starterChoicePool, setStarterChoicePool] = useState([]);
  const [actionMsg, setActionMsg] = useState('');

  // États pour les modals/modes d'utilisation des objets depuis le sac
  const [activeModal, setActiveModal] = useState(null); // 'rappel' | 'reroll' | 'trade2for1' | 'champFragment' | 'neekoTail' | 'pandoraBox' | 'mainCharacterSyndrome'
  const [selectedTargetA, setSelectedTargetA] = useState('');
  const [selectedTargetB, setSelectedTargetB] = useState('');
  const [neekoSelectedChampId, setNeekoSelectedChampId] = useState('');
  const [mainCharSelectedChampId, setMainCharSelectedChampId] = useState('');
  const [mainCharSearch, setMainCharSearch] = useState('');
  const [fragmentChoices, setFragmentChoices] = useState([]);

  const ownedItems = useMemo(
    () => Object.values(ITEM_META).filter((item) => (inventory[item.key] || 0) > 0),
    [inventory]
  );

  const aliveChampions = useMemo(() => roster.filter((c) => c.lives > 0), [roster]);
  const deadChampions = useMemo(() => roster.filter((c) => c.lives <= 0), [roster]);

  const excludedPoolIds = useMemo(() => {
    const set = new Set(deadChampIdsSet);
    roster.forEach((c) => set.add(c.id));
    bench.forEach((c) => set.add(c.id));
    return set;
  }, [deadChampIdsSet, roster, bench]);

  const neekoCandidates = useMemo(() => {
    return ALL_CHAMPIONS.filter((c) => !excludedPoolIds.has(c.id));
  }, [excludedPoolIds]);

  const filteredMainCharCandidates = useMemo(() => {
    const q = mainCharSearch.trim().toLowerCase();
    if (!q) return neekoCandidates;
    return neekoCandidates.filter((c) => c.name.toLowerCase().includes(q) || c.role.toLowerCase().includes(q));
  }, [neekoCandidates, mainCharSearch]);

  // Handler de Syndrome du Main Character
  const handleUseMainCharacterSyndrome = (champId) => {
    if ((inventory.mainCharacterSyndrome || 0) <= 0 || !champId) return;
    const targetChamp = findChampionById(champId);

    if (aliveChampions.length >= 6) {
      onTriggerSwapModal(targetChamp, '👑 Syndrome du Main Character');
      setActiveModal(null);
      return;
    }

    setRunState((prev) => ({
      ...prev,
      inventory: {
        ...prev.inventory,
        mainCharacterSyndrome: Math.max(0, (prev.inventory.mainCharacterSyndrome || 0) - 1)
      },
      roster: prev.roster.some((c) => c.id === targetChamp.id)
        ? prev.roster
        : [...prev.roster, { id: targetChamp.id, lives: 1, wins: 0, captured: true }]
    }));

    registerDexCapture(targetChamp.id);
    setActionMsg(`👑 Syndrome du Main Character activé : ${targetChamp.name} rejoint ton roster !`);
    setActiveModal(null);
  };

  // Handler de Queue de Neeko
  const handleUseNeekoTail = (champId) => {
    if ((inventory.neekoTail || 0) <= 0 || !champId) return;
    const targetChamp = findChampionById(champId);

    if (aliveChampions.length >= 6) {
      onTriggerSwapModal(targetChamp, '🦊 Queue de Neeko');
      setActiveModal(null);
      return;
    }

    setRunState((prev) => ({
      ...prev,
      inventory: { ...prev.inventory, neekoTail: Math.max(0, (prev.inventory.neekoTail || 0) - 1) },
      roster: prev.roster.some((c) => c.id === targetChamp.id)
        ? prev.roster
        : [...prev.roster, { id: targetChamp.id, lives: 1, wins: 0, captured: true }]
    }));

    registerDexCapture(targetChamp.id);
    setActionMsg(`🦊 Queue de Neeko activée : ${targetChamp.name} rejoint ton roster !`);
    setActiveModal(null);
  };

  // Handler de Boîte de Pandore
  const handleUsePandoraBox = () => {
    if ((inventory.pandoraBox || 0) <= 0 || aliveChampions.length === 0) return;
    const replacementPool = pickRandomDistinct(ALL_CHAMPIONS, aliveChampions.length, excludedPoolIds);

    setRunState((prev) => {
      let replacementIndex = 0;
      const nextRoster = prev.roster.map((c) => {
        if (c.lives <= 0) return c;
        const newChamp = replacementPool[replacementIndex++] || c;
        return { ...c, id: newChamp.id, wins: 0 };
      });

      return {
        ...prev,
        inventory: { ...prev.inventory, pandoraBox: Math.max(0, (prev.inventory.pandoraBox || 0) - 1) },
        roster: nextRoster
      };
    });

    replacementPool.forEach((c) => registerDexCapture(c.id));
    setActionMsg(`📦 Boîte de Pandore activée : Tous les champions vivants du roster ont été rerollés !`);
    setActiveModal(null);
  };

  // Handler de Rappel
  const handleUseRappel = (deadChampId) => {
    if ((inventory.rappel || 0) <= 0 || !deadChampId) return;

    if (aliveChampions.length >= 6) {
      const champ = findChampionById(deadChampId);
      onTriggerSwapModal(champ, '💚 Rappel (Résurrection)');
      setActiveModal(null);
      return;
    }

    setRunState((prev) => ({
      ...prev,
      inventory: { ...prev.inventory, rappel: Math.max(0, (prev.inventory.rappel || 0) - 1) },
      roster: prev.roster.map((c) => (c.id === deadChampId ? { ...c, lives: 1 } : c))
    }));

    const meta = findChampionById(deadChampId);
    setActionMsg(`💚 Rappel utilisé : ${meta.name} revient à la vie avec 1 vie !`);
    setActiveModal(null);
  };

  // Handler de Reroll 1 pour 1
  const handleUseReroll = (targetChampId) => {
    if ((inventory.reroll || 0) <= 0 || !targetChampId) return;
    const [randomChamp] = pickRandomDistinct(ALL_CHAMPIONS, 1, excludedPoolIds);
    if (!randomChamp) return;

    setRunState((prev) => ({
      ...prev,
      inventory: { ...prev.inventory, reroll: Math.max(0, (prev.inventory.reroll || 0) - 1) },
      roster: prev.roster.map((c) =>
        c.id === targetChampId ? { id: randomChamp.id, lives: 1, wins: 0, captured: true } : c
      )
    }));

    registerDexCapture(randomChamp.id);
    const oldMeta = findChampionById(targetChampId);
    setActionMsg(`𔂂 Reroll utilisé : ${oldMeta.name} a été remplacé par ${randomChamp.name} !`);
    setActiveModal(null);
  };

  // Handler d'Échange 2 pour 1
  const handleUseTrade2for1 = (champIdA, champIdB) => {
    if ((inventory.trade2for1 || 0) <= 0 || !champIdA || !champIdB || champIdA === champIdB) return;
    const [randomChamp] = pickRandomDistinct(ALL_CHAMPIONS, 1, excludedPoolIds);
    if (!randomChamp) return;

    setRunState((prev) => ({
      ...prev,
      inventory: { ...prev.inventory, trade2for1: Math.max(0, (prev.inventory.trade2for1 || 0) - 1) },
      roster: prev.roster
        .filter((c) => c.id !== champIdA && c.id !== champIdB)
        .concat({ id: randomChamp.id, lives: 1, wins: 0, captured: true })
    }));

    registerDexCapture(randomChamp.id);
    const metaA = findChampionById(champIdA);
    const metaB = findChampionById(champIdB);
    setActionMsg(`𔁀 Échange 2 pour 1 : ${metaA.name} et ${metaB.name} sacrifiés pour obtenir ${randomChamp.name} !`);
    setActiveModal(null);
  };

  // Handler de Fragments de Champion (3 fragments)
  const handleRevealFragments = () => {
    if ((inventory.champFragment || 0) < 3) return;
    const choices = pickRandomDistinct(ALL_CHAMPIONS, 3, excludedPoolIds);
    setFragmentChoices(choices);
  };

  const handlePickFragmentChamp = (champ) => {
    if (aliveChampions.length >= 6) {
      onTriggerSwapModal(champ, '🧩 Fragments de Champion');
      setFragmentChoices([]);
      setActiveModal(null);
      return;
    }

    setRunState((prev) => ({
      ...prev,
      inventory: { ...prev.inventory, champFragment: Math.max(0, (prev.inventory.champFragment || 0) - 3) },
      roster: prev.roster.some((c) => c.id === champ.id)
        ? prev.roster
        : [...prev.roster, { id: champ.id, lives: 1, wins: 0, captured: true }]
    }));

    registerDexCapture(champ.id);
    setFragmentChoices([]);
    setActiveModal(null);
    setActionMsg(`🧩 3 Fragments assemblés : ${champ.name} rejoint ton roster !`);
  };

  const handleHatchPrismaticEgg = () => {
    if ((inventory.prismaticEgg || 0) <= 0 || eggProgress < 5) return;
    const [randomChamp] = pickRandomDistinct(ALL_CHAMPIONS, 1, excludedPoolIds);
    const bonusItems = [
      pickWeightedItem(new Set(['prismaticEgg'])),
      pickWeightedItem(new Set(['prismaticEgg']))
    ];

    if (randomChamp && aliveChampions.length >= 6) {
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
    const choices = pickRandomDistinct(ALL_CHAMPIONS, 3, excludedPoolIds);
    setStarterChoicePool(choices);
  };

  const handlePickNewStarter = (champ) => {
    if (aliveChampions.length >= 6) {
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
                LÉGENDAIRE
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-0.5">{antoine.description}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {ownedItems.map((item) => {
          const qty = inventory[item.key] || 0;
          let canUse = false;
          if (item.key === 'rappel') canUse = deadChampions.length > 0;
          if (item.key === 'reroll') canUse = aliveChampions.length > 0;
          if (item.key === 'trade2for1') canUse = aliveChampions.length >= 2;
          if (item.key === 'champFragment') canUse = qty >= 3;
          if (item.key === 'neekoTail') canUse = qty >= 1;
          if (item.key === 'pandoraBox') canUse = qty >= 1 && aliveChampions.length > 0;
          if (item.key === 'mainCharacterSyndrome') canUse = qty >= 1 && neekoCandidates.length > 0;

          return (
            <div
              key={item.key}
              className={`p-4 rounded-2xl border ${item.border} ${item.bg} flex flex-col justify-between gap-3`}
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

              {canUse && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedTargetA('');
                    setSelectedTargetB('');
                    setNeekoSelectedChampId(neekoCandidates[0]?.id || '');
                    setMainCharSelectedChampId(neekoCandidates[0]?.id || '');
                    setMainCharSearch('');
                    setFragmentChoices([]);
                    setActiveModal(item.key);
                  }}
                  className={`w-full mt-1 py-2 rounded-xl ${theme.primaryBtn} font-black text-xs uppercase transition-all`}
                >
                  Utiliser depuis le sac
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* MODAL UTILISATION SYNDROME DU MAIN CHARACTER */}
      {activeModal === 'mainCharacterSyndrome' && (
        <div className={`${theme.cardBg} border ${theme.border} p-4 rounded-2xl space-y-3`}>
          <div className={`flex justify-between items-center text-xs font-black uppercase ${theme.accentText}`}>
            <span>👑 Syndrome du Main Character — Choisis ton Main</span>
            <button type="button" onClick={() => setActiveModal(null)} className="text-slate-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs text-amber-200/90 bg-amber-950/40 border border-amber-500/30 rounded-xl p-2.5">
            Rappel : Le champion sélectionné doit obligatoirement faire partie des <strong>3 champions les plus maîtrisés</strong> sur ton compte LoL (hors champions déjà morts).
          </p>
          <div className="space-y-3">
            <input
              type="text"
              placeholder="Rechercher ton champion Main..."
              value={mainCharSearch}
              onChange={(e) => {
                const val = e.target.value;
                setMainCharSearch(val);
                const q = val.trim().toLowerCase();
                const firstMatch = neekoCandidates.find(
                  (c) => c.name.toLowerCase().includes(q) || c.role.toLowerCase().includes(q)
                );
                if (firstMatch) setMainCharSelectedChampId(firstMatch.id);
              }}
              className={`w-full ${theme.subCardBg} border ${theme.subBorder} rounded-xl px-3 py-2 text-xs text-slate-100`}
            />
            <select
              value={mainCharSelectedChampId}
              onChange={(e) => setMainCharSelectedChampId(e.target.value)}
              className={`w-full ${theme.subCardBg} border ${theme.subBorder} rounded-xl p-2.5 text-xs text-slate-100 font-bold`}
            >
              {filteredMainCharCandidates.map((c) => (
                <option key={c.id} value={c.id} className="bg-slate-900">
                  {c.icon} {c.name} ({c.role})
                </option>
              ))}
            </select>
            <button
              type="button"
              disabled={!mainCharSelectedChampId}
              onClick={() => handleUseMainCharacterSyndrome(mainCharSelectedChampId)}
              className={`w-full py-2.5 rounded-xl ${theme.primaryBtn} font-black text-xs uppercase disabled:opacity-40`}
            >
              Invoquer mon Main dans le Roster
            </button>
          </div>
        </div>
      )}

      {/* MODAL UTILISATION QUEUE DE NEEKO */}
      {activeModal === 'neekoTail' && (
        <div className={`${theme.cardBg} border ${theme.border} p-4 rounded-2xl space-y-3`}>
          <div className={`flex justify-between items-center text-xs font-black uppercase ${theme.accentText}`}>
            <span>🦊 Queue de Neeko — Choisis le champion à récupérer</span>
            <button type="button" onClick={() => setActiveModal(null)} className="text-slate-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-3">
            <select
              value={neekoSelectedChampId}
              onChange={(e) => setNeekoSelectedChampId(e.target.value)}
              className={`w-full ${theme.subCardBg} border ${theme.subBorder} rounded-xl p-2.5 text-xs text-slate-100 font-bold`}
            >
              {neekoCandidates.map((c) => (
                <option key={c.id} value={c.id} className="bg-slate-900">
                  {c.icon} {c.name} ({c.role})
                </option>
              ))}
            </select>
            <button
              type="button"
              disabled={!neekoSelectedChampId}
              onClick={() => handleUseNeekoTail(neekoSelectedChampId)}
              className={`w-full py-2.5 rounded-xl ${theme.primaryBtn} font-black text-xs uppercase disabled:opacity-40`}
            >
              Ajouter ce champion au Roster
            </button>
          </div>
        </div>
      )}

      {/* MODAL UTILISATION BOÎTE DE PANDORE */}
      {activeModal === 'pandoraBox' && (
        <div className={`${theme.cardBg} border ${theme.border} p-4 rounded-2xl space-y-3`}>
          <div className={`flex justify-between items-center text-xs font-black uppercase ${theme.accentText}`}>
            <span>📦 Boîte de Pandore</span>
            <button type="button" onClick={() => setActiveModal(null)} className="text-slate-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs text-slate-300">
            Attention : Cela va relancer tous tes champions vivants du roster ({aliveChampions.length}) contre d&apos;autres champions aléatoires.
          </p>
          <button
            type="button"
            onClick={handleUsePandoraBox}
            className={`w-full py-2.5 rounded-xl ${theme.primaryBtn} font-black text-xs uppercase`}
          >
            Confirmer le Reroll Complet
          </button>
        </div>
      )}

      {/* MODAL UTILISATION RAPPEL */}
      {activeModal === 'rappel' && (
        <div className={`${theme.cardBg} border ${theme.border} p-4 rounded-2xl space-y-3`}>
          <div className={`flex justify-between items-center text-xs font-black uppercase ${theme.accentText}`}>
            <span>💚 Choisis le champion K.O. à ressusciter</span>
            <button type="button" onClick={() => setActiveModal(null)} className="text-slate-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {deadChampions.map((c) => {
              const meta = findChampionById(c.id);
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => handleUseRappel(c.id)}
                  className={`px-3 py-2 rounded-xl ${theme.subCardBg} border border-red-500/40 text-xs font-bold text-red-200 hover:border-white/50`}
                >
                  {meta.icon} {meta.name}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* MODAL UTILISATION REROLL */}
      {activeModal === 'reroll' && (
        <div className={`${theme.cardBg} border ${theme.border} p-4 rounded-2xl space-y-3`}>
          <div className={`flex justify-between items-center text-xs font-black uppercase ${theme.accentText}`}>
            <span>𔂂 Choisis le champion à remplacer</span>
            <button type="button" onClick={() => setActiveModal(null)} className="text-slate-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {aliveChampions.map((c) => {
              const meta = findChampionById(c.id);
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => handleUseReroll(c.id)}
                  className={`px-3 py-2 rounded-xl ${theme.subCardBg} border ${theme.subBorder} text-xs font-bold text-slate-200 hover:border-white/50`}
                >
                  {meta.icon} {meta.name}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* MODAL UTILISATION ÉCHANGE 2 POUR 1 */}
      {activeModal === 'trade2for1' && (
        <div className={`${theme.cardBg} border ${theme.border} p-4 rounded-2xl space-y-3`}>
          <div className="flex justify-between items-center text-xs font-black uppercase text-slate-200">
            <span>𔁀 Sélectionne 2 champions à sacrifier</span>
            <button type="button" onClick={() => setActiveModal(null)} className="text-slate-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            <select
              value={selectedTargetA}
              onChange={(e) => setSelectedTargetA(e.target.value)}
              className={`${theme.subCardBg} border ${theme.subBorder} rounded-xl p-2 text-slate-200 font-bold`}
            >
              <option value="" className="bg-slate-900">Champion 1</option>
              {aliveChampions.map((c) => (
                <option key={c.id} value={c.id} className="bg-slate-900">
                  {findChampionById(c.id).name}
                </option>
              ))}
            </select>
            <select
              value={selectedTargetB}
              onChange={(e) => setSelectedTargetB(e.target.value)}
              className={`${theme.subCardBg} border ${theme.subBorder} rounded-xl p-2 text-slate-200 font-bold`}
            >
              <option value="" className="bg-slate-900">Champion 2</option>
              {aliveChampions
                .filter((c) => c.id !== selectedTargetA)
                .map((c) => (
                  <option key={c.id} value={c.id} className="bg-slate-900">
                    {findChampionById(c.id).name}
                  </option>
                ))}
            </select>
          </div>
          <button
            type="button"
            disabled={!selectedTargetA || !selectedTargetB || selectedTargetA === selectedTargetB}
            onClick={() => handleUseTrade2for1(selectedTargetA, selectedTargetB)}
            className={`w-full py-2.5 rounded-xl ${theme.primaryBtn} font-black text-xs uppercase disabled:opacity-40`}
          >
            Valider l&apos;Échange 2 pour 1
          </button>
        </div>
      )}

      {/* MODAL UTILISATION FRAGMENTS DE CHAMPION */}
      {activeModal === 'champFragment' && (
        <div className={`${theme.cardBg} border ${theme.border} p-4 rounded-2xl space-y-3`}>
          <div className="flex justify-between items-center text-xs font-black uppercase text-slate-200">
            <span>🧩 Assemblage de 3 Fragments de Champion</span>
            <button type="button" onClick={() => setActiveModal(null)} className="text-slate-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>
          {fragmentChoices.length === 0 ? (
            <button
              type="button"
              onClick={handleRevealFragments}
              className={`w-full py-2.5 rounded-xl ${theme.primaryBtn} font-black text-xs uppercase`}
            >
              Consommer 3 fragments &amp; Tirer 3 champions
            </button>
          ) : (
            <div className="flex flex-wrap gap-2 pt-1">
              {fragmentChoices.map((champ) => (
                <button
                  key={champ.id}
                  type="button"
                  onClick={() => handlePickFragmentChamp(champ)}
                  className={`px-3 py-2 rounded-xl border text-xs font-bold ${theme.selectedCard}`}
                >
                  {champ.icon} {champ.name}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {(inventory.prismaticEgg || 0) > 0 && (
        <div className={`${theme.cardBg} border ${theme.border} rounded-2xl p-4 flex items-center justify-between gap-3`}>
          <div className={`text-xs font-bold ${theme.accentText}`}>
            🥚 Œuf Prismatique ({eggProgress}/5 rounds) — Éclosion : 1 champion aléatoire + 2 objets
          </div>
          <button
            type="button"
            disabled={eggProgress < 5}
            onClick={handleHatchPrismaticEgg}
            className={`px-4 py-2 rounded-xl text-xs font-black uppercase ${
              eggProgress >= 5
                ? theme.primaryBtn
                : 'bg-black/30 text-slate-500 cursor-not-allowed'
            }`}
          >
            Faire éclore
          </button>
        </div>
      )}

      {(inventory.newStarter || 0) > 0 && (
        <div className={`${theme.cardBg} border ${theme.border} rounded-2xl p-4 space-y-3`}>
          <div className={`text-xs font-black uppercase ${theme.accentText}`}>🌟 Nouveau Starter Épique</div>
          {starterChoicePool.length === 0 ? (
            <button
              type="button"
              onClick={handleUseNewStarter}
              className={`px-4 py-2 rounded-xl ${theme.primaryBtn} font-black text-xs uppercase`}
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
                  className={`px-3 py-2 rounded-xl border text-xs font-bold ${theme.selectedCard}`}
                >
                  {champ.icon} {champ.name}
                </button>
              ))}
            </div>
          )}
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

// ==========================================
// ONGLET HISTORIQUE
// ==========================================
function HistoryTab({ games, theme }) {
  if (!games || games.length === 0) {
    return (
      <div className={`${theme.cardBg} border ${theme.border} rounded-3xl p-8 text-center text-xs text-slate-400 font-bold`}>
        Aucun match enregistré pour le moment.
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-2.5">
      {games.map((g, idx) => (
        <div
          key={idx}
          className={`p-4 rounded-2xl border flex flex-wrap justify-between items-center gap-3 ${
            g.isWin ? 'bg-emerald-950/20 border-emerald-500/40' : 'bg-red-950/20 border-red-500/40'
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="text-xl">{g.championIcon}</span>
            <div>
              <div className="font-black text-xs text-white">
                Game #{g.gameNumber} — {g.championName}
              </div>
              <div className="text-[10px] font-bold text-slate-400">{g.roundType}</div>
            </div>
          </div>

          <div className="text-right">
            <div className={`font-black text-xs ${g.isWin ? 'text-emerald-400' : 'text-red-400'}`}>
              {g.isWin ? 'VICTOIRE' : 'DÉFAITE'}
            </div>
            <div className="text-[10px] text-slate-400 font-bold">
              {g.lpDelta >= 0 ? `+${g.lpDelta} LP` : `${g.lpDelta} LP`}
            </div>
          </div>
        </div>
      ))}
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
  const [activePlayer, setActivePlayer] = useState(() => {
    const saved = readStorageItem(ACTIVE_PROFILE_KEY);
    return PLAYER_PROFILES.includes(saved) ? saved : null;
  });

  const [themeKey, setThemeKey] = useState(() => {
    const savedTheme = readStorageItem(THEME_STORAGE_KEY);
    return REGION_THEMES[savedTheme] ? savedTheme : 'shadowIsles';
  });

  const theme = REGION_THEMES[themeKey] || REGION_THEMES.shadowIsles;

  useEffect(() => {
    writeStorageItem(THEME_STORAGE_KEY, themeKey);
  }, [themeKey]);

  const [runState, setRunState] = useState(() => loadProfileRunState(activePlayer));
  const [dexState, setDexState] = useState(() => loadProfileDex(activePlayer));
  const [activeTab, setActiveTab] = useState('game');

  const [modalSummary, setModalSummary] = useState(null);
  const [pendingSwap, setPendingSwap] = useState(null);

  const [postMatchLoreEvent, setPostMatchLoreEvent] = useState(null);
  const [postMatchRivalOpen, setPostMatchRivalOpen] = useState(false);
  const [saveFeedback, setSaveFeedback] = useState('');

  const [rivalPresentPlayers, setRivalPresentPlayers] = useState(() => PLAYER_PROFILES.filter((p) => p !== activePlayer));
  const [rivalRolledPlayer, setRivalRolledPlayer] = useState('');
  const [rivalOutcomeMsg, setRivalOutcomeMsg] = useState('');

  useEffect(() => {
    if (!activePlayer) return;
    writeStorageItem(ACTIVE_PROFILE_KEY, activePlayer);
    setRunState(loadProfileRunState(activePlayer));
    setDexState(loadProfileDex(activePlayer));
    setRivalPresentPlayers(PLAYER_PROFILES.filter((p) => p !== activePlayer));
  }, [activePlayer]);

  useEffect(() => {
    if (!activePlayer) return;
    saveProfileRunState(activePlayer, runState);
  }, [activePlayer, runState]);

  useEffect(() => {
    if (!activePlayer) return;
    saveProfileDex(activePlayer, dexState);
  }, [activePlayer, dexState]);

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

  const registerDexMatchResult = useCallback((champId, isWin) => {
    setDexState((prev) => ({
      ...prev,
      stats: {
        ...prev.stats,
        totalWins: (prev.stats?.totalWins || 0) + (isWin ? 1 : 0)
      }
    }));
  }, []);

  const deadChampIdsSet = useMemo(() => {
    return new Set(runState.roster.filter((c) => c.lives <= 0).map((c) => c.id));
  }, [runState.roster]);

  const nextGameNumber = runState.games.length + 1;
  const isArenaMode = runState.lp >= 100;
  const isLoreRound = nextGameNumber >= 5 && nextGameNumber % 10 === 5;
  const isRivalRound = nextGameNumber >= 10 && nextGameNumber % 10 === 0;
  const isCaptureRound = nextGameNumber === 1 || nextGameNumber === 2 || nextGameNumber % 3 === 0;

  const nextRoundType =
    isArenaMode && isCaptureRound
      ? 'arena_capture'
      : isArenaMode
      ? 'arena'
      : isCaptureRound
      ? 'capture'
      : 'normal';

  const getRoundLabel = useCallback((roundType) => {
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
      games: [],
      rankIndex: 0,
      lp: 0
    }));
    registerDexCapture(champId);
  };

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

    if (isLoreRound) {
      const ev = LORE_EVENTS[Math.floor(Math.random() * LORE_EVENTS.length)] || LORE_EVENTS[0];
      setPostMatchLoreEvent(ev);
    }

    if (isRivalRound) {
      setPostMatchRivalOpen(true);
    }
  };

  const handleConfirmRosterSwap = (replacedChampId) => {
    if (!pendingSwap) return;

    setRunState((prev) => {
      const alreadyInRoster = prev.roster.some((c) => c.id === pendingSwap.incomingChamp.id);
      const nextRoster = alreadyInRoster
        ? prev.roster
        : prev.roster
            .filter((c) => c.id !== replacedChampId)
            .concat({ id: pendingSwap.incomingChamp.id, lives: 1, wins: 0, captured: true });

      const nextInv = { ...prev.inventory };
      if (pendingSwap.bonusItems) {
        pendingSwap.bonusItems.forEach((k) => {
          nextInv[k] = (nextInv[k] || 0) + 1;
        });
      }

      return {
        ...prev,
        roster: nextRoster,
        inventory: nextInv
      };
    });

    registerDexCapture(pendingSwap.incomingChamp.id);
    setPendingSwap(null);
  };

  const handleRollRivalInPopup = () => {
    const candidates = rivalPresentPlayers.filter((p) => p !== activePlayer);
    if (candidates.length === 0) return;
    const picked = candidates[Math.floor(Math.random() * candidates.length)];
    setRivalRolledPlayer(picked);
  };

  const handleResolveRivalMatch = (isWin) => {
    if (isWin) {
      const bonusItemKey = pickWeightedItem();
      setRunState((prev) => ({
        ...prev,
        inventory: {
          ...prev.inventory,
          [bonusItemKey]: (prev.inventory[bonusItemKey] || 0) + getItemRewardAmount(bonusItemKey)
        }
      }));
      setRivalOutcomeMsg(`🏆 Victoire contre ${rivalRolledPlayer} ! Vous gagnez : ${formatItemRewardLabel(bonusItemKey)}`);
    } else {
      setRivalOutcomeMsg(`⚔️ Défaite contre ${rivalRolledPlayer}. Votre champion survit sans subir de blessure !`);
    }
  };

  const handleExportSave = () => {
    if (!activePlayer) return;
    const payload = {
      version: 'nexuslocke_save_v7',
      player: activePlayer,
      exportedAt: new Date().toISOString(),
      runState,
      dexState
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `nexuslocke_${activePlayer.toLowerCase()}_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setSaveFeedback(`Sauvegarde de ${activePlayer} téléchargée.`);
    setTimeout(() => setSaveFeedback(''), 3500);
  };

  const handleImportSave = (e) => {
    const file = e.target.files?.[0];
    if (!file || !activePlayer) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(String(event.target?.result || '{}'));
        if (!parsed || typeof parsed !== 'object') {
          throw new Error('Format JSON non reconnu');
        }

        // Détection intelligente des anciens et nouveaux formats de sauvegarde
        let rawRun = null;
        let rawDex = null;

        if (parsed.runState && typeof parsed.runState === 'object') {
          rawRun = parsed.runState;
          rawDex = parsed.dexState || parsed.dex;
        } else if (parsed.currentRun && typeof parsed.currentRun === 'object') {
          rawRun = parsed.currentRun;
          rawDex = parsed.dex || parsed.dexState;
        } else if (parsed[activePlayer] && typeof parsed[activePlayer] === 'object') {
          const profileEntry = parsed[activePlayer];
          rawRun = profileEntry.runState || profileEntry.currentRun || profileEntry;
          rawDex = profileEntry.dexState || profileEntry.dex;
        } else if (parsed.profiles && parsed.profiles[activePlayer]) {
          const profileEntry = parsed.profiles[activePlayer];
          rawRun = profileEntry.runState || profileEntry.currentRun || profileEntry;
          rawDex = profileEntry.dexState || profileEntry.dex;
        } else if (Array.isArray(parsed.roster) || Array.isArray(parsed.games) || 'isRunActive' in parsed) {
          rawRun = parsed;
          rawDex = parsed.dexState || parsed.dex;
        } else {
          // Recherche d'un profil valide dans l'objet racine si le nom du fichier/profil diffère
          const firstProfileKey = Object.keys(parsed).find(
            (k) => parsed[k] && typeof parsed[k] === 'object' && (Array.isArray(parsed[k].roster) || parsed[k].runState)
          );
          if (firstProfileKey) {
            const entry = parsed[firstProfileKey];
            rawRun = entry.runState || entry;
            rawDex = entry.dexState || entry.dex;
          }
        }

        if (!rawRun) {
          setSaveFeedback('Erreur : aucune donnée de run trouvée dans ce fichier.');
          setTimeout(() => setSaveFeedback(''), 4500);
          return;
        }

        // Si des champions sont présents dans le roster importé, on force isRunActive à true
        const normalizedRun = normalizeRunState({
          ...rawRun,
          isRunActive: rawRun.isRunActive !== undefined ? Boolean(rawRun.isRunActive) : (rawRun.roster?.length || 0) > 0
        });

        setRunState(normalizedRun);
        saveProfileRunState(activePlayer, normalizedRun);

        if (rawDex && typeof rawDex === 'object') {
          const normalizedDex = {
            champions: rawDex.champions && typeof rawDex.champions === 'object' ? rawDex.champions : {},
            stats: {
              totalRuns: Number(rawDex.stats?.totalRuns) || 0,
              totalWins: Number(rawDex.stats?.totalWins) || 0,
              maxRoundReached: Number(rawDex.stats?.maxRoundReached) || 0
            }
          };
          setDexState(normalizedDex);
          saveProfileDex(activePlayer, normalizedDex);
        }

        setSaveFeedback(
          `Sauvegarde restaurée pour ${activePlayer} (${normalizedRun.roster.length} champions, Game #${normalizedRun.games.length + 1}) !`
        );
        setTimeout(() => setSaveFeedback(''), 5000);
      } catch {
        setSaveFeedback('Erreur : fichier de sauvegarde JSON invalide.');
        setTimeout(() => setSaveFeedback(''), 4000);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  if (!activePlayer) {
    return (
      <div className={`min-h-screen ${theme.pageBg} text-slate-100 flex flex-col items-center justify-center p-6 transition-colors`}>
        <div className={`max-w-xl w-full ${theme.cardBg} border ${theme.border} rounded-3xl p-8 space-y-6 text-center shadow-2xl`}>
          <div className="flex justify-end">
            <div className="flex items-center gap-1.5 bg-black/30 border border-white/10 rounded-xl px-2.5 py-1">
              <Palette className={`w-3.5 h-3.5 ${theme.accentText}`} />
              <select
                value={themeKey}
                onChange={(e) => setThemeKey(e.target.value)}
                aria-label="Choisir la région"
                className="bg-transparent text-xs font-bold text-slate-100 focus:outline-none cursor-pointer"
              >
                {Object.values(REGION_THEMES).map((t) => (
                  <option key={t.id} value={t.id} className="bg-slate-900 text-slate-100">
                    {t.icon} {t.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <div className={`text-[10px] font-black uppercase tracking-[0.25em] ${theme.accentText}`}>
              {theme.icon} Région : {theme.name}
            </div>
            <h1 className="text-3xl font-black text-white tracking-wide">NexusLocke</h1>
            <p className="text-xs text-slate-400">Choisis ton profil d’Invocateur pour charger ta session.</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {PLAYER_PROFILES.map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => setActivePlayer(name)}
                className={`p-4 ${theme.subCardBg} hover:opacity-90 border ${theme.subBorder} hover:border-white/40 rounded-2xl font-black text-sm text-white transition-all flex items-center justify-between`}
              >
                <span>{name}</span>
                <ChevronRight className={`w-4 h-4 ${theme.accentText}`} />
              </button>
            ))}
          </div>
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
              onClick={() => setActivePlayer(null)}
              className={`text-xs font-bold ${theme.accentText} hover:underline`}
            >
              ← Profil ({activePlayer})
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
              <button
                type="button"
                onClick={handleExportSave}
                title="Télécharger la sauvegarde (.json)"
                className={`flex items-center gap-1 ${theme.subCardBg} hover:opacity-90 border ${theme.border} rounded-xl px-2.5 py-1 text-xs font-bold text-slate-100 transition-all`}
              >
                <Download className={`w-3.5 h-3.5 ${theme.accentText}`} />
                <span className="hidden sm:inline">Exporter</span>
              </button>

              <label
                title="Importer une sauvegarde (.json)"
                className={`flex items-center gap-1 ${theme.subCardBg} hover:opacity-90 border ${theme.border} rounded-xl px-2.5 py-1 text-xs font-bold text-slate-100 cursor-pointer transition-all`}
              >
                <Upload className={`w-3.5 h-3.5 ${theme.accentText}`} />
                <span className="hidden sm:inline">Importer</span>
                <input
                  type="file"
                  accept=".json,application/json"
                  onChange={handleImportSave}
                  className="hidden"
                />
              </label>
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
              {pickRandomDistinct(ALL_CHAMPIONS, 3).map((c) => (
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
              ))}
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
            </nav>

            {activeTab === 'game' && (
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
                deadChampIdsSet={deadChampIdsSet}
                theme={theme}
              />
            )}

            {activeTab === 'roster' && <RosterTab runState={runState} getDisobedienceInfo={getDisobedienceInfo} theme={theme} />}

            {activeTab === 'inventory' && (
              <InventoryTab
                runState={runState}
                setRunState={setRunState}
                deadChampIdsSet={deadChampIdsSet}
                registerDexCapture={registerDexCapture}
                onTriggerSwapModal={(champ, source, bonus) =>
                  setPendingSwap({ incomingChamp: champ, sourceLabel: source, bonusItems: bonus })
                }
                theme={theme}
              />
            )}

            {activeTab === 'dex' && <DexTab dexState={dexState} theme={theme} />}
            {activeTab === 'achievements' && <AchievementsTab runState={runState} dexState={dexState} theme={theme} />}
            {activeTab === 'rank' && <RankTab runState={runState} theme={theme} />}
            {activeTab === 'history' && <HistoryTab games={runState.games} theme={theme} />}
            {activeTab === 'rules' && <RulesTab theme={theme} />}
          </>
        )}
      </main>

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
                onClick={() => {
                  const res = postMatchLoreEvent.resolve('A');
                  if (res.item) {
                    setRunState((p) => ({
                      ...p,
                      inventory: { ...p.inventory, [res.item]: (p.inventory[res.item] || 0) + 1 }
                    }));
                  }
                  setPostMatchLoreEvent(null);
                }}
                className={`p-3.5 rounded-2xl ${theme.subCardBg} hover:opacity-90 border ${theme.subBorder} hover:border-white/50 text-xs font-bold text-left text-slate-100`}
              >
                Option A : {postMatchLoreEvent.choiceA}
              </button>
              <button
                type="button"
                onClick={() => {
                  const res = postMatchLoreEvent.resolve('B');
                  if (res.item) {
                    setRunState((p) => ({
                      ...p,
                      inventory: { ...p.inventory, [res.item]: (p.inventory[res.item] || 0) + 1 }
                    }));
                  }
                  setPostMatchLoreEvent(null);
                }}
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
                {PLAYER_PROFILES.map((p) => {
                  const checked = rivalPresentPlayers.includes(p);
                  return (
                    <button
                      key={p}
                      type="button"
                      onClick={() =>
                        setRivalPresentPlayers((prev) =>
                          prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p]
                        )
                      }
                      className={`px-2.5 py-1 rounded-xl border text-xs font-bold ${
                        checked ? theme.selectedCard : `${theme.subCardBg} ${theme.subBorder} text-slate-400`
                      }`}
                    >
                      {p}
                    </button>
                  );
                })}
              </div>
            </div>

            {rivalRolledPlayer && (
              <div className={`${theme.subCardBg} border ${theme.subBorder} rounded-2xl p-3.5 space-y-3 text-xs`}>
                <div className={`font-bold ${theme.accentText}`}>
                  Rival tiré : <span className="text-white font-black">{rivalRolledPlayer}</span>
                </div>
                {!rivalOutcomeMsg ? (
                  <div className="flex gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => handleResolveRivalMatch(true)}
                      className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black uppercase"
                    >
                      Victoire (+1 Objet)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleResolveRivalMatch(false)}
                      className={`flex-1 py-2.5 rounded-xl ${theme.cardBg} border ${theme.subBorder} text-slate-200 font-black uppercase`}
                    >
                      Défaite (Champion sauf)
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3 pt-1">
                    <div className={`font-bold ${theme.accentText}`}>{rivalOutcomeMsg}</div>
                    <button
                      type="button"
                      onClick={() => {
                        setPostMatchRivalOpen(false);
                        setRivalOutcomeMsg('');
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
    </div>
  );
}
