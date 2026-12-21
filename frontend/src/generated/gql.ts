/* eslint-disable */
import * as types from './graphql';
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "\n  fragment JobFields on Job {\n    id\n    title\n    location\n    employmentType\n    category\n    salaryRange\n    company {\n      id\n      name\n      website\n      description\n    }\n    status\n    createdAt\n    description\n  }\n": typeof types.JobFieldsFragmentDoc,
    "\n  mutation ApplyForJob($input: ApplyForJobInput!) {\n    applyForJob(input: $input) {\n      id\n      job {\n        id\n        title\n        company {\n          id\n          name\n        }\n      }\n      status\n      createdAt\n    }\n  }\n": typeof types.ApplyForJobDocument,
    "\n  mutation RegisterUser($input: RegisterInput!) {\n    register(input: $input) {\n      token\n      user {\n        id\n        name\n        email\n        role\n      }\n    }\n  }\n": typeof types.RegisterUserDocument,
    "\n  mutation LoginUser($input: LoginInput!) {\n    login(input: $input) {\n      token\n      user {\n        id\n        name\n        email\n        role\n      }\n    }\n  }\n": typeof types.LoginUserDocument,
    "\n  mutation LogoutUser {\n    logout\n  }\n": typeof types.LogoutUserDocument,
    "\n  mutation RegisterCompany($input: RegisterCompanyInput!) {\n    registerCompany(input: $input) {\n      id\n      name\n      website\n      description\n    }\n  }\n": typeof types.RegisterCompanyDocument,
    "\n  mutation UpdateCompany($input: UpdateCompanyInput!) {\n    updateCompany(input: $input) {\n      id\n      name\n      website\n      description\n    }\n  }\n": typeof types.UpdateCompanyDocument,
    "\n  mutation CreateJob($input: CreateJobInput!) {\n    createJob(input: $input) {\n      id\n      title\n      location\n      employmentType\n      category\n      salaryRange\n      status\n      createdAt\n      updatedAt\n      description\n      applicationCount\n      isApplied\n    }\n  }\n": typeof types.CreateJobDocument,
    "\n  mutation UpdateJob($input: UpdateJobInput!) {\n    updateJob(input: $input) {\n      id\n      title\n      location\n      employmentType\n      category\n      salaryRange\n      status\n      createdAt\n      updatedAt\n      description\n      applicationCount\n    }\n  }\n": typeof types.UpdateJobDocument,
    "\n  mutation DeleteJob($id: ID!) {\n    deleteJob(id: $id)\n  }\n": typeof types.DeleteJobDocument,
    "\n  query GetSentApplications {\n    getSentApplications {\n      id\n      status\n      message\n      createdAt\n      job {\n        id\n        title\n        category\n        createdAt\n        company {\n          id\n          name\n          description\n          website\n        }\n      }\n    }\n  }\n": typeof types.GetSentApplicationsDocument,
    "\n  query GetReceivedApplications($jobId: ID!) {\n    getReceivedApplications(jobId: $jobId) {\n      id\n      message\n      status\n      createdAt\n      updatedAt\n      candidate {\n        id\n        name\n        email\n      }\n      job {\n        id\n        title\n      }\n    }\n  }\n": typeof types.GetReceivedApplicationsDocument,
    "\n  query GetApplications($jobId: ID!) {\n    getApplications(jobId: $jobId) {\n      job {\n        id\n        location\n        status\n        title\n        description\n        createdAt\n        category\n        employmentType\n        salaryRange\n        company {\n          id\n          name\n        }\n      }\n      applications {\n        id\n        status\n        createdAt\n        updatedAt\n        candidate {\n          id\n          email\n          name\n        }\n      }\n    }\n  }\n": typeof types.GetApplicationsDocument,
    "\n  query GetCompany($id: ID!) {\n    company(id: $id) {\n      id\n      name\n      website\n      description\n    }\n  }\n": typeof types.GetCompanyDocument,
    "\n  query GetJobs {\n    jobs {\n      id\n      title\n      location\n      employmentType\n      category\n      salaryRange\n      company {\n        id\n        name\n        website\n        description\n      }\n      status\n      createdAt\n      description\n    }\n  }\n": typeof types.GetJobsDocument,
    "\n  query GetJob($id: ID!) {\n    job(id: $id) {\n      id\n      title\n      location\n      employmentType\n      category\n      salaryRange\n      company {\n        id\n        name\n        website\n        description\n      }\n      status\n      createdAt\n      description\n      updatedAt\n      isApplied\n    }\n  }\n": typeof types.GetJobDocument,
    "\n  query GetCurrentUser {\n    getCurrentUser {\n      id\n      name\n      email\n      role\n\n      # company {\n      #   id\n      #   name\n      #   description\n      #   website\n      # }\n\n      # postedJobs {\n      #   id\n      #   title\n      #   createdAt\n      #   category\n      #   employmentType\n      # }\n\n      # applications {\n      #   id\n      #   createdAt\n      #   message\n      #   status\n      #   job {\n      #     id\n      #     title\n      #     company {\n      #       id\n      #       name\n      #     }\n      #   }\n      # }\n    }\n  }\n": typeof types.GetCurrentUserDocument,
    "\n  query FetchCandidateDashboard {\n    getCurrentUser {\n      id\n      applications {\n        id\n        createdAt\n        message\n        status\n        job {\n          id\n          title\n          company {\n            id\n            name\n          }\n        }\n      }\n    }\n  }\n": typeof types.FetchCandidateDashboardDocument,
    "\n  query FetchEmployerDashboard {\n    getCurrentUser {\n      id\n      company {\n        id\n        name\n        description\n        website\n      }\n\n      postedJobs {\n        id\n        title\n        description\n        createdAt\n        category\n        location\n        employmentType\n        salaryRange\n        applicationCount\n      }\n    }\n  }\n": typeof types.FetchEmployerDashboardDocument,
};
const documents: Documents = {
    "\n  fragment JobFields on Job {\n    id\n    title\n    location\n    employmentType\n    category\n    salaryRange\n    company {\n      id\n      name\n      website\n      description\n    }\n    status\n    createdAt\n    description\n  }\n": types.JobFieldsFragmentDoc,
    "\n  mutation ApplyForJob($input: ApplyForJobInput!) {\n    applyForJob(input: $input) {\n      id\n      job {\n        id\n        title\n        company {\n          id\n          name\n        }\n      }\n      status\n      createdAt\n    }\n  }\n": types.ApplyForJobDocument,
    "\n  mutation RegisterUser($input: RegisterInput!) {\n    register(input: $input) {\n      token\n      user {\n        id\n        name\n        email\n        role\n      }\n    }\n  }\n": types.RegisterUserDocument,
    "\n  mutation LoginUser($input: LoginInput!) {\n    login(input: $input) {\n      token\n      user {\n        id\n        name\n        email\n        role\n      }\n    }\n  }\n": types.LoginUserDocument,
    "\n  mutation LogoutUser {\n    logout\n  }\n": types.LogoutUserDocument,
    "\n  mutation RegisterCompany($input: RegisterCompanyInput!) {\n    registerCompany(input: $input) {\n      id\n      name\n      website\n      description\n    }\n  }\n": types.RegisterCompanyDocument,
    "\n  mutation UpdateCompany($input: UpdateCompanyInput!) {\n    updateCompany(input: $input) {\n      id\n      name\n      website\n      description\n    }\n  }\n": types.UpdateCompanyDocument,
    "\n  mutation CreateJob($input: CreateJobInput!) {\n    createJob(input: $input) {\n      id\n      title\n      location\n      employmentType\n      category\n      salaryRange\n      status\n      createdAt\n      updatedAt\n      description\n      applicationCount\n      isApplied\n    }\n  }\n": types.CreateJobDocument,
    "\n  mutation UpdateJob($input: UpdateJobInput!) {\n    updateJob(input: $input) {\n      id\n      title\n      location\n      employmentType\n      category\n      salaryRange\n      status\n      createdAt\n      updatedAt\n      description\n      applicationCount\n    }\n  }\n": types.UpdateJobDocument,
    "\n  mutation DeleteJob($id: ID!) {\n    deleteJob(id: $id)\n  }\n": types.DeleteJobDocument,
    "\n  query GetSentApplications {\n    getSentApplications {\n      id\n      status\n      message\n      createdAt\n      job {\n        id\n        title\n        category\n        createdAt\n        company {\n          id\n          name\n          description\n          website\n        }\n      }\n    }\n  }\n": types.GetSentApplicationsDocument,
    "\n  query GetReceivedApplications($jobId: ID!) {\n    getReceivedApplications(jobId: $jobId) {\n      id\n      message\n      status\n      createdAt\n      updatedAt\n      candidate {\n        id\n        name\n        email\n      }\n      job {\n        id\n        title\n      }\n    }\n  }\n": types.GetReceivedApplicationsDocument,
    "\n  query GetApplications($jobId: ID!) {\n    getApplications(jobId: $jobId) {\n      job {\n        id\n        location\n        status\n        title\n        description\n        createdAt\n        category\n        employmentType\n        salaryRange\n        company {\n          id\n          name\n        }\n      }\n      applications {\n        id\n        status\n        createdAt\n        updatedAt\n        candidate {\n          id\n          email\n          name\n        }\n      }\n    }\n  }\n": types.GetApplicationsDocument,
    "\n  query GetCompany($id: ID!) {\n    company(id: $id) {\n      id\n      name\n      website\n      description\n    }\n  }\n": types.GetCompanyDocument,
    "\n  query GetJobs {\n    jobs {\n      id\n      title\n      location\n      employmentType\n      category\n      salaryRange\n      company {\n        id\n        name\n        website\n        description\n      }\n      status\n      createdAt\n      description\n    }\n  }\n": types.GetJobsDocument,
    "\n  query GetJob($id: ID!) {\n    job(id: $id) {\n      id\n      title\n      location\n      employmentType\n      category\n      salaryRange\n      company {\n        id\n        name\n        website\n        description\n      }\n      status\n      createdAt\n      description\n      updatedAt\n      isApplied\n    }\n  }\n": types.GetJobDocument,
    "\n  query GetCurrentUser {\n    getCurrentUser {\n      id\n      name\n      email\n      role\n\n      # company {\n      #   id\n      #   name\n      #   description\n      #   website\n      # }\n\n      # postedJobs {\n      #   id\n      #   title\n      #   createdAt\n      #   category\n      #   employmentType\n      # }\n\n      # applications {\n      #   id\n      #   createdAt\n      #   message\n      #   status\n      #   job {\n      #     id\n      #     title\n      #     company {\n      #       id\n      #       name\n      #     }\n      #   }\n      # }\n    }\n  }\n": types.GetCurrentUserDocument,
    "\n  query FetchCandidateDashboard {\n    getCurrentUser {\n      id\n      applications {\n        id\n        createdAt\n        message\n        status\n        job {\n          id\n          title\n          company {\n            id\n            name\n          }\n        }\n      }\n    }\n  }\n": types.FetchCandidateDashboardDocument,
    "\n  query FetchEmployerDashboard {\n    getCurrentUser {\n      id\n      company {\n        id\n        name\n        description\n        website\n      }\n\n      postedJobs {\n        id\n        title\n        description\n        createdAt\n        category\n        location\n        employmentType\n        salaryRange\n        applicationCount\n      }\n    }\n  }\n": types.FetchEmployerDashboardDocument,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = graphql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function graphql(source: string): unknown;

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment JobFields on Job {\n    id\n    title\n    location\n    employmentType\n    category\n    salaryRange\n    company {\n      id\n      name\n      website\n      description\n    }\n    status\n    createdAt\n    description\n  }\n"): (typeof documents)["\n  fragment JobFields on Job {\n    id\n    title\n    location\n    employmentType\n    category\n    salaryRange\n    company {\n      id\n      name\n      website\n      description\n    }\n    status\n    createdAt\n    description\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation ApplyForJob($input: ApplyForJobInput!) {\n    applyForJob(input: $input) {\n      id\n      job {\n        id\n        title\n        company {\n          id\n          name\n        }\n      }\n      status\n      createdAt\n    }\n  }\n"): (typeof documents)["\n  mutation ApplyForJob($input: ApplyForJobInput!) {\n    applyForJob(input: $input) {\n      id\n      job {\n        id\n        title\n        company {\n          id\n          name\n        }\n      }\n      status\n      createdAt\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation RegisterUser($input: RegisterInput!) {\n    register(input: $input) {\n      token\n      user {\n        id\n        name\n        email\n        role\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation RegisterUser($input: RegisterInput!) {\n    register(input: $input) {\n      token\n      user {\n        id\n        name\n        email\n        role\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation LoginUser($input: LoginInput!) {\n    login(input: $input) {\n      token\n      user {\n        id\n        name\n        email\n        role\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation LoginUser($input: LoginInput!) {\n    login(input: $input) {\n      token\n      user {\n        id\n        name\n        email\n        role\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation LogoutUser {\n    logout\n  }\n"): (typeof documents)["\n  mutation LogoutUser {\n    logout\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation RegisterCompany($input: RegisterCompanyInput!) {\n    registerCompany(input: $input) {\n      id\n      name\n      website\n      description\n    }\n  }\n"): (typeof documents)["\n  mutation RegisterCompany($input: RegisterCompanyInput!) {\n    registerCompany(input: $input) {\n      id\n      name\n      website\n      description\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation UpdateCompany($input: UpdateCompanyInput!) {\n    updateCompany(input: $input) {\n      id\n      name\n      website\n      description\n    }\n  }\n"): (typeof documents)["\n  mutation UpdateCompany($input: UpdateCompanyInput!) {\n    updateCompany(input: $input) {\n      id\n      name\n      website\n      description\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation CreateJob($input: CreateJobInput!) {\n    createJob(input: $input) {\n      id\n      title\n      location\n      employmentType\n      category\n      salaryRange\n      status\n      createdAt\n      updatedAt\n      description\n      applicationCount\n      isApplied\n    }\n  }\n"): (typeof documents)["\n  mutation CreateJob($input: CreateJobInput!) {\n    createJob(input: $input) {\n      id\n      title\n      location\n      employmentType\n      category\n      salaryRange\n      status\n      createdAt\n      updatedAt\n      description\n      applicationCount\n      isApplied\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation UpdateJob($input: UpdateJobInput!) {\n    updateJob(input: $input) {\n      id\n      title\n      location\n      employmentType\n      category\n      salaryRange\n      status\n      createdAt\n      updatedAt\n      description\n      applicationCount\n    }\n  }\n"): (typeof documents)["\n  mutation UpdateJob($input: UpdateJobInput!) {\n    updateJob(input: $input) {\n      id\n      title\n      location\n      employmentType\n      category\n      salaryRange\n      status\n      createdAt\n      updatedAt\n      description\n      applicationCount\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation DeleteJob($id: ID!) {\n    deleteJob(id: $id)\n  }\n"): (typeof documents)["\n  mutation DeleteJob($id: ID!) {\n    deleteJob(id: $id)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetSentApplications {\n    getSentApplications {\n      id\n      status\n      message\n      createdAt\n      job {\n        id\n        title\n        category\n        createdAt\n        company {\n          id\n          name\n          description\n          website\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetSentApplications {\n    getSentApplications {\n      id\n      status\n      message\n      createdAt\n      job {\n        id\n        title\n        category\n        createdAt\n        company {\n          id\n          name\n          description\n          website\n        }\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetReceivedApplications($jobId: ID!) {\n    getReceivedApplications(jobId: $jobId) {\n      id\n      message\n      status\n      createdAt\n      updatedAt\n      candidate {\n        id\n        name\n        email\n      }\n      job {\n        id\n        title\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetReceivedApplications($jobId: ID!) {\n    getReceivedApplications(jobId: $jobId) {\n      id\n      message\n      status\n      createdAt\n      updatedAt\n      candidate {\n        id\n        name\n        email\n      }\n      job {\n        id\n        title\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetApplications($jobId: ID!) {\n    getApplications(jobId: $jobId) {\n      job {\n        id\n        location\n        status\n        title\n        description\n        createdAt\n        category\n        employmentType\n        salaryRange\n        company {\n          id\n          name\n        }\n      }\n      applications {\n        id\n        status\n        createdAt\n        updatedAt\n        candidate {\n          id\n          email\n          name\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetApplications($jobId: ID!) {\n    getApplications(jobId: $jobId) {\n      job {\n        id\n        location\n        status\n        title\n        description\n        createdAt\n        category\n        employmentType\n        salaryRange\n        company {\n          id\n          name\n        }\n      }\n      applications {\n        id\n        status\n        createdAt\n        updatedAt\n        candidate {\n          id\n          email\n          name\n        }\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetCompany($id: ID!) {\n    company(id: $id) {\n      id\n      name\n      website\n      description\n    }\n  }\n"): (typeof documents)["\n  query GetCompany($id: ID!) {\n    company(id: $id) {\n      id\n      name\n      website\n      description\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetJobs {\n    jobs {\n      id\n      title\n      location\n      employmentType\n      category\n      salaryRange\n      company {\n        id\n        name\n        website\n        description\n      }\n      status\n      createdAt\n      description\n    }\n  }\n"): (typeof documents)["\n  query GetJobs {\n    jobs {\n      id\n      title\n      location\n      employmentType\n      category\n      salaryRange\n      company {\n        id\n        name\n        website\n        description\n      }\n      status\n      createdAt\n      description\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetJob($id: ID!) {\n    job(id: $id) {\n      id\n      title\n      location\n      employmentType\n      category\n      salaryRange\n      company {\n        id\n        name\n        website\n        description\n      }\n      status\n      createdAt\n      description\n      updatedAt\n      isApplied\n    }\n  }\n"): (typeof documents)["\n  query GetJob($id: ID!) {\n    job(id: $id) {\n      id\n      title\n      location\n      employmentType\n      category\n      salaryRange\n      company {\n        id\n        name\n        website\n        description\n      }\n      status\n      createdAt\n      description\n      updatedAt\n      isApplied\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetCurrentUser {\n    getCurrentUser {\n      id\n      name\n      email\n      role\n\n      # company {\n      #   id\n      #   name\n      #   description\n      #   website\n      # }\n\n      # postedJobs {\n      #   id\n      #   title\n      #   createdAt\n      #   category\n      #   employmentType\n      # }\n\n      # applications {\n      #   id\n      #   createdAt\n      #   message\n      #   status\n      #   job {\n      #     id\n      #     title\n      #     company {\n      #       id\n      #       name\n      #     }\n      #   }\n      # }\n    }\n  }\n"): (typeof documents)["\n  query GetCurrentUser {\n    getCurrentUser {\n      id\n      name\n      email\n      role\n\n      # company {\n      #   id\n      #   name\n      #   description\n      #   website\n      # }\n\n      # postedJobs {\n      #   id\n      #   title\n      #   createdAt\n      #   category\n      #   employmentType\n      # }\n\n      # applications {\n      #   id\n      #   createdAt\n      #   message\n      #   status\n      #   job {\n      #     id\n      #     title\n      #     company {\n      #       id\n      #       name\n      #     }\n      #   }\n      # }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query FetchCandidateDashboard {\n    getCurrentUser {\n      id\n      applications {\n        id\n        createdAt\n        message\n        status\n        job {\n          id\n          title\n          company {\n            id\n            name\n          }\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  query FetchCandidateDashboard {\n    getCurrentUser {\n      id\n      applications {\n        id\n        createdAt\n        message\n        status\n        job {\n          id\n          title\n          company {\n            id\n            name\n          }\n        }\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query FetchEmployerDashboard {\n    getCurrentUser {\n      id\n      company {\n        id\n        name\n        description\n        website\n      }\n\n      postedJobs {\n        id\n        title\n        description\n        createdAt\n        category\n        location\n        employmentType\n        salaryRange\n        applicationCount\n      }\n    }\n  }\n"): (typeof documents)["\n  query FetchEmployerDashboard {\n    getCurrentUser {\n      id\n      company {\n        id\n        name\n        description\n        website\n      }\n\n      postedJobs {\n        id\n        title\n        description\n        createdAt\n        category\n        location\n        employmentType\n        salaryRange\n        applicationCount\n      }\n    }\n  }\n"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;