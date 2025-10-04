const supabase = require("../services/supabase.service");

const getAllProducts = async () => {
  const { data, error } = await supabase.from("products").select("*");
  if (error) throw error;
  return data;
};

const getProductsCheaperThan50 = async () => {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .lt("price", 50);
  if (error) throw error;
  return data;
};

const getExpensiveElectronics = async () => {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .gt("price", 30)
    .eq("category", "Electronics");
  if (error) throw error;
  return data;
};

const getProductsPage = async (limit = 10, offset = 0) => {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .range(offset, offset + limit - 1);
  if (error) throw error;
  return data;
};

const getProductsByUser = async (userId) => {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("user_id", userId);
  if (error) throw error;
  return data;
};

module.exports = {
  getAllProducts,
  getProductsCheaperThan50,
  getExpensiveElectronics,
  getProductsPage,
  getProductsByUser,
};
