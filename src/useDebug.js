import { useEffect } from "react";

export function useDebug(key) {
  useEffect(() => {
    console.log("Новый ключ");
  }, [key]);
}
