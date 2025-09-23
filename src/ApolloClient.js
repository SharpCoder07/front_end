import { ApolloClient, InMemoryCache, HttpLink } from "@apollo/client";
import { setContext } from '@apollo/client/link/context';
import store from './store';

const httpLink = new HttpLink({uri: `${process.env.REACT_APP_API_URL}/graphql`});

const authLink = setContext((_, { headers }) => {
  const state = store.getState();
  const token = state?.auth?.token;
  return {
    headers: {
      ...headers,
      authorization: token ? `Bearer ${token}` : "",
    }
  }
})
const client = new ApolloClient({
  link: authLink.concat(httpLink),
  cache: new InMemoryCache(),   
});

export default client;