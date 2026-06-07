"use client";

import { useCallback, useEffect, useState } from "react";
import {
  createId,
  initialSnapshot,
  snapshotEventName,
  storageKey,
} from "@/lib/demoState";
import type {
  ChatMessage,
  ConfirmedAnswer,
  DemoSnapshot,
  Intent,
  OwnerAlert,
  Priority,
  PropertyOverrides,
  UnresolvedQuestion,
} from "@/lib/types";

function readFromStorage(): DemoSnapshot {
  if (typeof window === "undefined") {
    return initialSnapshot;
  }
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return initialSnapshot;
    const parsed = JSON.parse(raw) as Partial<DemoSnapshot>;
    return {
      ...initialSnapshot,
      ...parsed,
      messages: parsed.messages ?? initialSnapshot.messages,
      unresolvedQuestions:
        parsed.unresolvedQuestions ?? initialSnapshot.unresolvedQuestions,
      alerts: parsed.alerts ?? initialSnapshot.alerts,
      confirmedAnswers:
        parsed.confirmedAnswers ?? initialSnapshot.confirmedAnswers,
      propertyOverrides:
        parsed.propertyOverrides ?? initialSnapshot.propertyOverrides,
    };
  } catch {
    return initialSnapshot;
  }
}

function writeToStorage(next: DemoSnapshot): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(next));
    window.dispatchEvent(
      new CustomEvent<DemoSnapshot>(snapshotEventName, { detail: next }),
    );
  } catch {
    // localStorage may be unavailable (private mode). Demo state is
    // best-effort; ignore.
  }
}

type Mutator = (current: DemoSnapshot) => DemoSnapshot;

export function useDemoSnapshot() {
  const [snapshot, setSnapshot] = useState<DemoSnapshot>(initialSnapshot);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setSnapshot(readFromStorage());
    setReady(true);

    function handleStorage(event: StorageEvent) {
      if (event.key === storageKey) {
        setSnapshot(readFromStorage());
      }
    }
    function handleCustom(event: Event) {
      const detail = (event as CustomEvent<DemoSnapshot>).detail;
      if (detail) setSnapshot(detail);
    }

    window.addEventListener("storage", handleStorage);
    window.addEventListener(snapshotEventName, handleCustom as EventListener);
    return () => {
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener(
        snapshotEventName,
        handleCustom as EventListener,
      );
    };
  }, []);

  const update = useCallback((mutator: Mutator) => {
    setSnapshot((current) => {
      const next = mutator(current);
      writeToStorage(next);
      return next;
    });
  }, []);

  const appendMessage = useCallback(
    (message: ChatMessage) => {
      update((current) => ({
        ...current,
        messages: [...current.messages, message],
      }));
    },
    [update],
  );

  const appendAlert = useCallback(
    (alert: OwnerAlert) => {
      update((current) => ({
        ...current,
        alerts: [alert, ...current.alerts],
      }));
    },
    [update],
  );

  const appendUnresolved = useCallback(
    (question: UnresolvedQuestion) => {
      update((current) => ({
        ...current,
        unresolvedQuestions: [question, ...current.unresolvedQuestions],
      }));
    },
    [update],
  );

  const answerQuestion = useCallback(
    (id: string, answer: string) => {
      const trimmed = answer.trim();
      if (!trimmed) return;
      update((current) => {
        const question = current.unresolvedQuestions.find((q) => q.id === id);
        if (!question) return current;
        const confirmed: ConfirmedAnswer = {
          id: createId("answer"),
          question: question.question,
          answer: trimmed,
          createdAt: new Date().toISOString(),
        };
        return {
          ...current,
          unresolvedQuestions: current.unresolvedQuestions.filter(
            (q) => q.id !== id,
          ),
          confirmedAnswers: [confirmed, ...current.confirmedAnswers],
        };
      });
    },
    [update],
  );

  const discardQuestion = useCallback(
    (id: string) => {
      update((current) => ({
        ...current,
        unresolvedQuestions: current.unresolvedQuestions.filter(
          (q) => q.id !== id,
        ),
      }));
    },
    [update],
  );

  const resolveAlert = useCallback(
    (id: string) => {
      update((current) => ({
        ...current,
        alerts: current.alerts.filter((a) => a.id !== id),
      }));
    },
    [update],
  );

  const setLastClassification = useCallback(
    (intent: Intent, priority: Priority, suggestedAction: string) => {
      update((current) => ({
        ...current,
        lastIntent: intent,
        lastPriority: priority,
        suggestedAction,
      }));
    },
    [update],
  );

  const updateOverrides = useCallback(
    (patch: PropertyOverrides) => {
      update((current) => ({
        ...current,
        propertyOverrides: mergeOverrides(current.propertyOverrides, patch),
      }));
    },
    [update],
  );

  const reset = useCallback(() => {
    setSnapshot(initialSnapshot);
    writeToStorage(initialSnapshot);
  }, []);

  return {
    snapshot,
    ready,
    appendMessage,
    appendAlert,
    appendUnresolved,
    answerQuestion,
    discardQuestion,
    resolveAlert,
    setLastClassification,
    updateOverrides,
    reset,
  };
}

function mergeOverrides(
  current: PropertyOverrides,
  patch: PropertyOverrides,
): PropertyOverrides {
  return {
    ...current,
    ...patch,
    wifi: { ...current.wifi, ...patch.wifi },
    parking: { ...current.parking, ...patch.parking },
    checkin: { ...current.checkin, ...patch.checkin },
    checkout: { ...current.checkout, ...patch.checkout },
  };
}
