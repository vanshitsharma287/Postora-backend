const {z} = require("zod");

const  createUserDto = z.object({
    firstName: z.string().trim(),
    lastName: z.string().trim(),
    email: z.email("ENVALID EMAIL ID").trim().toLowerCase(),
    password: z.string().trim().min(8,"Password must be atleast 8 character"),
})

module.exports = {createUserDto}
