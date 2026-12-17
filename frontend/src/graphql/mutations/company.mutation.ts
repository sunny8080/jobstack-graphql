import { graphql } from '../../generated';

export const REGISTER_COMPANY = graphql(`
  mutation RegisterCompany($input: RegisterCompanyInput!) {
    registerCompany(input: $input) {
      id
      name
      website
      description
    }
  }
`);

export const UPDATE_COMPANY = graphql(`
  mutation UpdateCompany($input: UpdateCompanyInput!) {
    updateCompany(input: $input) {
      id
      name
      website
      description
    }
  }
`);
