export function getPriceBounds(products) {
  const prices = products.map((p) => p.salePrice ?? p.price);
  return {
    min: Math.floor(Math.min(...prices)),
    max: Math.ceil(Math.max(...prices)),
  };
}

export function getAvailableSizes(products) {
  const sizes = new Set();
  products.forEach((p) => p.variants?.forEach((v) => sizes.add(v.size)));
  return Array.from(sizes).sort();
}

export function getAvailableColors(products) {
  const colors = new Set();
  products.forEach((p) => p.variants?.forEach((v) => colors.add(v.color)));
  return Array.from(colors).sort();
}

export function getRatingSteps() {
  return [4, 3, 2];
}
