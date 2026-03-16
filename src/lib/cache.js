const cache = new Map();
export const get  = key => cache.get(key) ?? null;
export const set  = (key, val) => cache.set(key, val);
export const clear = () => cache.clear();