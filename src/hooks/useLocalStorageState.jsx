import { useState, useEffect } from "react";

export function useLocalStorageState(initValue, key) {
  const [value, setValue] = useState(() => {
    let stored = localStorage.getItem(key);
    return stored == null ? initValue : JSON.parse(stored);
  });

  useEffect(
    function () {
      localStorage.setItem(key, JSON.stringify(value));
    },
    [value],
  );
  return [value, setValue];
}
