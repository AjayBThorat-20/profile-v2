"use client";

import { useSyncExternalStore } from "react";
import type {
  NodeKind,
  QualityPreference,
  QualityTier,
  WebGLStatus,
} from "@/types/observatory";
import { observatoryStore } from "./timeline";

export function useActiveChapterIndex(): number {
  return useSyncExternalStore(
    observatoryStore.subscribe,
    () => observatoryStore.getState().chapterIndex,
    () => 0
  );
}

export function useSelectedNodeId(): string | null {
  return useSyncExternalStore(
    observatoryStore.subscribe,
    () => observatoryStore.getState().selectedNodeId,
    () => "devcompass"
  );
}

export function useHoveredNodeId(): string | null {
  return useSyncExternalStore(
    observatoryStore.subscribe,
    () => observatoryStore.getState().hoveredNodeId,
    () => null
  );
}

export function useNetworkKindFilter(): "all" | NodeKind {
  return useSyncExternalStore(
    observatoryStore.subscribe,
    () => observatoryStore.getState().networkKindFilter,
    () => "all"
  );
}

export function useSelectedLabPackageId(): string {
  return useSyncExternalStore(
    observatoryStore.subscribe,
    () => observatoryStore.getState().selectedLabPackageId,
    () => "devcompass-cli"
  );
}

export function useQualityTier(): QualityTier {
  return useSyncExternalStore(
    observatoryStore.subscribe,
    () => observatoryStore.getState().qualityTier,
    () => "fallback"
  );
}

export function useQualityPreference(): QualityPreference {
  return useSyncExternalStore(
    observatoryStore.subscribe,
    () => observatoryStore.getState().qualityPreference,
    () => "auto"
  );
}

export function useReducedGraphics(): boolean {
  return useSyncExternalStore(
    observatoryStore.subscribe,
    () => observatoryStore.getState().reducedGraphics,
    () => false
  );
}

export function useDisable3DEffects(): boolean {
  return useSyncExternalStore(
    observatoryStore.subscribe,
    () => observatoryStore.getState().disable3DEffects,
    () => false
  );
}

export function useWebGLStatus(): WebGLStatus {
  return useSyncExternalStore(
    observatoryStore.subscribe,
    () => observatoryStore.getState().webglStatus,
    () => "pending"
  );
}

export function useFpsEstimate(): number {
  return useSyncExternalStore(
    observatoryStore.subscribe,
    () => observatoryStore.getState().fpsEstimate,
    () => 60
  );
}
