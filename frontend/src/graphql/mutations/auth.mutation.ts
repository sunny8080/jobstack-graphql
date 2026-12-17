import { graphql } from '../../generated';

export const REGISTER = graphql(`
  mutation RegisterUser($input: RegisterInput!) {
    register(input: $input) {
      token
      user {
        id
        name
        email
        role
      }
    }
  }
`);

export const LOGIN = graphql(`
  mutation LoginUser($input: LoginInput!) {
    login(input: $input) {
      token
      user {
        id
        name
        email
        role
      }
    }
  }
`);

export const LOGOUT = graphql(`
  mutation LogoutUser {
    logout
  }
`);
