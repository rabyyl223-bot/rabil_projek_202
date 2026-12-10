
window.SUPABASE_URL = "https://xidrzacqluguucbqjumt.supabase.co";

window.SUPABASE_ANON_KEY = "sb_publishable_i_J0pi0EqG1hBqyFrohiZA_0ckQYkHQ";

if (
    window.supabase &&
    window.SUPABASE_URL &&
    window.SUPABASE_ANON_KEY
) {
    window.kadoSupabase = window.supabase.createClient(
        window.SUPABASE_URL,
        window.SUPABASE_ANON_KEY
    );

    console.log("Supabase berhasil dihubungkan!");
} else {
    console.warn("Supabase belum berhasil dihubungkan.");
}
