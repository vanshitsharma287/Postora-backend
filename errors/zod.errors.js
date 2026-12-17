class ZodError extends Error {
    constructor(statusCode, message, errors = null) {
        super(message);

        this.statusCode = statusCode;
        this.name = "ZodError";
        this.errors = errors;
    }
}

class InvalidData extends ZodError {
    constructor(statusCode, message, errors) {
        super(statusCode, message, errors);
    }
}

module.exports = { ZodError, InvalidData };
