import { useState, useEffect } from "react";

export function useLocalStorageState(initValue, key) {
  const [value, setValue] = useState(() => {
    const stored = localStorage.getItem(key);
    if (stored == null) return initValue;
    try {
      return JSON.parse(stored);
    } catch {
      return initValue;
    }
  });

  useEffect(
    function () {
      localStorage.setItem(key, JSON.stringify(value));
    },
    [value, key],
  );
  return [value, setValue];
}
