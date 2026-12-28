await supabase.auth.signUp({
  email,
  password,
  options: { data: { nombre } }
});
