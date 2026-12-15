import { GraphQLError } from 'graphql';

type ApiErrorCode =
  | 'BAD_USER_INPUT' // Invalid input, duplicate email
  | 'UNAUTHENTICATED' // User is not logged in
  | 'FORBIDDEN' // User doesn't have permission
  | 'NOT_FOUND' // Requested resource doesn't exist
  | 'INTERNAL_SERVER_ERROR'; // Unexpected server error

class ApiError extends GraphQLError {
  constructor(message: string, code: ApiErrorCode = 'INTERNAL_SERVER_ERROR') {
    super(message, {
      extensions: {
        code,
      },
    });
    this.name = 'ApiError';
  }
}

export default ApiError;
