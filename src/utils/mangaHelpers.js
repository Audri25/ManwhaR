export const normalizeManga = (item) => ({
  id: String(item.id),
  title: item.title || "No Title",
  image:
    item.main_picture?.large ||
    item.main_picture?.medium ||
    "https://via.placeholder.com/256x360?text=No+Cover",
  score: item.mean ? item.mean.toFixed(2) : "-",
  status: item.status?.replace(/_/g, " ") || "-",
  description: item.synopsis || "No description available.",
  tags: item.genres?.map((g) => g.name) || [],
});