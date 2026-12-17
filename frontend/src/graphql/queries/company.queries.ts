import { graphql } from '../../generated';

export const GET_COMPANY = graphql(`
  query GetCompany($id: ID!) {
    company(id: $id) {
      id
      name
      website
      description
    }
  }
`);
