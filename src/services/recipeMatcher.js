function getMatches(recipes, selectedProductIds) {
  const selectedIds = new Set(selectedProductIds);

  return recipes
    .map((recipe) => {
      const matchedProducts = recipe.productIds.filter((id) => selectedIds.has(id));
      return {
        ...recipe,
        matchedCount: matchedProducts.length,
        totalCount: recipe.productIds.length,
        matchPercent: Math.round((matchedProducts.length / recipe.productIds.length) * 100)
      };
    })
    .sort((a, b) => b.matchPercent - a.matchPercent || a.minutes - b.minutes);
}

module.exports = { getMatches };
