const supabase = require("../services/supabase.service");

const getUsersPublic = async () => {
  const { data, error } = await supabase.from("users").select("username,email");
  if (error) throw error;
  return data;
};

module.exports = { getUsersPublic };
