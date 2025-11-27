const { createClient } = require('@supabase/supabase-js');
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);
module.exports = async (req, res) => {
  const { user_id, roblox_username, amount } = req.body;
  // basic check
  const { data: user } = await supabase.from('users').select('points').eq('id', user_id).single();
  if(!user || user.points < amount) return res.status(400).json({ error: 'Insufficient points' });
  // insert withdraw
  await supabase.from('withdraws').insert([{ user_id, roblox_username, amount, status: 'pending' }]);
  await supabase.from('users').update({ points: user.points - amount }).eq('id', user_id);
  res.json({ ok: true });
};
