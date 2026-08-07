import { GraphQLError } from 'graphql';

export class NotFoundError extends GraphQLError {
  constructor(id: string) {
    super(`Application with id "${id}" not found`, {
      extensions: { code: 'NOT_FOUND' },
    });
  }
}

export class ValidationError extends GraphQLError {
  constructor(message: string) {
    super(message, {
      extensions: { code: 'BAD_USER_INPUT' },
    });
  }
}
