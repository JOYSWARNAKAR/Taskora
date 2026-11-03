import { useMemo } from "react";
import { useAuth as useClerkAuth, useUser } from "@clerk/react";

export function useAuth() {
  const { isLoaded, isSignedIn, user: clerkUser } = useUser();
  const { getToken } = useClerkAuth();

  return useMemo(() => {
    const user = clerkUser
      ? {
          id: clerkUser.id,
          name:
            clerkUser.fullName ||
            [clerkUser.firstName, clerkUser.lastName].filter(Boolean).join(" ") ||
            clerkUser.primaryEmailAddress?.emailAddress ||
            "Taskora user",
          email: clerkUser.primaryEmailAddress?.emailAddress || "",
          imageUrl: clerkUser.imageUrl,
        }
      : null;

    return {
      user,
      loading: !isLoaded,
      isSignedIn: Boolean(isSignedIn),
      getToken,
    };
  }, [clerkUser, isLoaded, isSignedIn, getToken]);
}
