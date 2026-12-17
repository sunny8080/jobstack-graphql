import { createContext, useContext, useState } from 'react';
import { GetCurrentUserDocument, type GetCurrentUserQuery } from '../generated/graphql';
import { skipToken, useQuery } from '@apollo/client/react';

type AuthContextType = {
  user: GetCurrentUserQuery['getCurrentUser'] | null;
  loading: boolean;
  setUser: React.Dispatch<React.SetStateAction<GetCurrentUserQuery['getCurrentUser'] | null>>;
};
export const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: false,
  setUser: () => {},
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const token = localStorage.getItem('token');
  const { data, loading, error } = useQuery(GetCurrentUserDocument, token ? { fetchPolicy: 'network-only' } : skipToken);
  const [user, setUser] = useState(data?.getCurrentUser ?? null);

  if (error) {
    localStorage.removeItem('token');
    alert('Something went wrong!!');
    window.location.reload();
  }

  return <AuthContext.Provider value={{ user, loading, setUser }}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
