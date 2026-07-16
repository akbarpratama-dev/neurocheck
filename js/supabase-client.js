/* Thin data-access layer over Supabase (Auth + Postgres).
   Everything here runs in the browser and relies on Row Level Security so a
   signed-in patient can only ever read/write their own rows. */
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

export const supabase = createClient(
  window.SUPABASE_URL,
  window.SUPABASE_ANON_KEY
);

/* ----------------------------- Auth ----------------------------- */
export async function getSession() {
  const { data } = await supabase.auth.getSession();
  return data.session;
}

export function onAuthChange(callback) {
  const { data } = supabase.auth.onAuthStateChange((_event, session) => {
    callback(session);
  });
  return () => data.subscription.unsubscribe();
}

export function signUp(email, password) {
  return supabase.auth.signUp({ email, password });
}

export function signIn(email, password) {
  return supabase.auth.signInWithPassword({ email, password });
}

export function signOut() {
  // Only end this browser session, not every device the user is on.
  return supabase.auth.signOut({ scope: "local" });
}

/* --------------------------- Profiles --------------------------- */
export async function getProfile() {
  const session = await getSession();
  if (!session) return null;
  const { data, error } = await supabase
    .from("profiles")
    .select("id, full_name, date_of_birth, gender, notes, theme")
    .eq("id", session.user.id)
    .maybeSingle();
  if (error) throw error;
  return data;
}

export async function upsertProfile(fields) {
  const session = await getSession();
  if (!session) throw new Error("Not signed in");
  const { data, error } = await supabase
    .from("profiles")
    .upsert({ id: session.user.id, ...fields })
    .select()
    .single();
  if (error) throw error;
  return data;
}

/* ------------------------- Assessments -------------------------- */
/* Persist a completed run: the raw answers (so it can be re-rendered / re-
   exported later) plus a few flattened summary columns for fast history &
   charting. `state` is Assessment.getState(); `results` is
   Assessment.computeResults(). */
export async function saveAssessment(state, results) {
  const session = await getSession();
  if (!session) throw new Error("Not signed in");
  const row = {
    user_id: session.user.id,
    track: state.gate?.track ?? null,
    gate: state.gate ?? {},
    answers: state.answers ?? {},
    yesno: state.yesno ?? {},
    text_answers: state.text ?? {},
    selects: state.selects ?? {},
    results: results ?? {},
    screen_positive: results?.screenPositive ?? null,
    presentation: results?.presentation ?? null,
    severity: results?.severity ?? null,
    ia_count: results?.iaCount ?? null,
    hi_count: results?.hiCount ?? null,
    completed_at: new Date().toISOString()
  };
  const { data, error } = await supabase
    .from("assessments")
    .insert(row)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function listAssessments() {
  const session = await getSession();
  if (!session) return [];
  const { data, error } = await supabase
    .from("assessments")
    .select("id, track, presentation, severity, screen_positive, ia_count, hi_count, created_at, results, gate, answers, yesno, text_answers, selects")
    .order("created_at", { ascending: true });
  if (error) throw error;
  return data ?? [];
}

export async function deleteAssessment(id) {
  const { error } = await supabase.from("assessments").delete().eq("id", id);
  if (error) throw error;
}
