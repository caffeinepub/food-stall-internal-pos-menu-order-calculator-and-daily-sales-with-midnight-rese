import { createContext, useContext, ReactNode, useEffect, useState } from 'react';
import { useActor } from '@/hooks/useActor';
import type { backendInterface } from '@/backend';

interface ActorContextValue {
  actor: backendInterface | null;
  isInitializing: boolean;
  identityKey: string;
}

const ActorContext = createContext<ActorContextValue | undefined>(undefined);

export function ActorProvider({ children }: { children: ReactNode }) {
  const { actor, isFetching } = useActor();
  const [identityKey, setIdentityKey] = useState<string>('anonymous');

  useEffect(() => {
    // Generate a stable identity key based on actor availability
    // This prevents unnecessary re-renders and query invalidations
    if (actor) {
      setIdentityKey(`actor-${Date.now()}`);
    }
  }, [actor]);

  return (
    <ActorContext.Provider
      value={{
        actor,
        isInitializing: isFetching,
        identityKey,
      }}
    >
      {children}
    </ActorContext.Provider>
  );
}

export function useActorContext() {
  const context = useContext(ActorContext);
  if (context === undefined) {
    throw new Error('useActorContext must be used within ActorProvider');
  }
  return context;
}
