export function filterByBrands(products, selectedBrands) {
  if (selectedBrands.length === 0) return products;
  return products.filter((p) => selectedBrands.includes(p.brandId));
}

export function filterByPrice(products, min, max) {
  return products.filter((p) => {
    const price = p.price;
    if (min !== null && price < min) return false;
    if (max !== null && price > max) return false;
    return true;
  });
}

export function filterBySizes(products, sizes) {
  if (sizes.length === 0) return products;
  return products.filter((p) =>
    p.variants?.some((v) => sizes.includes(v.size))
  );
}

export function filterByColors(products, colors) {
  if (colors.length === 0) return products;
  return products.filter((p) =>
    p.variants?.some((v) => colors.includes(v.color))
  );
}

export function filterByRating(products, minRating) {
  if (!minRating) return products;
  return products.filter((p) => p.rating >= minRating);
}
