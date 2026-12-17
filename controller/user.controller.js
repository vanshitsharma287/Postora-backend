const userService = require("../service/user.service");

class UserController {
  constructor() {
    this._userService = userService;
  }

  create = async (req, res) => {
    try{
      await this._userService.create(data);
    } catch(error){
      res.status(500).json("Internal server error");
    }
    
  }


}
module.exports = new UserController()