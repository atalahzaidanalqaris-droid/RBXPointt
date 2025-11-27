const { createClient } = require('@supabase/supabase-js');
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);
module.exports = async (req, res) => {
  const { username, email, password } = req.body;
  const { data, error } = await supabase.from('users').insert([{ username, email, password, points:0 }]);
  if(error) return res.status(400).json({ error: error.message });
  res.json({ ok: true, data });
};
