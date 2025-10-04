const supabase = require("../services/supabase.service");

const searchPostsByTitleTutorial = async () => {
  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .ilike("title", "%tutorial%");
  if (error) throw error;
  return data;
};

module.exports = { searchPostsByTitleTutorial };
