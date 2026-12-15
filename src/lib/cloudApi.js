import { supabase, isCloudConfigured } from './supabase.js';

function requireCloud() {
  if (!isCloudConfigured || !supabase) {
    throw new Error('Supabase n’est pas configuré. Vérifie les variables VITE_SUPABASE_URL et VITE_SUPABASE_ANON_KEY.');
  }
  return supabase;
}

export async function signUpWithEmail({ email, password, username }) {
  const client = requireCloud();
  return client.auth.signUp({
    email,
    password,
    options: { data: { username } },
  });
}

export async function signInWithEmail({ email, password }) {
  return requireCloud().auth.signInWithPassword({ email, password });
}

export async function signInWithGoogle() {
  const client = requireCloud();
  return client.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo: window.location.origin },
  });
}

export async function signOut() {
  return requireCloud().auth.signOut();
}
export async function getMyProfile(userId) {
  const client = requireCloud();

  return client
    .from('profiles')
    .select('id, username, avatar_url')
    .eq('id', userId)
    .single();
}

export async function getMyGameState(userId) {
  const client = requireCloud();

  return client
    .from('player_game_state')
    .select('run_state, dex_state, updated_at')
    .eq('user_id', userId)
    .maybeSingle();
}

export async function saveMyGameState({ userId, runState, dexState }) {
  const client = requireCloud();

  return client
    .from('player_game_state')
    .upsert(
      {
        user_id: userId,
        run_state: runState,
        dex_state: dexState,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'user_id' }
    );
}

export async function setMyUsername(username) {
  return requireCloud().rpc('set_my_username', {
    p_username: username.trim(),
  });
}

export async function getPublicLeaderboard(orderBy = 'total_runs', limit = 50) {
  const allowed = new Set(['total_runs', 'max_lp', 'unique_champions']);
  if (!allowed.has(orderBy)) throw new Error('Tri de classement invalide.');
  const client = requireCloud();
  return client.from('public_leaderboard')
    .select('user_id, username, total_runs, max_lp, unique_champions')
    .order(orderBy, { ascending: false })
    .limit(limit);
}

export async function getCommunityLeaderboard() {
  const client = requireCloud();

  return client.rpc('get_community_leaderboard');
}
export async function getCommunityPlayers() {
  const client = requireCloud();
  return client.rpc('get_community_players');
}


export async function getPlayerRoster(userId) {
  return requireCloud().from('player_roster')
    .select('champion_id, acquired_at')
    .eq('user_id', userId)
    .order('acquired_at', { ascending: true });
}

export async function getOnlinePlayers() {
  return requireCloud().from('player_presence')
    .select('user_id, username, last_seen_at')
    .eq('is_online', true)
    .order('last_seen_at', { ascending: false });
}

/**
 * Le RPC vérifie côté serveur l'identité, l'objet disponible et le roster cible,
 * puis consomme l'objet et ajoute le champion dans une seule transaction.
 */
export async function useNeekoTail({ opponentId, championId }) {
 return requireCloud().rpc('use_neeko_tail', {
  p_opponent_id: opponentId,
  p_champion_id: championId,
});
}
