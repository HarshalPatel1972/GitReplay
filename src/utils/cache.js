// utils/cache.js

const cache = new Map();

export function getCached(key) {
  return cache.get(key) || null;
}

export function setCached(key, value) {
  cache.set(key, value);
}

export function clearCache() {
  cache.clear();
}
