import { useMediaQuery } from "./use-media-query";

export function useMobile(): boolean {
  return !useMediaQuery("(min-width: 768px)");
}

export function useDesktop(): boolean {
  return useMediaQuery("(min-width: 1024px)");
}
