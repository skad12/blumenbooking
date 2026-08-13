"use client";

import { useCallback, useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { PROPERTY_SWITCHER_OPTIONS } from "@blumen/mock-platform";
import type { PropertySwitcherOption } from "@blumen/mock-platform";
import { PROPERTY_STORAGE_KEY } from "@/constants";
import { mockPlatformClient } from "@/lib/mock-platform-client";
import { USE_MOCK } from "@/config/env";

export const PROPERTY_CHANGE_EVENT = "blumen:property-change";

export const PROPERTY_OPTIONS = PROPERTY_SWITCHER_OPTIONS;

function usePropertyOptions(): PropertySwitcherOption[] {
  const { data } = useQuery({
    queryKey: ["property-options"],
    queryFn: () => mockPlatformClient.getPropertyOptions(),
    enabled: USE_MOCK,
    staleTime: 30_000,
    placeholderData: PROPERTY_SWITCHER_OPTIONS,
  });
  return data ?? PROPERTY_SWITCHER_OPTIONS;
}

export function readSelectedPropertyId(
  options: PropertySwitcherOption[] = PROPERTY_OPTIONS,
): string {
  if (typeof window === "undefined") return "prop_all";
  try {
    const stored = localStorage.getItem(PROPERTY_STORAGE_KEY);
    if (stored && options.some((p) => p.id === stored)) {
      return stored;
    }
  } catch {
    /* ignore */
  }
  return "prop_all";
}

export function writeSelectedPropertyId(id: string) {
  try {
    localStorage.setItem(PROPERTY_STORAGE_KEY, id);
  } catch {
    /* ignore */
  }
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent(PROPERTY_CHANGE_EVENT, { detail: { id } }),
    );
  }
}

export function useSelectedProperty() {
  const options = usePropertyOptions();
  const [propertyId, setPropertyId] = useState("prop_all");

  useEffect(() => {
    setPropertyId(readSelectedPropertyId(options));
    const onChange = (event: Event) => {
      const detail = (event as CustomEvent<{ id: string }>).detail;
      if (detail?.id) setPropertyId(detail.id);
      else setPropertyId(readSelectedPropertyId(options));
    };
    const onStorage = (event: StorageEvent) => {
      if (event.key === PROPERTY_STORAGE_KEY) {
        setPropertyId(readSelectedPropertyId(options));
      }
    };
    window.addEventListener(PROPERTY_CHANGE_EVENT, onChange);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(PROPERTY_CHANGE_EVENT, onChange);
      window.removeEventListener("storage", onStorage);
    };
  }, [options]);

  const selectProperty = useCallback((id: string) => {
    setPropertyId(id);
    writeSelectedPropertyId(id);
  }, []);

  const property =
    options.find((p) => p.id === propertyId) ?? options[0]!;

  return { propertyId, property, selectProperty, options };
}
