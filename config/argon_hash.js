const argon = require("argon2");

const createHash = async  (value) => {
    const hashValue = await argon.hash(value,{
        type: argon.argon2id
    })
    return hashValue;
}

module.exports = {createHash};