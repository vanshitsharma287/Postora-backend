class Settings {
    constructor() {
        this.config = {
            "databaseUrl": process.env.DATABASE_URL,
            "jwtSecret": process.env.JWT_SECRET
        }
    }

    getConfig (name)  {
       return this.config[name];
    }
}
module.exports = new Settings()