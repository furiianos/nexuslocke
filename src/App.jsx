import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  Shield,
  Heart,
  Skull,
  AlertTriangle,
  Trophy,
  RotateCcw,
  Check,
  X,
  Flame,
  Package,
  Sparkles,
  ChevronRight,
  Sword,
  Dices,
  Layers,
  CheckCircle2,
  Award,
  History,
  Users,
  BookOpen,
  Undo2,
  Copy,
  Download,
  Upload,
  Archive,
  Star,
  Search,
  Target,
  Trash2
} from 'lucide-react';

// ==========================================
// CONSTANTES & CONFIGURATION NEXUSLOCKE
// ==========================================
const DDRAGON_VERSION = '16.23.1';
const DDRAGON_SQUARE_BASE = `https://ddragon.leagueoflegends.com/cdn/${DDRAGON_VERSION}/img/champion`;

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
  { id: 'Locke', name: 'Locke', role: 'Assassin', icon: '🗡️' },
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
  { id: 'Yunara', name: 'Yunara', role: 'Marksman', icon: '🏹' },
  { id: 'Yuumi', name: 'Yuumi', role: 'Support', icon: '🐱' },
  { id: 'Zaahen', name: 'Zaahen', role: 'Fighter', icon: '⚔️' },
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
    border: 'border-slate-400',
    bg: 'bg-slate-900/60',
    text: 'text-slate-300',
    desc: 'Ajoute un champion non tué de la partie au pool de capture (bloque les Balls).'
  },
  aegisOfValor: {
    key: 'aegisOfValor',
    name: 'Égide of Valor',
    icon: '🛡️',
    category: 'Rare',
    border: 'border-cyan-500',
    bg: 'bg-cyan-950/30',
    text: 'text-cyan-300',
    desc: 'Double les LP de base d’une victoire (+40 LP au lieu de +20 LP).'
  },
  masterBall: {
    key: 'masterBall',
    name: 'Master Ball',
    icon: '🟣🟣',
    category: 'Rare',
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
    border: 'border-cyan-500',
    bg: 'bg-cyan-950/30',
    text: 'text-cyan-300',
    desc: 'Acquiert un champion issu du roster d’un allié.'
  },
  prismaticEgg: {
    key: 'prismaticEgg',
    name: 'Œuf Prismatique',
    icon: '🥚',
    category: 'Épique',
    border: 'border-purple-500 ring-1 ring-purple-400/50',
    bg: 'bg-purple-950/40',
    text: 'text-purple-300',
    desc: 'Éclot après 5 rounds : 1 champion au choix parmi 3 + 2 objets aléatoires (hors Œuf).'
  }
};

const REWARD_POOL_3WINS = ['rappel', 'superBall', 'aegisOfValor', 'reroll', 'champFragment'];
const RANDOM_ITEM_POOL = ['superBall', 'champFragment', 'trade2for1', 'agilityCloak', 'aegisOfValor', 'masterBall', 'rappel', 'reroll', 'neekoTail'];

const STORAGE_PREFIX = 'nexuslocke_profiles_v4_';
const DEX_PREFIX = 'nexuslocke_dex_v4_';
const ACTIVE_PROFILE_KEY = 'nexuslocke_active_profile_v4';

// Clé d'API publique gratuite pour la synchronisation Cloud partagée (Projet NexusLocke)
const CLOUD_BIN_ID = '67d1a58ee41b4d34e4a50d22'; 
const CLOUD_API_URL = `https://api.jsonbin.io/v3/b/${CLOUD_BIN_ID}`;

const memoryStorageFallback = new Map();

function readStorageItem(key) {
  try {
    const val = window.localStorage.getItem(key);
    if (val !== null) return val;
  } catch {
    // Ignore storage read errors in restricted sandboxes
  }
  return memoryStorageFallback.get(key) ?? null;
}

function writeStorageItem(key, value) {
  memoryStorageFallback.set(key, value);
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore storage write errors in restricted sandboxes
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
      prismaticEgg: 0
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
      prismaticEgg: Math.max(0, safeInt(inv.prismaticEgg, 0))
    },
    eggProgress: Math.max(0, safeInt(raw.eggProgress, 0)),
    consecutiveLosses: Math.max(0, safeInt(raw.consecutiveLosses, 0)),
    consecutiveWins: Math.max(0, safeInt(raw.consecutiveWins, 0)),
    games: Array.isArray(raw.games) ? raw.games : [],
    rankIndex: Math.min(RANKS.length - 1, Math.max(0, safeInt(raw.rankIndex, 0))),
    lp: Math.max(0, safeInt(raw.lp, 0))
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
    // Ignore storage write errors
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
    // Ignore storage write errors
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
  deadChampIdsSet
}) {
  const { roster, inventory, consecutiveLosses, consecutiveWins, games, lp, rankIndex } = runState;
  const aliveChampions = useMemo(() => roster.filter((c) => c.lives > 0), [roster]);

  const [selectedChampId, setSelectedChampId] = useState(() => aliveChampions[0]?.id || '');
  const [result, setResult] = useState('win');

  const [enemySearch, setEnemySearch] = useState('');
  const [killedEnemies, setKilledEnemies] = useState([]);

  const [selectedBall, setSelectedBall] = useState('none');
  const [superBallTargetId, setSuperBallTargetId] = useState('');
  const [masterBallTargetId, setMasterBallTargetId] = useState('');
  const [useAegis, setUseAegis] = useState(false);
  const [useCloak, setUseCloak] = useState(false);
  const [stolenAllyChampId, setStolenAllyChampId] = useState('');

  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (!aliveChampions.some((c) => c.id === selectedChampId)) {
      setSelectedChampId(aliveChampions[0]?.id || '');
    }
  }, [aliveChampions, selectedChampId]);

  const activeDiso = selectedChampId ? getDisobedienceInfo(selectedChampId) : { isDisobedient: false, count: 0 };
  const isStreakBonusEligible = result === 'win' && consecutiveWins + 1 >= 3;
  const isCaptureEligible = result === 'win' && (nextRoundType === 'capture' || nextRoundType === 'arena_capture');

  const availableEnemiesForKill = useMemo(() => {
    return ALL_CHAMPIONS.filter((c) => !killedEnemies.includes(c.id) && !deadChampIdsSet.has(c.id));
  }, [killedEnemies, deadChampIdsSet]);

  const filteredEnemiesSearch = useMemo(() => {
    const query = enemySearch.trim().toLowerCase();
    if (!query) return availableEnemiesForKill.slice(0, 12);
    return availableEnemiesForKill
      .filter((c) => c.name.toLowerCase().includes(query) || c.role.toLowerCase().includes(query))
      .slice(0, 18);
  }, [availableEnemiesForKill, enemySearch]);

  const allyCandidatePool = useMemo(() => {
    const excluded = new Set([
      ...killedEnemies,
      ...deadChampIdsSet,
      ...roster.map((r) => r.id)
    ]);
    return ALL_CHAMPIONS.filter((c) => !excluded.has(c.id));
  }, [killedEnemies, deadChampIdsSet, roster]);

  const handleAddKilledEnemy = (champId) => {
    if (killedEnemies.length >= 5) return;
    setKilledEnemies((prev) => {
      const next = [...prev, champId];
      if (!superBallTargetId) setSuperBallTargetId(champId);
      if (!masterBallTargetId) setMasterBallTargetId(champId);
      return next;
    });
  };

  const handleRemoveKilledEnemy = (champId) => {
    setKilledEnemies((prev) => {
      const next = prev.filter((id) => id !== champId);
      if (superBallTargetId === champId) setSuperBallTargetId(next[0] || '');
      if (masterBallTargetId === champId) setMasterBallTargetId(next[0] || '');
      return next;
    });
  };

  const activeCapturePool = useMemo(() => {
    const combined = useCloak && stolenAllyChampId ? [...killedEnemies, stolenAllyChampId] : [...killedEnemies];
    return Array.from(new Set(combined)).filter((id) => !deadChampIdsSet.has(id));
  }, [killedEnemies, stolenAllyChampId, useCloak, deadChampIdsSet]);

  const captureOdds = useMemo(() => {
    if (!isCaptureEligible || activeCapturePool.length === 0) return [];

    if (selectedBall === 'masterBall' && masterBallTargetId && activeCapturePool.includes(masterBallTargetId)) {
      return activeCapturePool.map((id) => ({
        id,
        name: findChampionById(id).name,
        icon: findChampionById(id).icon,
        pct: id === masterBallTargetId ? 100 : 0
      }));
    }

    if (selectedBall === 'superBall' && superBallTargetId && activeCapturePool.includes(superBallTargetId)) {
      const targetWeight = 0.6;
      const othersCount = activeCapturePool.length - 1;
      const otherWeight = othersCount > 0 ? 0.4 / othersCount : 0;
      return activeCapturePool.map((id) => ({
        id,
        name: findChampionById(id).name,
        icon: findChampionById(id).icon,
        pct: Math.round((id === superBallTargetId ? targetWeight : otherWeight) * 100)
      }));
    }

    const equalOdds = Math.round(100 / activeCapturePool.length);
    return activeCapturePool.map((id) => ({
      id,
      name: findChampionById(id).name,
      icon: findChampionById(id).icon,
      pct: equalOdds
    }));
  }, [activeCapturePool, isCaptureEligible, selectedBall, superBallTargetId, masterBallTargetId]);

  const handleSubmitGame = (e) => {
    e.preventDefault();
    setFormError('');

    if (!selectedChampId) {
      setFormError('Sélectionne un champion vivant avant de valider la partie.');
      return;
    }

    if (activeDiso.isDisobedient) {
      setFormError(
        `IMPOSSIBLE DE VALIDER : ${findChampionById(selectedChampId).name} a atteint ${activeDiso.count}/10 games récentes et désobéit.`
      );
      return;
    }

    const activeChamp = findChampionById(selectedChampId);
    const isWin = result === 'win';
    const isArenaRound = nextRoundType.startsWith('arena');

    const nextConsecutiveWins = isWin ? (consecutiveWins || 0) + 1 : 0;
    const nextConsecutiveLosses = !isWin ? (consecutiveLosses || 0) + 1 : 0;

    const streakBonus = isWin && nextConsecutiveWins >= 3 ? 20 : 0;
    const baseLpWin = useAegis && (inventory.aegisOfValor || 0) > 0 ? 40 : 20;

    let lpDelta = isWin ? baseLpWin + streakBonus : isArenaRound ? -25 : 0;
    let nextLp = lp + lpDelta;
    let nextRankIndex = rankIndex;
    let promotedRankName = null;

    if (isWin && isArenaRound) {
      nextRankIndex = Math.min(RANKS.length - 1, rankIndex + 1);
      promotedRankName = RANKS[nextRankIndex].name;
      nextLp = 0;
    } else if (nextLp < 0) {
      nextLp = 0;
    }

    const nextInventory = { ...inventory };
    const gainedItems = [];
    const unlocked3WinRewards = [];

    if (useAegis && isWin && nextInventory.aegisOfValor > 0) {
      nextInventory.aegisOfValor -= 1;
    }
    if (useCloak && isCaptureEligible && nextInventory.agilityCloak > 0) {
      nextInventory.agilityCloak -= 1;
    }

    let updatedRoster = roster.map((c) => {
      if (c.id !== selectedChampId) return c;
      if (!isWin) {
        return { ...c, lives: 0 };
      }
      const updatedWins = (c.wins || 0) + 1;
      if (updatedWins % 3 === 0) {
        const rewardKey = REWARD_POOL_3WINS[Math.floor(Math.random() * REWARD_POOL_3WINS.length)];
        nextInventory[rewardKey] = (nextInventory[rewardKey] || 0) + 1;
        const meta = ITEM_META[rewardKey];
        unlocked3WinRewards.push(`${meta.icon} ${meta.name}`);
        gainedItems.push(`${meta.name} (3 victoires avec ${activeChamp.name})`);
      }
      return { ...c, wins: updatedWins };
    });

    let arenaBonusChamp = null;
    if (isWin && isArenaRound) {
      const ownedIds = new Set([
        ...updatedRoster.map((c) => c.id),
        ...runState.bench.map((c) => c.id),
        ...deadChampIdsSet
      ]);
      const [randomArenaChamp] = pickRandomDistinct(ALL_CHAMPIONS, 1, ownedIds);
      if (randomArenaChamp) {
        arenaBonusChamp = randomArenaChamp;
        updatedRoster = [...updatedRoster, { id: randomArenaChamp.id, lives: 1, wins: 0, captured: true }];
        registerDexCapture(randomArenaChamp.id);
        gainedItems.push(`Champion aléatoire : ${randomArenaChamp.name} (Arène)`);
      }

      const [randomArenaItemKey] = pickRandomDistinct(RANDOM_ITEM_POOL, 1);
      if (randomArenaItemKey) {
        nextInventory[randomArenaItemKey] = (nextInventory[randomArenaItemKey] || 0) + 1;
        gainedItems.push(`Objet aléatoire : ${ITEM_META[randomArenaItemKey].name} (Arène)`);
      }
    }

    const isAce = killedEnemies.length === 5;
    if (isAce) {
      nextInventory.masterBall += 1;
      gainedItems.push('Master Ball (ACE - 5 éliminations)');
      registerDexCapture(selectedChampId, true, isWin);
    } else {
      registerDexMatchResult(selectedChampId, isWin);
    }

    let capturedChamp = null;
    if (isCaptureEligible && activeCapturePool.length > 0) {
      let pickedId = null;

      if (!useCloak && selectedBall === 'masterBall' && nextInventory.masterBall > 0 && masterBallTargetId && activeCapturePool.includes(masterBallTargetId)) {
        nextInventory.masterBall -= 1;
        pickedId = masterBallTargetId;
      } else if (!useCloak && selectedBall === 'superBall' && nextInventory.superBall > 0 && superBallTargetId && activeCapturePool.includes(superBallTargetId)) {
        nextInventory.superBall -= 1;
        if (Math.random() < 0.6) {
          pickedId = superBallTargetId;
        } else {
          const others = activeCapturePool.filter((id) => id !== superBallTargetId);
          pickedId = others.length > 0 ? others[Math.floor(Math.random() * others.length)] : superBallTargetId;
        }
      } else {
        pickedId = activeCapturePool[Math.floor(Math.random() * activeCapturePool.length)];
      }

      if (pickedId) {
        capturedChamp = findChampionById(pickedId);
        updatedRoster = [...updatedRoster, { id: pickedId, lives: 1, wins: 0, captured: true }];
        registerDexCapture(pickedId);
      }
    }

    if (nextGameNumber % 5 === 0) {
      nextInventory.trade2for1 += 1;
      gainedItems.push('Échange 2 pour 1 (Bonus tous les 5 rounds)');
    }

    const nextEggProgress =
      (nextInventory.prismaticEgg || 0) > 0 ? Math.min(5, (runState.eggProgress || 0) + 1) : runState.eggProgress || 0;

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
      arenaBonusChamp,
      gainedItems,
      unlocked3WinRewards
    };

    setRunState((prev) => ({
      ...prev,
      roster: updatedRoster,
      inventory: nextInventory,
      eggProgress: nextEggProgress,
      consecutiveWins: nextConsecutiveWins,
      consecutiveLosses: nextConsecutiveLosses,
      games: [summary, ...games],
      lp: nextLp,
      rankIndex: nextRankIndex
    }));

    setKilledEnemies([]);
    setSelectedBall('none');
    setUseAegis(false);
    setUseCloak(false);
    setStolenAllyChampId('');

    onFinishGame(summary);
  };

  return (
    <form onSubmit={handleSubmitGame} className="max-w-3xl mx-auto bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6">
      <div className="flex flex-wrap justify-between items-center gap-2 border-b border-slate-800 pb-3">
        <h2 className="text-lg font-black text-slate-100 uppercase">Valider Game #{nextGameNumber}</h2>
        <span className="text-xs font-bold text-amber-400 bg-amber-950/60 border border-amber-500/40 px-3 py-1 rounded-xl">
          {getRoundLabel(nextRoundType)}
        </span>
      </div>

      {formError && (
        <div className="bg-red-950/80 border border-red-500/60 text-red-200 text-xs font-bold p-3 rounded-xl flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
          <span>{formError}</span>
        </div>
      )}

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
                onClick={() => {
                  setSelectedChampId(c.id);
                  setFormError('');
                }}
                className={`p-2 rounded-2xl border text-center flex flex-col items-center gap-1.5 transition-all ${
                  isSelected
                    ? 'border-purple-400 bg-purple-950/80 ring-2 ring-purple-500/50'
                    : 'border-slate-800 bg-slate-950 hover:border-slate-700'
                }`}
              >
                <ChampionPortrait champion={meta} sizeClass="w-10 h-10" textClass="text-xl" />
                <span className="text-[11px] font-bold truncate w-full text-slate-100">{meta.name}</span>
                <span className={`text-[9px] font-bold ${diso.isDisobedient ? 'text-red-400 font-black' : 'text-slate-400'}`}>
                  {diso.isDisobedient ? 'DÉSOBÉIT (5/10)' : `${diso.count}/10 récentes`}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-xs font-bold uppercase text-slate-300">2. Résultat de la Partie</label>
        <div className="flex gap-4">
          <button
            type="button"
            onClick={() => setResult('win')}
            className={`flex-1 py-3.5 rounded-2xl font-black text-xs uppercase border transition-all ${
              result === 'win'
                ? 'bg-emerald-950/80 border-emerald-400 text-emerald-300 shadow-lg'
                : 'bg-slate-950 border-slate-800 text-slate-400'
            }`}
          >
            Victoire {isStreakBonusEligible ? '(+20 LP Bonus Série !)' : ''}
          </button>
          <button
            type="button"
            onClick={() => {
              setResult('loss');
              setUseAegis(false);
            }}
            className={`flex-1 py-3.5 rounded-2xl font-black text-xs uppercase border transition-all ${
              result === 'loss'
                ? 'bg-red-950/80 border-red-400 text-red-300 shadow-lg'
                : 'bg-slate-950 border-slate-800 text-slate-400'
            }`}
          >
            Défaite
          </button>
        </div>
      </div>

      <div className="space-y-3 bg-slate-950 p-4 rounded-2xl border border-slate-800">
        <div className="flex justify-between items-center">
          <label className="text-xs font-bold uppercase text-slate-300 flex items-center gap-2">
            <Skull className="w-4 h-4 text-red-400" /> 3. Ennemis Tués dans la Game ({killedEnemies.length}/5)
          </label>
          {killedEnemies.length === 5 && (
            <span className="text-[10px] font-black text-cyan-300 bg-cyan-950 border border-cyan-500/40 px-2.5 py-0.5 rounded-full">
              👑 ACE RÉALISÉ ! (+1 Master Ball)
            </span>
          )}
        </div>

        {killedEnemies.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {killedEnemies.map((id) => {
              const meta = findChampionById(id);
              return (
                <span
                  key={id}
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
                placeholder="Rechercher un champion tué (nom ou rôle)..."
                value={enemySearch}
                onChange={(e) => setEnemySearch(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-purple-500"
              />
            </div>

            <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto">
              {filteredEnemiesSearch.map((champ) => (
                <button
                  key={champ.id}
                  type="button"
                  onClick={() => handleAddKilledEnemy(champ.id)}
                  className="bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-purple-500 text-slate-300 text-xs px-2.5 py-1 rounded-xl flex items-center gap-1.5"
                >
                  <ChampionPortrait champion={champ} sizeClass="w-5 h-5" textClass="text-xs" />
                  <span>{champ.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="space-y-3 bg-slate-950 p-4 rounded-2xl border border-slate-800">
        <label className="text-xs font-bold uppercase text-slate-300 flex items-center gap-2">
          <Package className="w-4 h-4 text-purple-400" /> 4. Objets &amp; Pokéballs à utiliser
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          {result === 'win' && (
            <div
              className={`p-3 rounded-xl border flex items-center justify-between ${
                useAegis ? 'border-cyan-500 bg-cyan-950/40' : 'border-slate-800 bg-slate-900'
              }`}
            >
              <div>
                <span className="font-bold text-cyan-300 block">🛡️ Égide of Valor ({inventory.aegisOfValor || 0})</span>
                <span className="text-[10px] text-slate-400">Double les LP de base (+40 LP)</span>
              </div>
              <input
                type="checkbox"
                disabled={(inventory.aegisOfValor || 0) <= 0}
                checked={useAegis}
                onChange={(e) => setUseAegis(e.target.checked)}
                className="w-4 h-4 accent-cyan-500"
              />
            </div>
          )}

          {isCaptureEligible && (
            <div
              className={`p-3 rounded-xl border flex items-center justify-between ${
                useCloak ? 'border-amber-500 bg-amber-950/40' : 'border-slate-800 bg-slate-900'
              }`}
            >
              <div>
                <span className="font-bold text-amber-300 block">🧥 Cape d&apos;Agilité ({inventory.agilityCloak || 0})</span>
                <span className="text-[10px] text-slate-400">Vole 1 champion allié dans le pool (bloque les Balls)</span>
              </div>
              <input
                type="checkbox"
                disabled={(inventory.agilityCloak || 0) <= 0}
                checked={useCloak}
                onChange={(e) => {
                  setUseCloak(e.target.checked);
                  if (e.target.checked) setSelectedBall('none');
                }}
                className="w-4 h-4 accent-amber-500"
              />
            </div>
          )}
        </div>

        {useCloak && isCaptureEligible && (
          <div className="pt-1 flex flex-wrap items-center gap-2 text-xs">
            <span className="text-amber-300 font-bold">Champion volé à un allié :</span>
            <select
              value={stolenAllyChampId}
              onChange={(e) => setStolenAllyChampId(e.target.value)}
              className="bg-slate-900 border border-amber-500/40 rounded-xl px-3 py-1.5 text-xs text-slate-100"
            >
              <option value="">Choisir un champion...</option>
              {allyCandidatePool.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.role})
                </option>
              ))}
            </select>
          </div>
        )}

        {isCaptureEligible && !useCloak && activeCapturePool.length > 0 && (
          <div className="space-y-2 border-t border-slate-900 pt-3">
            <span className="text-[11px] font-bold text-slate-400 uppercase">Pokéball en Round Capture :</span>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setSelectedBall('none')}
                className={`py-2 rounded-xl text-xs font-bold border ${
                  selectedBall === 'none'
                    ? 'border-purple-400 bg-purple-950/60 text-purple-300'
                    : 'border-slate-800 bg-slate-900 text-slate-400'
                }`}
              >
                Aucune Ball
              </button>
              <button
                type="button"
                disabled={(inventory.superBall || 0) <= 0}
                onClick={() => setSelectedBall('superBall')}
                className={`py-2 rounded-xl text-xs font-bold border ${
                  selectedBall === 'superBall'
                    ? 'border-blue-400 bg-blue-950/60 text-blue-300'
                    : 'border-slate-800 bg-slate-900 text-slate-400 disabled:opacity-40'
                }`}
              >
                🔵🔴 Super Ball ({inventory.superBall || 0})
              </button>
              <button
                type="button"
                disabled={(inventory.masterBall || 0) <= 0}
                onClick={() => setSelectedBall('masterBall')}
                className={`py-2 rounded-xl text-xs font-bold border ${
                  selectedBall === 'masterBall'
                    ? 'border-purple-400 bg-purple-950/60 text-purple-300'
                    : 'border-slate-800 bg-slate-900 text-slate-400 disabled:opacity-40'
                }`}
              >
                🟣🟣 Master Ball ({inventory.masterBall || 0})
              </button>
            </div>

            {selectedBall === 'superBall' && (
              <div className="flex items-center gap-2 pt-1">
                <span className="text-xs text-slate-300">Cible Super Ball (60%) :</span>
                <select
                  value={superBallTargetId}
                  onChange={(e) => setSuperBallTargetId(e.target.value)}
                  className="bg-slate-900 border border-slate-800 rounded-xl px-3 py-1 text-xs text-slate-200"
                >
                  {activeCapturePool.map((id) => (
                    <option key={id} value={id}>
                      {findChampionById(id).name}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {selectedBall === 'masterBall' && (
              <div className="flex items-center gap-2 pt-1">
                <span className="text-xs text-slate-300">Cible Master Ball (100%) :</span>
                <select
                  value={masterBallTargetId}
                  onChange={(e) => setMasterBallTargetId(e.target.value)}
                  className="bg-slate-900 border border-slate-800 rounded-xl px-3 py-1 text-xs text-slate-200"
                >
                  {activeCapturePool.map((id) => (
                    <option key={id} value={id}>
                      {findChampionById(id).name}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        )}
      </div>

      {isCaptureEligible && captureOdds.length > 0 && (
        <div className="bg-purple-950/40 border border-purple-500/40 p-4 rounded-2xl space-y-2">
          <label className="text-xs font-bold uppercase text-purple-300 flex items-center gap-2">
            <Target className="w-4 h-4 text-purple-400" /> Probabilités de Capture :
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {captureOdds.map((item) => (
              <div
                key={item.id}
                className="bg-slate-950 border border-slate-800 p-2.5 rounded-xl flex items-center justify-between text-xs"
              >
                <span className="font-bold text-slate-200">
                  {item.icon} {item.name}
                </span>
                <span className="font-black text-amber-400">{item.pct}%</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <button
        type="submit"
        className="w-full py-4 bg-purple-600 hover:bg-purple-500 text-white font-black text-xs uppercase rounded-2xl shadow-xl transition-all"
      >
        Valider et résoudre le match
      </button>
    </form>
  );
}

// ==========================================
// ONGLET ROSTER & TIMELINE
// ==========================================
function RosterTab({ runState, setRunState, getDisobedienceInfo, registerDexCapture }) {
  const { roster, bench, games } = runState;
  const aliveRoster = roster.filter((c) => c.lives > 0);
  const deadRoster = roster.filter((c) => c.lives <= 0);
  const currentRound = games.length + 1;

  const moveToBench = (champId) => {
    const target = roster.find((c) => c.id === champId && c.lives > 0);
    if (!target) return;
    setRunState((prev) => ({
      ...prev,
      roster: prev.roster.filter((c) => c.id !== champId),
      bench: [...prev.bench, { ...target, lives: Math.max(1, target.lives) }]
    }));
  };

  const promoteFromBench = (champId) => {
    const aliveCount = roster.filter((c) => c.lives > 0).length;
    if (aliveCount >= 6) return;
    const target = bench.find((c) => c.id === champId);
    if (!target) return;
    setRunState((prev) => ({
      ...prev,
      bench: prev.bench.filter((c) => c.id !== champId),
      roster: [...prev.roster, { ...target, lives: Math.max(1, target.lives) }],
      eggProgress: prev.eggProgress
    }));
    registerDexCapture(champId);
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
        <div className="flex justify-between items-center mb-3">
          <span className="text-xs font-black uppercase text-purple-300">Évolution des Rounds</span>
          <span className="text-xs font-bold text-slate-400">Round actuel : #{currentRound}</span>
        </div>
        <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5">
          {Array.from({ length: 10 }, (_, idx) => {
            const rNum = currentRound + idx;
            const isCapture = rNum === 1 || rNum === 2 || rNum % 3 === 0;
            const isMilestone5 = rNum % 5 === 0;
            return (
              <div
                key={rNum}
                className={`p-2 rounded-xl border text-center text-[10px] font-bold ${
                  idx === 0
                    ? 'border-amber-400 bg-amber-950/50 text-amber-200'
                    : isCapture
                    ? 'border-purple-500/50 bg-purple-950/30 text-purple-300'
                    : 'border-slate-800 bg-slate-950 text-slate-400'
                }`}
              >
                <div>R#{rNum}</div>
                <div className="text-[9px] mt-0.5">
                  {isCapture ? '🎯 Cap' : '⚔️'} {isMilestone5 ? '🔀' : ''}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <h2 className="text-sm font-black uppercase text-slate-200">
            Roster Actif ({aliveRoster.length}/6 vivants)
          </h2>
        </div>

        {aliveRoster.length === 0 ? (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center text-xs text-slate-400">
            Aucun champion vivant dans le roster actif.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {aliveRoster.map((c) => {
              const meta = findChampionById(c.id);
              const diso = getDisobedienceInfo(c.id);
              const winCycle = (c.wins || 0) % 3;

              return (
                <div
                  key={c.id}
                  className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <ChampionPortrait champion={meta} sizeClass="w-12 h-12" textClass="text-2xl" />
                    <div className="min-w-0">
                      <div className="font-black text-sm text-slate-100 truncate">{meta.name}</div>
                      <div className="text-[11px] text-slate-400">{meta.role}</div>
                      <div className="flex flex-wrap gap-1.5 mt-1 text-[10px] font-bold">
                        <span className="text-emerald-400">{winCycle}/3 victoires</span>
                        <span className={diso.isDisobedient ? 'text-red-400' : 'text-slate-400'}>
                          • {diso.count}/10 récentes
                        </span>
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => moveToBench(c.id)}
                    className="px-2.5 py-1.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-700 text-[10px] font-bold text-slate-300 shrink-0"
                  >
                    Banc
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {bench.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-xs font-black uppercase text-slate-400">Banc de Réserve ({bench.length})</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {bench.map((c) => {
              const meta = findChampionById(c.id);
              const canPromote = aliveRoster.length < 6;
              return (
                <div
                  key={c.id}
                  className="bg-slate-900/70 border border-slate-800 rounded-2xl p-3 flex items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <ChampionPortrait champion={meta} sizeClass="w-10 h-10" textClass="text-lg" />
                    <div className="truncate">
                      <div className="text-xs font-bold text-slate-200 truncate">{meta.name}</div>
                      <div className="text-[10px] text-slate-400">{meta.role}</div>
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={!canPromote}
                    onClick={() => promoteFromBench(c.id)}
                    className="px-2.5 py-1.5 rounded-xl bg-purple-950/70 border border-purple-500/40 text-[10px] font-bold text-purple-200 disabled:opacity-40"
                  >
                    Activer
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {deadRoster.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-xs font-black uppercase text-red-400/80">Champions K.O. ({deadRoster.length})</h3>
          <div className="flex flex-wrap gap-2">
            {deadRoster.map((c) => {
              const meta = findChampionById(c.id);
              return (
                <div
                  key={c.id}
                  className="bg-red-950/25 border border-red-900/50 rounded-xl px-3 py-1.5 flex items-center gap-2 text-xs text-red-200/80"
                >
                  <span>💀</span>
                  <span>{meta.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

// ==========================================
// ONGLET INVENTAIRE & CONSOMMABLES
// ==========================================
function InventoryTab({ runState, setRunState, deadChampIdsSet, registerDexCapture }) {
  const { inventory, consecutiveLosses, isRunActive, roster, bench, eggProgress } = runState;
  const antoine = getAntoineBackpackStatus(consecutiveLosses, isRunActive);

  const [rerollTargetId, setRerollTargetId] = useState('');
  const [tradeSelection, setTradeSelection] = useState([]);
  const [fragmentChoicePool, setFragmentChoicePool] = useState([]);
  const [eggChoicePool, setEggChoicePool] = useState([]);
  const [neekoChampId, setNeekoChampId] = useState('');
  const [actionMsg, setActionMsg] = useState('');

  const aliveRoster = roster.filter((c) => c.lives > 0);
  const ownedItems = useMemo(
    () => Object.values(ITEM_META).filter((item) => (inventory[item.key] || 0) > 0),
    [inventory]
  );

  const excludedPoolIds = useMemo(() => {
    const set = new Set(deadChampIdsSet);
    roster.forEach((c) => set.add(c.id));
    bench.forEach((c) => set.add(c.id));
    return set;
  }, [deadChampIdsSet, roster, bench]);

  const handleUseRappel = (deadId) => {
    if ((inventory.rappel || 0) <= 0) return;
    setRunState((prev) => ({
      ...prev,
      inventory: { ...prev.inventory, rappel: Math.max(0, prev.inventory.rappel - 1) },
      roster: prev.roster.map((c) => (c.id === deadId ? { ...c, lives: 1 } : c))
    }));
    setActionMsg(`💚 Rappel utilisé : ${findChampionById(deadId).name} est de retour dans le roster !`);
  };

  const handleUseReroll = () => {
    if ((inventory.reroll || 0) <= 0 || !rerollTargetId) return;
    const [replacement] = pickRandomDistinct(ALL_CHAMPIONS, 1, excludedPoolIds);
    if (!replacement) return;

    setRunState((prev) => ({
      ...prev,
      inventory: { ...prev.inventory, reroll: Math.max(0, prev.inventory.reroll - 1) },
      roster: prev.roster.map((c) =>
        c.id === rerollTargetId ? { id: replacement.id, lives: 1, wins: 0, captured: true } : c
      )
    }));
    registerDexCapture(replacement.id);
    setRerollTargetId('');
    setActionMsg(`🔂 Reroll 1 pour 1 : ${replacement.name} rejoint ton roster !`);
  };

  const toggleTradeChamp = (champId) => {
    setTradeSelection((prev) => {
      if (prev.includes(champId)) return prev.filter((id) => id !== champId);
      if (prev.length >= 2) return prev;
      return [...prev, champId];
    });
  };

  const handleConfirmTrade2for1 = () => {
    if ((inventory.trade2for1 || 0) <= 0 || tradeSelection.length !== 2) return;
    const [replacement] = pickRandomDistinct(ALL_CHAMPIONS, 1, excludedPoolIds);
    if (!replacement) return;

    const sacSet = new Set(tradeSelection);
    setRunState((prev) => ({
      ...prev,
      inventory: { ...prev.inventory, trade2for1: Math.max(0, prev.inventory.trade2for1 - 1) },
      roster: [
        ...prev.roster.filter((c) => !sacSet.has(c.id)),
        { id: replacement.id, lives: 1, wins: 0, captured: true }
      ]
    }));
    registerDexCapture(replacement.id);
    setTradeSelection([]);
    setActionMsg(`🔀 Échange 2 pour 1 réussi : ${replacement.name} invoqué !`);
  };

  const handleOpenFragmentChoice = () => {
    if ((inventory.champFragment || 0) < 3) return;
    const options = pickRandomDistinct(ALL_CHAMPIONS, 3, excludedPoolIds);
    setFragmentChoicePool(options);
  };

  const handlePickFragmentChampion = (champ) => {
    setRunState((prev) => ({
      ...prev,
      inventory: { ...prev.inventory, champFragment: Math.max(0, prev.inventory.champFragment - 3) },
      roster: [...prev.roster, { id: champ.id, lives: 1, wins: 0, captured: true }]
    }));
    registerDexCapture(champ.id);
    setFragmentChoicePool([]);
    setActionMsg(`🧩 3 Fragments consommés : ${champ.name} ajouté !`);
  };

  const handleHatchEggChoice = () => {
    if ((inventory.prismaticEgg || 0) <= 0 || eggProgress < 5) return;
    const options = pickRandomDistinct(ALL_CHAMPIONS, 3, excludedPoolIds);
    setEggChoicePool(options);
  };

  const handlePickEggChampion = (champ) => {
    const bonusItems = pickRandomDistinct(RANDOM_ITEM_POOL, 2);
    setRunState((prev) => {
      const nextInv = {
        ...prev.inventory,
        prismaticEgg: Math.max(0, prev.inventory.prismaticEgg - 1)
      };
      bonusItems.forEach((key) => {
        nextInv[key] = (nextInv[key] || 0) + 1;
      });
      return {
        ...prev,
        eggProgress: 0,
        inventory: nextInv,
        roster: [...prev.roster, { id: champ.id, lives: 1, wins: 0, captured: true }]
      };
    });
    registerDexCapture(champ.id);
    setEggChoicePool([]);
    setActionMsg(
      `🥚 Œuf Prismatique éclos : ${champ.name} + ${bonusItems.map((k) => ITEM_META[k].name).join(' & ')} !`
    );
  };

  const handleUseNeekoTail = () => {
    if ((inventory.neekoTail || 0) <= 0 || !neekoChampId) return;
    const target = findChampionById(neekoChampId);
    setRunState((prev) => ({
      ...prev,
      inventory: { ...prev.inventory, neekoTail: Math.max(0, prev.inventory.neekoTail - 1) },
      roster: [...prev.roster, { id: target.id, lives: 1, wins: 0, captured: true }]
    }));
    registerDexCapture(target.id);
    setNeekoChampId('');
    setActionMsg(`🦊 Queue de Neeko : ${target.name} ajouté à ton roster !`);
  };

  const deadRoster = roster.filter((c) => c.lives <= 0);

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
        <span className="text-[10px] font-bold text-amber-300/90 shrink-0">{antoine.statusTag}</span>
      </div>

      {ownedItems.length === 0 ? (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center text-xs text-slate-400">
          Aucun consommable obtenu pour l&apos;instant. Les objets apparaissent ici dès que tu en obtiens au moins 1.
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {deadRoster.length > 0 && (inventory.rappel || 0) > 0 && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-2">
            <div className="text-xs font-black uppercase text-emerald-300">💚 Utiliser un Rappel</div>
            <div className="flex flex-wrap gap-2">
              {deadRoster.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => handleUseRappel(c.id)}
                  className="px-3 py-1.5 rounded-xl bg-emerald-950/60 hover:bg-emerald-900 border border-emerald-500/40 text-xs font-bold text-emerald-200"
                >
                  Ressusciter {findChampionById(c.id).name}
                </button>
              ))}
            </div>
          </div>
        )}

        {(inventory.reroll || 0) > 0 && aliveRoster.length > 0 && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-2">
            <div className="text-xs font-black uppercase text-cyan-300">🔂 Reroll 1 pour 1</div>
            <div className="flex gap-2">
              <select
                value={rerollTargetId}
                onChange={(e) => setRerollTargetId(e.target.value)}
                className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200"
              >
                <option value="">Champion à reroll...</option>
                {aliveRoster.map((c) => (
                  <option key={c.id} value={c.id}>
                    {findChampionById(c.id).name}
                  </option>
                ))}
              </select>
              <button
                type="button"
                disabled={!rerollTargetId}
                onClick={handleUseReroll}
                className="px-3 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-black disabled:opacity-40"
              >
                Échanger
              </button>
            </div>
          </div>
        )}

        {(inventory.trade2for1 || 0) > 0 && aliveRoster.length >= 2 && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-2">
            <div className="text-xs font-black uppercase text-slate-200">
              🔀 Échange 2 pour 1 ({tradeSelection.length}/2 sélectionnés)
            </div>
            <div className="flex flex-wrap gap-1.5">
              {aliveRoster.map((c) => {
                const picked = tradeSelection.includes(c.id);
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => toggleTradeChamp(c.id)}
                    className={`px-2.5 py-1 rounded-xl text-xs font-bold border ${
                      picked
                        ? 'border-amber-400 bg-amber-950/60 text-amber-200'
                        : 'border-slate-800 bg-slate-950 text-slate-400'
                    }`}
                  >
                    {findChampionById(c.id).name}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              disabled={tradeSelection.length !== 2}
              onClick={handleConfirmTrade2for1}
              className="px-3 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-black disabled:opacity-40"
            >
              Sacrifier 2 pour 1 aléatoire
            </button>
          </div>
        )}

        {(inventory.champFragment || 0) >= 3 && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-2">
            <div className="text-xs font-black uppercase text-slate-200">
              🧩 Fusionner 3 Fragments ({inventory.champFragment} dispo)
            </div>
            {fragmentChoicePool.length === 0 ? (
              <button
                type="button"
                onClick={handleOpenFragmentChoice}
                className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white"
              >
                Révéler 3 champions
              </button>
            ) : (
              <div className="flex flex-wrap gap-2">
                {fragmentChoicePool.map((champ) => (
                  <button
                    key={champ.id}
                    type="button"
                    onClick={() => handlePickFragmentChampion(champ)}
                    className="px-3 py-1.5 rounded-xl bg-purple-950 border border-purple-400 text-xs font-bold text-purple-200"
                  >
                    {champ.icon} {champ.name}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {(inventory.prismaticEgg || 0) > 0 && (
          <div className="bg-slate-900 border border-purple-500/40 rounded-2xl p-4 space-y-2">
            <div className="text-xs font-black uppercase text-purple-300">
              🥚 Œuf Prismatique ({eggProgress}/5 rounds)
            </div>
            {eggProgress >= 5 && eggChoicePool.length === 0 && (
              <button
                type="button"
                onClick={handleHatchEggChoice}
                className="px-3 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-black"
              >
                Faire éclore l&apos;Œuf
              </button>
            )}
            {eggChoicePool.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {eggChoicePool.map((champ) => (
                  <button
                    key={champ.id}
                    type="button"
                    onClick={() => handlePickEggChampion(champ)}
                    className="px-3 py-1.5 rounded-xl bg-purple-950 border border-amber-400 text-xs font-bold text-amber-200"
                  >
                    {champ.icon} {champ.name}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {(inventory.neekoTail || 0) > 0 && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-2">
            <div className="text-xs font-black uppercase text-cyan-300">🦊 Queue de Neeko</div>
            <div className="flex gap-2">
              <select
                value={neekoChampId}
                onChange={(e) => setNeekoChampId(e.target.value)}
                className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200"
              >
                <option value="">Champion d&apos;un allié...</option>
                {ALL_CHAMPIONS.filter((c) => !excludedPoolIds.has(c.id)).map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
              <button
                type="button"
                disabled={!neekoChampId}
                onClick={handleUseNeekoTail}
                className="px-3 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-black disabled:opacity-40"
              >
                Copier
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ==========================================
// ONGLET BIBLIOTHÈQUE / INVOCATEUR DEX
// ==========================================
function DexTab({ dexState }) {
  const [search, setSearch] = useState('');
  const [selectedChampId, setSelectedChampId] = useState(null);

  const filteredChamps = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return ALL_CHAMPIONS;
    return ALL_CHAMPIONS.filter((c) => c.name.toLowerCase().includes(q) || c.role.toLowerCase().includes(q));
  }, [search]);

  const selectedEntry = selectedChampId
    ? {
        meta: findChampionById(selectedChampId),
        data: dexState.champions[selectedChampId] || { captures: 0, aceCount: 0, wins: 0, losses: 0 }
      }
    : null;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-900 border border-slate-800 p-4 rounded-2xl">
        <div>
          <h2 className="text-base font-black uppercase text-slate-100">Bibliothèque des Champions ({ALL_CHAMPIONS.length})</h2>
          <p className="text-xs text-slate-400">
            Bord doré = Capturé • Bord diamant = ACE • Étoile dorée = 5 captures ou plus
          </p>
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Filtrer un champion..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-8 pr-3 py-1.5 text-xs text-slate-200"
          />
        </div>
      </div>

      {selectedEntry && (
        <div className="bg-slate-900 border border-purple-500/50 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <ChampionPortrait champion={selectedEntry.meta} sizeClass="w-12 h-12" textClass="text-2xl" />
            <div>
              <div className="font-black text-base text-white">{selectedEntry.meta.name}</div>
              <div className="text-xs text-slate-400">{selectedEntry.meta.role}</div>
            </div>
          </div>
          <div className="flex flex-wrap gap-4 text-xs font-bold">
            <div>
              Captures : <span className="text-amber-400">{selectedEntry.data.captures || 0}</span>
            </div>
            <div>
              ACEs : <span className="text-cyan-400">{selectedEntry.data.aceCount || 0}</span>
            </div>
            <div>
              Rounds : <span className="text-emerald-400">{selectedEntry.data.wins || 0}V</span> /{' '}
              <span className="text-red-400">{selectedEntry.data.losses || 0}D</span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSelectedChampId(null)}
            className="text-xs text-slate-400 hover:text-white"
          >
            Fermer
          </button>
        </div>
      )}

      <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-8 lg:grid-cols-10 gap-2">
        {filteredChamps.map((champ) => {
          const entry = dexState.champions[champ.id] || { captures: 0, aceCount: 0, wins: 0, losses: 0 };
          const hasAce = (entry.aceCount || 0) > 0;
          const hasCapture = (entry.captures || 0) > 0;
          const hasStar = (entry.captures || 0) >= 5;

          const borderStyle = hasAce
            ? 'border-cyan-400 ring-2 ring-cyan-400/50 bg-cyan-950/25'
            : hasCapture
            ? 'border-amber-400 bg-amber-950/20'
            : 'border-slate-800 bg-slate-900/50 opacity-55 grayscale';

          return (
            <button
              key={champ.id}
              type="button"
              onClick={() => setSelectedChampId(champ.id)}
              className={`p-2 rounded-2xl border flex flex-col items-center gap-1 relative transition-all hover:opacity-100 hover:grayscale-0 ${borderStyle}`}
            >
              {hasStar && (
                <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400 absolute top-1.5 right-1.5" />
              )}
              <ChampionPortrait champion={champ} sizeClass="w-10 h-10" textClass="text-lg" />
              <span className="text-[10px] font-bold text-slate-200 truncate w-full text-center">
                {champ.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ==========================================
// ONGLET SUCCÈS COMPLET
// ==========================================
function AchievementsTab({ dexState }) {
  const capturedCount = Object.values(dexState.champions).filter((c) => (c.captures || 0) > 0).length;
  const aceCount = Object.values(dexState.champions).filter((c) => (c.aceCount || 0) > 0).length;
  const totalRuns = dexState.stats?.totalRuns || 0;
  const totalWins = dexState.stats?.totalWins || 0;
  const maxRound = dexState.stats?.maxRoundReached || 0;

  const milestones = [
    { title: '10 Champions Capturés', desc: 'Capturer 10 champions différents', current: capturedCount, target: 10 },
    { title: '25 Champions Capturés', desc: 'Capturer 25 champions différents', current: capturedCount, target: 25 },
    { title: '50 Champions Capturés', desc: 'Capturer 50 champions différents', current: capturedCount, target: 50 },
    { title: '100 Champions Capturés', desc: 'Capturer 100 champions différents', current: capturedCount, target: 100 },
    { title: '151 Champions Capturés', desc: 'Capturer 151 champions différents', current: capturedCount, target: 151 },
    { title: 'Tous les Champions Capturés', desc: 'Capturer l’intégralité des champions', current: capturedCount, target: ALL_CHAMPIONS.length },

    { title: '5 Champions ACE', desc: 'Réaliser l’ACE avec 5 champions différents', current: aceCount, target: 5 },
    { title: '10 Champions ACE', desc: 'Réaliser l’ACE avec 10 champions différents', current: aceCount, target: 10 },
    { title: '15 Champions ACE', desc: 'Réaliser l’ACE avec 15 champions différents', current: aceCount, target: 15 },
    { title: '25 Champions ACE', desc: 'Réaliser l’ACE avec 25 champions différents', current: aceCount, target: 25 },
    { title: '35 Champions ACE', desc: 'Réaliser l’ACE avec 35 champions différents', current: aceCount, target: 35 },
    { title: '50 Champions ACE', desc: 'Réaliser l’ACE avec 50 champions différents', current: aceCount, target: 50 },
    { title: '75 Champions ACE', desc: 'Réaliser l’ACE avec 75 champions différents', current: aceCount, target: 75 },
    { title: '100 Champions ACE', desc: 'Réaliser l’ACE avec 100 champions différents', current: aceCount, target: 100 },
    { title: '125 Champions ACE', desc: 'Réaliser l’ACE avec 125 champions différents', current: aceCount, target: 125 },
    { title: '151 Champions ACE', desc: 'Réaliser l’ACE avec 151 champions différents', current: aceCount, target: 151 },

    { title: '5 Runs Réalisées', desc: 'Compléter ou lancer 5 runs', current: totalRuns, target: 5 },
    { title: '10 Runs Réalisées', desc: 'Compléter ou lancer 10 runs', current: totalRuns, target: 10 },
    { title: '15 Runs Réalisées', desc: 'Compléter ou lancer 15 runs', current: totalRuns, target: 15 },
    { title: '20 Runs Réalisées', desc: 'Compléter ou lancer 20 runs', current: totalRuns, target: 20 },
    { title: '30 Runs Réalisées', desc: 'Compléter ou lancer 30 runs', current: totalRuns, target: 30 },
    { title: '40 Runs Réalisées', desc: 'Compléter ou lancer 40 runs', current: totalRuns, target: 40 },
    { title: '50 Runs Réalisées', desc: 'Compléter ou lancer 50 runs', current: totalRuns, target: 50 },

    { title: '5 Rounds Gagnés', desc: 'Remporter 5 parties', current: totalWins, target: 5 },
    { title: '10 Rounds Gagnés', desc: 'Remporter 10 parties', current: totalWins, target: 10 },
    { title: '15 Rounds Gagnés', desc: 'Remporter 15 parties', current: totalWins, target: 15 },
    { title: '25 Rounds Gagnés', desc: 'Remporter 25 parties', current: totalWins, target: 25 },
    { title: '35 Rounds Gagnés', desc: 'Remporter 35 parties', current: totalWins, target: 35 },
    { title: '50 Rounds Gagnés', desc: 'Remporter 50 parties', current: totalWins, target: 50 },
    { title: '75 Rounds Gagnés', desc: 'Remporter 75 parties', current: totalWins, target: 75 },
    { title: '100 Rounds Gagnés', desc: 'Remporter 100 parties', current: totalWins, target: 100 },

    { title: 'Round 5 Atteint', desc: 'Aller jusqu’au round 5 dans une run', current: maxRound, target: 5 },
    { title: 'Round 10 Atteint', desc: 'Aller jusqu’au round 10 dans une run', current: maxRound, target: 10 },
    { title: 'Round 15 Atteint', desc: 'Aller jusqu’au round 15 dans une run', current: maxRound, target: 15 },
    { title: 'Round 20 Atteint', desc: 'Aller jusqu’au round 20 dans une run', current: maxRound, target: 20 },
    { title: 'Round 25 Atteint', desc: 'Aller jusqu’au round 25 dans une run', current: maxRound, target: 25 },
    { title: 'Round 30 Atteint', desc: 'Aller jusqu’au round 30 dans une run', current: maxRound, target: 30 }
  ];

  const unlockedCount = milestones.filter((m) => m.current >= m.target).length;
  const pct = Math.round((unlockedCount / milestones.length) * 100);

  return (
    <div className="space-y-6">
      <div className="bg-slate-900 border border-purple-500/40 rounded-3xl p-6 space-y-3">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-black uppercase text-purple-300">Complétude des Succès</h2>
          <span className="text-xl font-black text-amber-400">
            {pct}% ({unlockedCount}/{milestones.length})
          </span>
        </div>
        <div className="w-full h-3.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
          <div
            className="h-full bg-gradient-to-r from-purple-500 via-indigo-500 to-amber-400 transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {milestones.map((m, idx) => {
          const done = m.current >= m.target;
          return (
            <div
              key={idx}
              className={`p-4 rounded-2xl border flex items-center justify-between gap-3 ${
                done
                  ? 'border-amber-400/70 bg-amber-950/25'
                  : 'border-slate-800 bg-slate-900/60 opacity-75'
              }`}
            >
              <div className="space-y-0.5">
                <div className="text-xs font-black text-slate-100">{m.title}</div>
                <div className="text-[11px] text-slate-400">{m.desc}</div>
                <div className="text-[11px] font-bold text-amber-400 pt-1">
                  {Math.min(m.current, m.target)} / {m.target}
                </div>
              </div>
              <span className="text-2xl">{done ? '🏆' : '🔒'}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ==========================================
// ONGLETS HISTORIQUE, RANG & RÈGLES
// ==========================================
function HistoryTab({ games, getRoundLabel }) {
  return (
    <div className="space-y-3">
      <h2 className="text-base font-black uppercase text-slate-100">Historique des Parties</h2>
      {games.length === 0 ? (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center text-xs text-slate-400">
          Aucune partie enregistrée sur cette run.
        </div>
      ) : (
        games.map((g) => (
          <div
            key={g.gameNumber}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-wrap justify-between items-center gap-3 text-xs"
          >
            <div>
              <div className="font-black text-amber-400">
                Game #{g.gameNumber} — {g.championIcon} {g.championName}
              </div>
              <div className="text-[11px] text-slate-400">{getRoundLabel(g.roundType)}</div>
              {g.capturedChamp && (
                <div className="text-[11px] text-emerald-300 font-bold mt-0.5">
                  Capturé : {g.capturedChamp.name}
                </div>
              )}
            </div>
            <div className="text-right">
              <div className={`font-black text-sm ${g.isWin ? 'text-emerald-400' : 'text-red-400'}`}>
                {g.lpDelta > 0 ? `+${g.lpDelta} LP` : `${g.lpDelta} LP`}
              </div>
              {g.streakBonus > 0 && (
                <div className="text-[10px] text-amber-300 font-bold">🔥 Série +{g.streakBonus} LP</div>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
}

function RankTab({ rankIndex, lp, isArenaMode }) {
  const rank = RANKS[rankIndex] || RANKS[0];
  return (
    <div className="max-w-xl mx-auto bg-slate-900 border border-slate-800 rounded-3xl p-6 text-center space-y-4">
      <div className="text-5xl">{rank.badge}</div>
      <h2 className="text-2xl font-black uppercase text-amber-300">{rank.name}</h2>
      <div className="text-lg font-bold text-slate-100">{lp} / 100 LP</div>
      <div className="w-full h-3 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
        <div
          className="h-full bg-gradient-to-r from-purple-500 to-amber-400"
          style={{ width: `${Math.min(100, Math.max(0, lp))}%` }}
        />
      </div>
      {isArenaMode && (
        <div className="bg-amber-950/70 border border-amber-500/50 rounded-2xl p-3 text-xs font-bold text-amber-200">
          🔥 Round d&apos;Arène actif : Victoire = Promotion, Défaite = -25 LP.
        </div>
      )}
    </div>
  );
}

function RulesTab() {
  return (
    <div className="max-w-3xl mx-auto bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 text-xs text-slate-300 leading-relaxed">
      <h2 className="text-lg font-black uppercase text-amber-300">Règles de NexusLocke</h2>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Mort définitive :</strong> un champion perdu en défaite passe à 0 vie et ne peut plus être capturé (sauf résurrection via Rappel).</li>
        <li><strong>Désobéissance :</strong> un champion joué 5 fois ou plus sur les 10 dernières parties est bloqué pour la validation.</li>
        <li><strong>Rounds Capture &amp; Arène :</strong> captures sur les games 1, 2 puis toutes les 3 games (cumulables avec l’Arène à 100 LP).</li>
        <li><strong>LP &amp; Série :</strong> +20 LP par victoire (+40 LP avec Égide of Valor), +20 LP bonus dès la 3e victoire consécutive, 0 LP en défaite normale, -25 LP en défaite d’Arène.</li>
        <li><strong>Super Ball &amp; Master Ball :</strong> Super Ball = 60% sur la cible choisie ; Master Ball = 100% (offerte sur un ACE de 5 kills).</li>
        <li><strong>Tous les 5 rounds :</strong> gain d’un consommable Échange 2 pour 1. Antoine reste en permanence dans le sac.</li>
      </ul>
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

  const [runState, setRunState] = useState(() => loadProfileRunState(activePlayer));
  const [dexState, setDexState] = useState(() => loadProfileDex(activePlayer));
  const [activeTab, setActiveTab] = useState('game');

  const [modalSummary, setModalSummary] = useState(null);
  const [runEndRecap, setRunEndRecap] = useState(null);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  useEffect(() => {
    if (!activePlayer) return;
    writeStorageItem(ACTIVE_PROFILE_KEY, activePlayer);
    setRunState(loadProfileRunState(activePlayer));
    setDexState(loadProfileDex(activePlayer));
    setConfirmResetOpen(false);
    setModalSummary(null);
    setRunEndRecap(null);
  }, [activePlayer]);

  useEffect(() => {
    if (!activePlayer) return;
    saveProfileRunState(activePlayer, runState);
  }, [activePlayer, runState]);

  useEffect(() => {
    if (!activePlayer) return;
    saveProfileDex(activePlayer, dexState);
  }, [activePlayer, dexState]);

  const registerDexCapture = useCallback((champId, isAce = false, winFlag = null) => {
    setDexState((prev) => {
      const current = prev.champions[champId] || { captures: 0, aceCount: 0, wins: 0, losses: 0 };
      return {
        ...prev,
        champions: {
          ...prev.champions,
          [champId]: {
            captures: (current.captures || 0) + 1,
            aceCount: (current.aceCount || 0) + (isAce ? 1 : 0),
            wins: (current.wins || 0) + (winFlag === true ? 1 : 0),
            losses: (current.losses || 0) + (winFlag === false ? 1 : 0)
          }
        }
      };
    });
  }, []);

  const registerDexMatchResult = useCallback((champId, isWin) => {
    setDexState((prev) => {
      const current = prev.champions[champId] || { captures: 0, aceCount: 0, wins: 0, losses: 0 };
      const nextRound = prev.stats.maxRoundReached;
      return {
        ...prev,
        champions: {
          ...prev.champions,
          [champId]: {
            ...current,
            wins: (current.wins || 0) + (isWin ? 1 : 0),
            losses: (current.losses || 0) + (!isWin ? 1 : 0)
          }
        },
        stats: {
          ...prev.stats,
          totalWins: (prev.stats.totalWins || 0) + (isWin ? 1 : 0),
          maxRoundReached: nextRound
        }
      };
    });
  }, []);

  useEffect(() => {
    const currentRound = runState.games.length + 1;
    setDexState((prev) => {
      if ((prev.stats?.maxRoundReached || 0) >= currentRound) return prev;
      return {
        ...prev,
        stats: {
          ...prev.stats,
          maxRoundReached: currentRound
        }
      };
    });
  }, [runState.games.length]);

  const deadChampIdsSet = useMemo(() => {
    return new Set(runState.roster.filter((c) => c.lives <= 0).map((c) => c.id));
  }, [runState.roster]);

  const aliveChampionsCount = useMemo(
    () => runState.roster.filter((c) => c.lives > 0).length,
    [runState.roster]
  );

  const nextGameNumber = runState.games.length + 1;
  const isArenaMode = runState.lp >= 100;
  const isCaptureRound = nextGameNumber === 1 || nextGameNumber === 2 || nextGameNumber % 3 === 0;
  const nextRoundType =
    isArenaMode && isCaptureRound ? 'arena_capture' : isArenaMode ? 'arena' : isCaptureRound ? 'capture' : 'normal';

  const getRoundLabel = useCallback((roundType) => {
    if (roundType === 'arena_capture') return '🔥👑 Round Arène + Capture';
    if (roundType === 'arena') return '👑 Round Arène (Promotion)';
    if (roundType === 'capture') return '🎯 Round Capture';
    return '⚔️ Round Standard';
  }, []);

  const getDisobedienceInfo = useCallback(
    (champId) => {
      const recentGames = runState.games.slice(0, 10);
      const count = recentGames.filter((g) => g.championId === champId).length;
      return { count, isDisobedient: count >= 5 };
    },
    [runState.games]
  );

  const handleDrawStarters = () => {
    const drawn = pickRandomDistinct(ALL_CHAMPIONS, 3, deadChampIdsSet);
    setRunState((prev) => ({
      ...prev,
      starterPool: drawn.map((c) => c.id)
    }));
  };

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
    setActiveTab('game');
  };

  const executeResetRun = () => {
    const recap = {
      player: activePlayer,
      gamesPlayed: runState.games.length,
      rankName: RANKS[runState.rankIndex]?.name || 'Fer',
      lp: runState.lp,
      deadCount: deadChampIdsSet.size
    };
    setDexState((prev) => ({
      ...prev,
      stats: {
        ...prev.stats,
        totalRuns: (prev.stats?.totalRuns || 0) + 1
      }
    }));
    setRunEndRecap(recap);
    setRunState(createEmptyRunState());
    setConfirmResetOpen(false);
    setToastMsg('Run réinitialisée et enregistrée dans tes statistiques.');
  };

  const handleCopyDiscordRecap = () => {
    const rank = RANKS[runState.rankIndex] || RANKS[0];
    const aliveNames =
      runState.roster
        .filter((c) => c.lives > 0)
        .map((c) => findChampionById(c.id).name)
        .join(', ') || 'Aucun';
    const text = `**NexusLocke — ${activePlayer}**\nRang : ${rank.badge} ${rank.name} (${runState.lp} LP)\nGames : ${runState.games.length} | Roster vivant : ${aliveNames} | K.O. : ${deadChampIdsSet.size}`;
    try {
      navigator.clipboard?.writeText(text);
      setToastMsg('Récapitulatif Discord copié dans le presse-papiers !');
    } catch {
      setToastMsg(text);
    }
  };

  if (!activePlayer) {
    return (
      <div className="min-h-screen bg-[#090d16] text-slate-100 flex flex-col items-center justify-center p-6">
        <div className="max-w-4xl w-full bg-slate-900/90 border border-slate-800 rounded-3xl p-8 space-y-6 shadow-2xl text-center">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/80 border border-purple-500/40 text-purple-300 text-xs font-black uppercase">
              <Sparkles className="w-3.5 h-3.5" /> NexusLocke • Synchronisation Cloud &amp; Classement
            </div>
            <h1 className="text-3xl font-black tracking-tight text-white">Choisis ton Pseudo</h1>
            <p className="text-xs text-slate-400">
              La progression de chaque joueur est synchronisée en direct avec le groupe.
            </p>
          </div>

          {/* TABLEAU DE CLASSEMENT GÉNÉRAL / LEADERBOARD */}
          <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 text-left space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-xs font-black uppercase text-amber-400 flex items-center gap-1.5">
                🏆 Classement Général des Invocateurs
              </span>
              <span className="text-[10px] text-slate-400 font-bold">Synchronisé Cloud ⚡</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {PLAYER_PROFILES.map((name) => {
                const pRun = loadProfileRunState(name);
                const pRank = RANKS[pRun.rankIndex] || RANKS[0];
                return (
                  <div key={name} className="flex items-center justify-between bg-slate-900 border border-slate-800/80 p-2.5 rounded-xl text-xs">
                    <span className="font-bold text-slate-200">{name}</span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-lg border ${pRank.color}`}>
                      {pRank.badge} {pRank.name} • {pRun.lp} LP
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {PLAYER_PROFILES.map((name) => {
              const savedRun = loadProfileRunState(name);
              const savedRank = RANKS[savedRun.rankIndex] || RANKS[0];
              return (
                <button
                  key={name}
                  type="button"
                  onClick={() => setActivePlayer(name)}
                  className="p-4 rounded-2xl bg-slate-950 hover:bg-slate-800/90 border border-slate-800 hover:border-purple-500 transition-all text-left space-y-1"
                >
                  <div className="font-black text-sm text-white">{name}</div>
                  <div className="text-[11px] text-amber-300 font-bold">
                    {savedRank.badge} {savedRank.name} • {savedRun.lp} LP
                  </div>
                  <div className="text-[10px] text-slate-400">
                    {savedRun.isRunActive ? `Run en cours (${savedRun.games.length} games)` : 'Prêt à démarrer'}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  const currentRank = RANKS[runState.rankIndex] || RANKS[0];
  const noLivingChampionsLeft = runState.isRunActive && aliveChampionsCount === 0;

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 flex flex-col">
      <header className="sticky top-0 z-30 bg-[#090d16]/95 backdrop-blur border-b border-slate-800/80 px-4 py-3">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setActivePlayer(null)}
              className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-black text-purple-300"
            >
              ← {activePlayer}
            </button>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-black text-base tracking-tight text-white">NexusLocke</span>
                <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${currentRank.color}`}>
                  {currentRank.badge} {currentRank.name} • {runState.lp} LP
                </span>
              </div>
              <div className="text-[11px] text-slate-400">
                Game #{nextGameNumber} • {getRoundLabel(nextRoundType)}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyDiscordRecap}
              className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-bold text-slate-200 flex items-center gap-1.5"
            >
              <Copy className="w-3.5 h-3.5 text-purple-400" /> Récap Discord
            </button>

            <button
              type="button"
              onClick={() => {
                const allData = {};
                PLAYER_PROFILES.forEach((name) => {
                  allData[`run_${name}`] = loadProfileRunState(name);
                  allData[`dex_${name}`] = loadProfileDex(name);
                });
                const blob = new Blob([JSON.stringify(allData, null, 2)], { type: 'application/json' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `nexuslocke_backup_${new Date().toISOString().slice(0, 10)}.json`;
                a.click();
                setToastMsg('Sauvegarde complète téléchargée (.json) !');
              }}
              className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-bold text-slate-200 flex items-center gap-1.5"
              title="Télécharger un fichier de sauvegarde"
            >
              <Download className="w-3.5 h-3.5 text-emerald-400" /> Export Save
            </button>

            <label
              className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-bold text-slate-200 flex items-center gap-1.5 cursor-pointer"
              title="Restaurer un fichier de sauvegarde"
            >
              <Upload className="w-3.5 h-3.5 text-cyan-400" /> Import Save
              <input
                type="file"
                accept=".json"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  const reader = new FileReader();
                  reader.onload = (event) => {
                    try {
                      const data = JSON.parse(event.target?.result);
                      PLAYER_PROFILES.forEach((name) => {
                        if (data[`run_${name}`]) saveProfileRunState(name, normalizeRunState(data[`run_${name}`]));
                        if (data[`dex_${name}`]) saveProfileDex(name, data[`dex_${name}`]);
                      });
                      setRunState(loadProfileRunState(activePlayer));
                      setDexState(loadProfileDex(activePlayer));
                      setToastMsg('Toutes les sauvegardes ont été restaurées avec succès !');
                    } catch {
                      setToastMsg('Erreur lors de la lecture du fichier de sauvegarde.');
                    }
                  };
                  reader.readAsText(file);
                }}
              />
            </label>

            <button
              type="button"
              onClick={() => {
                if (window.confirm(`⚠️ Attention : Veux-tu VRAIMENT effacer toute la progression de ${activePlayer} (Run, Succès & Bibliothèque) ?`)) {
                  saveProfileRunState(activePlayer, createEmptyRunState());
                  saveProfileDex(activePlayer, createEmptyDexState());
                  setRunState(createEmptyRunState());
                  setDexState(createEmptyDexState());
                  setToastMsg(`Toute la progression de ${activePlayer} a été remise à zéro !`);
                }
              }}
              className="px-3 py-1.5 rounded-xl bg-red-950/80 hover:bg-red-900 border border-red-600/60 text-xs font-bold text-red-300 flex items-center gap-1.5"
              title="Réinitialiser entièrement ce profil (Remettre à zéro le Dex et les succès)"
            >
              <Trash2 className="w-3.5 h-3.5 text-red-400" /> WIPE PROFIL
            </button>

            {!confirmResetOpen ? (
              <button
                type="button"
                onClick={() => setConfirmResetOpen(true)}
                className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-300 flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset Run
              </button>
            ) : (
              <div className="flex items-center gap-1.5 bg-red-950 border border-red-500/60 px-2.5 py-1 rounded-xl">
                <button
                  type="button"
                  onClick={executeResetRun}
                  className="text-xs font-black text-red-200 hover:text-white"
                >
                  Confirmer Reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmResetOpen(false)}
                  className="text-xs font-bold text-slate-400 hover:text-white px-1"
                >
                  Annuler
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {toastMsg && (
        <div className="max-w-6xl w-full mx-auto px-4 pt-3">
          <div className="bg-purple-950/80 border border-purple-500/50 text-purple-100 text-xs font-bold px-4 py-2.5 rounded-2xl flex items-center justify-between">
            <span>{toastMsg}</span>
            <button type="button" onClick={() => setToastMsg('')}>
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {runEndRecap && !runState.isRunActive && (
        <div className="max-w-2xl w-full mx-auto px-4 pt-6">
          <div className="bg-slate-900 border border-amber-400/50 rounded-3xl p-6 text-center space-y-3">
            <div className="text-3xl">🏁</div>
            <h2 className="text-lg font-black uppercase text-amber-300">Récapitulatif de la Run</h2>
            <p className="text-xs text-slate-300">
              Joueur : <strong>{runEndRecap.player}</strong> • Rang final : <strong>{runEndRecap.rankName}</strong> ({runEndRecap.lp} LP) • Parties jouées : <strong>{runEndRecap.gamesPlayed}</strong> • Champions K.O. : <strong>{runEndRecap.deadCount}</strong>
            </p>
            <button
              type="button"
              onClick={() => setRunEndRecap(null)}
              className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-black uppercase"
            >
              Lancer une nouvelle run
            </button>
          </div>
        </div>
      )}

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6 space-y-6">
        {!runState.isRunActive ? (
          <div className="max-w-2xl mx-auto bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center space-y-6">
            <div className="space-y-2">
              <h2 className="text-2xl font-black text-white">Tirage du Starter — {activePlayer}</h2>
              <p className="text-xs text-slate-400">
                Tire 3 champions aléatoires puis choisis ton starter pour débuter la run (le sac démarre vide, hors Antoine).
              </p>
            </div>

            {runState.starterPool.length === 0 ? (
              <button
                type="button"
                onClick={handleDrawStarters}
                className="px-6 py-3.5 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-black uppercase inline-flex items-center gap-2 shadow-lg"
              >
                <Dices className="w-4 h-4" /> Tirer 3 Starters
              </button>
            ) : (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {runState.starterPool.map((id) => {
                    const champ = findChampionById(id);
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => handleSelectStarter(id)}
                        className="p-4 rounded-2xl bg-slate-950 hover:bg-purple-950/50 border border-slate-800 hover:border-purple-400 flex flex-col items-center gap-2 transition-all"
                      >
                        <ChampionPortrait champion={champ} sizeClass="w-14 h-14" textClass="text-2xl" />
                        <span className="font-black text-sm text-white">{champ.name}</span>
                        <span className="text-[11px] text-slate-400">{champ.role}</span>
                      </button>
                    );
                  })}
                </div>
                <button
                  type="button"
                  onClick={handleDrawStarters}
                  className="text-xs font-bold text-slate-400 hover:text-white underline"
                >
                  Relancer le tirage
                </button>
              </div>
            )}
          </div>
        ) : (
          <>
            <nav className="flex flex-wrap gap-2 bg-slate-900/70 border border-slate-800 p-2 rounded-2xl">
              {[
                { id: 'game', label: 'Saisir une game', icon: Sword },
                { id: 'roster', label: 'Roster', icon: Users },
                { id: 'inventory', label: 'Inventaire', icon: Package },
                { id: 'dex', label: 'Bibliothèque', icon: BookOpen },
                { id: 'achievements', label: 'Succès', icon: Trophy },
                { id: 'rank', label: 'Rang & Arène', icon: Award },
                { id: 'history', label: 'Historique', icon: History },
                { id: 'rules', label: 'Règles', icon: Layers }
              ].map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all ${
                      active
                        ? 'bg-purple-600 text-white shadow'
                        : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>

            {noLivingChampionsLeft && (
              <div className="bg-red-950/80 border border-red-500/60 rounded-3xl p-6 text-center space-y-3">
                <div className="text-3xl">💀</div>
                <h2 className="text-lg font-black uppercase text-red-200">
                  Plus aucun champion vivant disponible !
                </h2>
                <p className="text-xs text-red-300/90">
                  Tous tes champions actifs sont K.O. Tu peux réinitialiser la run pour repartir sur un nouveau tirage.
                </p>
                <button
                  type="button"
                  onClick={executeResetRun}
                  className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-black uppercase"
                >
                  Reset la run
                </button>
              </div>
            )}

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
                onFinishGame={(summary) => setModalSummary(summary)}
                deadChampIdsSet={deadChampIdsSet}
              />
            )}

            {activeTab === 'roster' && (
              <RosterTab
                runState={runState}
                setRunState={setRunState}
                getDisobedienceInfo={getDisobedienceInfo}
                registerDexCapture={registerDexCapture}
              />
            )}

            {activeTab === 'inventory' && (
              <InventoryTab
                runState={runState}
                setRunState={setRunState}
                deadChampIdsSet={deadChampIdsSet}
                registerDexCapture={registerDexCapture}
              />
            )}

            {activeTab === 'dex' && <DexTab dexState={dexState} />}

            {activeTab === 'achievements' && <AchievementsTab dexState={dexState} />}

            {activeTab === 'rank' && (
              <RankTab rankIndex={runState.rankIndex} lp={runState.lp} isArenaMode={isArenaMode} />
            )}

            {activeTab === 'history' && <HistoryTab games={runState.games} getRoundLabel={getRoundLabel} />}

            {activeTab === 'rules' && <RulesTab />}
          </>
        )}
      </main>

      {modalSummary && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-slate-900 border border-purple-500/50 rounded-3xl p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-base font-black uppercase text-white">
                Résolution Game #{modalSummary.gameNumber}
              </h3>
              <button
                type="button"
                onClick={() => setModalSummary(null)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Champion :</span>
                <span className="font-bold text-slate-100">
                  {modalSummary.championIcon} {modalSummary.championName}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Résultat :</span>
                <span className={`font-black ${modalSummary.isWin ? 'text-emerald-400' : 'text-red-400'}`}>
                  {modalSummary.isWin ? 'VICTOIRE' : 'DÉFAITE'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">LP :</span>
                <span className="font-black text-amber-300">
                  {modalSummary.lpDelta > 0 ? `+${modalSummary.lpDelta} LP` : `${modalSummary.lpDelta} LP`}
                </span>
              </div>
              {modalSummary.streakBonus > 0 && (
                <div className="text-amber-300 font-bold">
                  🔥 Bonus série de victoires : +{modalSummary.streakBonus} LP
                </div>
              )}
              {modalSummary.promotedRankName && (
                <div className="text-emerald-300 font-black">
                  👑 Promotion au rang {modalSummary.promotedRankName} !
                </div>
              )}
              {modalSummary.capturedChamp && (
                <div className="bg-emerald-950/60 border border-emerald-500/40 rounded-xl p-2.5 text-emerald-200 font-bold">
                  🎯 Nouveau champion capturé : {modalSummary.capturedChamp.name} !
                </div>
              )}
              {modalSummary.gainedItems?.length > 0 && (
                <div className="bg-purple-950/50 border border-purple-500/40 rounded-xl p-2.5 space-y-1 text-purple-200">
                  <div className="font-black uppercase text-[10px]">Récompenses obtenues :</div>
                  {modalSummary.gainedItems.map((txt, i) => (
                    <div key={i}>• {txt}</div>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setModalSummary(null)}
              className="w-full py-3 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-black uppercase"
            >
              Continuer
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
