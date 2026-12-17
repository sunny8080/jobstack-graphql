import { ApolloClient, HttpLink, InMemoryCache, ApolloLink } from '@apollo/client';
import { SetContextLink } from '@apollo/client/link/context';

const httpLink = new HttpLink({
  uri: import.meta.env.VITE_BACKEND_URL + '/graphql',
});

const authLink = new SetContextLink((prevCtx) => {
  const token = localStorage.getItem('token');
  return {
    ...prevCtx,
    headers: {
      ...prevCtx.headers,
      authorization: token ? `Bearer ${token}` : '',
    },
  };
});

export const apolloClient = new ApolloClient({
  // link: authLink.concat(httpLink),
  link: ApolloLink.from([authLink, httpLink]),
  cache: new InMemoryCache(),
});
