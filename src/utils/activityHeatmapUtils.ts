// ActivityHeatmap Component Utilities

// Get color class based on delivery count
export const getColorClass = (count: number): string => {
  if (count === 0 || count < 5) return "bg-bg-heatmap-low"; // Empty state
  if (count === 5 || count < 10) return "bg-bg-heatmap-low"; // Lowest
  if (count === 10 || count < 15) return "bg-bg-heatmap-medium"; // Low-Medium
  if (count === 15 || count < 20) return "bg-bg-heatmap-high"; // Medium-High
  if (count > 20) return "bg-bg-heatmap-very-high"; // Highest
  return "bg-bg-heatmap-low"; // Default to empty state
};
