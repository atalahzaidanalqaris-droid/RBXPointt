// Global client setup
const SUPABASE_URL = "https://nxnovjyljmymiuzqfony.supabase.co";
const SUPABASE_ANON = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im54bm92anlsam15bWl1enFmb255Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQyMzQ4MzcsImV4cCI6MjA3OTgxMDgzN30.JVvKy62PbyTVbVEGuP8ZMcKnN90QXF9_uDRQvtjoDBo";
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON);

// Utility
function showMsg(msg){ alert(msg); }

// REGISTER/LOGIN helper
async function registerUser(username,email,password){
    const res = await supabase.from('users').insert([{ username: username, email: email, password: password, points:0 }]);
    if(res.error) throw res.error;
    return res.data;
}
async function loginUser(email,password){
    const res = await supabase.auth.signInWithPassword({ email: email, password: password });
    if(res.error) throw res.error;
    return res.data;
}

// addPoints helper
async function addPoints(uid,amount){
    const r = await supabase.from('users').select('points').eq('id', uid).single();
    const current = (r.data && r.data.points) ? r.data.points : 0;
    await supabase.from('users').update({ points: current + Number(amount) }).eq('id', uid);
}

// expose simple function
window.addPoints = async function(){ const uid = localStorage.getItem('uid'); if(!uid) return showMsg('Login required'); await addPoints(uid,10); showMsg('+10 points'); }

// admin approve/deny
window.approve = async function(id){ if(!localStorage.getItem('isAdmin')) return alert('admin only'); await supabase.from('withdraws').update({status:'approved'}).eq('id', id); location.reload(); }
window.reject = async function(id){ if(!localStorage.getItem('isAdmin')) return alert('admin only'); await supabase.from('withdraws').update({status:'rejected'}).eq('id', id); location.reload(); }
