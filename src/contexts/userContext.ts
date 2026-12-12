import { createContext, useContext } from "react";

interface userContextType {
  userName:string,
  setUsername:(userName:string)=>void
}

const userContext = createContext<userContextType | null>(null);

export const UserProvider = userContext.Provider;

export const useUser = () => {
  const context = useContext(userContext);
  // Runtime safety check:
  // Ensures the hook is used within its corresponding Provider.
  // If no Provider exists, useContext returns null and throws a descriptive error.
  // After this check, TypeScript safely infers that context is non-null.
  if (!context) throw new Error("useUser must be used within UserProvider");
  return context;
};
