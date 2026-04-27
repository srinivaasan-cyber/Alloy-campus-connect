import { useEffect, useState } from "react";
import { onAuthStateChanged, type User as FirebaseUser } from "firebase/auth";
import type { User } from "../types";
import { auth } from "../components/firebase";
import { getUserById } from "../lib/firestore";

type UseCurrentUserState = {
  user: User | null;
  authUser: FirebaseUser | null;
  loading: boolean;
  error: string | null;
};

const initialState: UseCurrentUserState = {
  user: null,
  authUser: null,
  loading: true,
  error: null,
};

export function useCurrentUser(): UseCurrentUserState {
  const [state, setState] = useState<UseCurrentUserState>(initialState);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      auth,
      async (fbUser) => {
        if (!fbUser) {
          setState({ user: null, authUser: null, loading: false, error: null });
          return;
        }

        try {
          setState((prev) => ({ ...prev, loading: true, authUser: fbUser }));
          const profile = await getUserById(fbUser.uid);
          setState({
            user: profile,
            authUser: fbUser,
            loading: false,
            error: null,
          });
        } catch (err) {
          console.error(err);
          setState((prev) => ({
            ...prev,
            loading: false,
            error: (err as Error).message,
          }));
        }
      },
      (err) => {
        console.error(err);
        setState({
          user: null,
          authUser: null,
          loading: false,
          error: err.message,
        });
      }
    );

    return () => {
      unsubscribe();
    };
  }, []);

  return state;
}

