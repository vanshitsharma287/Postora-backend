const User = require("../model/user.model");
const {createHash} = require("../config/argon_hash");

class UserService {
    constructor() {
       this._repo = User
    }

    create = async (data) => {
      const {password, ...rest} = data;
      const hashPassword = await createHash(password);
      const user = new this._repo({...rest, password: hashPassword})
      await user.save();
    }

}
module.exports= new UserService()