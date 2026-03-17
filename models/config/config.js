require("dotenv").config();

const config = {};
config.SERVER = process.env.MONGO_SERVER || "";
config.USERNAME = process.env.MONGO_USERNAME || "";
config.PASSWORD = process.env.MONGO_PASSWORD || "";
config.DATABASE = process.env.MONGO_DATABASE || "Project2600";

module.exports = config;
