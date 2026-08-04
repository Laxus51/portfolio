"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import type { ProjectImage } from "@/lib/types";

interface ViewerState {
  images: ProjectImage[];
  index: number;
  isOpen: boolean;
}

interface ViewerContextValue extends ViewerState {
  open: (images: ProjectImage[], index: number) => void;
  close: () => void;
  next: () => void;
  prev: () => void;
}

const ViewerContext = createContext<ViewerContextValue | null>(null);

export function ImageViewerProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ViewerState>({
    images: [],
    index: 0,
    isOpen: false,
  });

  const open = useCallback((images: ProjectImage[], index: number) => {
    setState({ images, index, isOpen: true });
  }, []);

  const close = useCallback(() => {
    setState((s) => ({ ...s, isOpen: false }));
  }, []);

  const next = useCallback(() => {
    setState((s) => ({
      ...s,
      index: s.images.length ? (s.index + 1) % s.images.length : 0,
    }));
  }, []);

  const prev = useCallback(() => {
    setState((s) => ({
      ...s,
      index: s.images.length
        ? (s.index - 1 + s.images.length) % s.images.length
        : 0,
    }));
  }, []);

  return (
    <ViewerContext.Provider value={{ ...state, open, close, next, prev }}>
      {children}
    </ViewerContext.Provider>
  );
}

export function useImageViewer() {
  const ctx = useContext(ViewerContext);
  if (!ctx) {
    throw new Error("useImageViewer must be used within ImageViewerProvider");
  }
  return ctx;
}
