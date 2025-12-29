import { useEffect } from "react";
import { useLocalStorage } from "./useLocalStorage";

interface UseEditorDebounceProps {
  editorKey: string;
  disableDebounce: boolean;
  fn: (v: string) => void;
}

export function useEditorDebounce({
  editorKey,
  fn,
  disableDebounce = false,
}: UseEditorDebounceProps) {
  const lcStorage = useLocalStorage();

  return useEffect(() => {
    const value = lcStorage.get<string>(editorKey) ?? "";

    if (!disableDebounce) {
      const interval = setInterval(() => {
        fn(value);
      }, 500);

      return () => clearInterval(interval);
    }
  }, [editorKey, fn, disableDebounce]);
}
