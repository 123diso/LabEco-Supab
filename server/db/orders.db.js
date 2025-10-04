const supabase = require("../services/supabase.service");

const getOrdersDesc = async () => {
  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data;
};

module.exports = { getOrdersDesc };
