const { InvalidData } = require("../errors/zod.errors");

const validateData = (dto) => {
    return (req, res, next) => {
        try {
            const result = dto.safeParse(req.body);

            if (!result.success) {
                const errors = result.error.issues.map(err => ({
                    field: err.path.join("."),
                    message: err.message
                }));
                throw InvalidData(400, "Invalid Data", errors);
            }

            req.body = result.data;

            next();
        }
        catch (error) {
            next(error);
        }
    };
};

module.exports = { validateData };
