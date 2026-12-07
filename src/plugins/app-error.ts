import Elysia from "elysia";

export class AppError extends Error {
  constructor(
    public status: number,
    message: string,
    public code: string,
  ) {
    super(message);
    this.name = "AppError";
  }

  static badRequest(message = "Bad request") {
    return new AppError(400, message, "BAD_REQUEST");
  }

  static unauthorized(message = "Unauthorized") {
    return new AppError(401, message, "UNAUTHORIZED");
  }

  static forbidden(message = "Forbidden") {
    return new AppError(403, message, "FORBIDDEN");
  }

  static notFound(message = "Resource not found") {
    return new AppError(404, message, "NOT_FOUND");
  }

  static conflict(message = "Conflict") {
    return new AppError(409, message, "CONFLICT");
  }

  static unprocessableEntity(message = "Unprocessable entity") {
    return new AppError(422, message, "UNPROCESSABLE_ENTITY");
  }

  static internal(message = "Internal server error") {
    return new AppError(500, message, "INTERNAL_SERVER_ERROR");
  }
}

export const errorPlugin = new Elysia({ name: "error-plugin" }).onError(
  ({ error, set }) => {
    if (error instanceof AppError) {
      set.status = error.status;

      return {
        code: error.code,
        message: error.message,
      };
    }

    console.error(error);

    set.status = 500;

    return {
      code: "INTERNAL_SERVER_ERROR",
      message: "Internal server error",
    };
  },
);
