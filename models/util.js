(() => {
  const MongoClient = require("mongodb").MongoClient;
  const connection = require("./config/config");
  const Log = require("./log.js");
  let mongoClient = undefined;
  //-------------------------------------------------------------------------
  /**
   * Connection Strings
   */
  //-------------------------------------------------------------------------
  //----------------------------------------------------------------

  const redactUri = (uri) => uri.replace(/:\/\/([^:]+):([^@]+)@/, "://$1:****@");

  const getMongoClient = (local = true) => {
    const localUri = process.env.MONGODB_LOCAL_URI || `mongodb://127.0.0.1:27017/${connection.DATABASE}`;
    const remoteUri = process.env.MONGODB_URI || `mongodb+srv://${connection.USERNAME}:${connection.PASSWORD}@${connection.SERVER}/${connection.DATABASE}?retryWrites=true&w=majority`;

    let uri = local ? localUri : remoteUri;

    // If remote configuration is missing, safely fall back to local.
    if (!local && (!connection.SERVER || !connection.USERNAME || !connection.PASSWORD) && !process.env.MONGODB_URI) {
      uri = localUri;
    }

    console.log(`Connection String<<${redactUri(uri)}`);
    if (!mongoClient) {
      mongoClient = new MongoClient(uri);
    }
    return mongoClient;
    // return new MongoClient(uri)
  };
  //-------------------------------------------------------------------------
  /**
   * Data Manipulation Language (DML) functions
   */
  //-------------------------------------------------------------------------
  //find matching documents
  const find = async (collection, query) => {
    return collection
      .find(query)
      .toArray()
      .catch((err) => {
        console.log("Could not find ", query, err.message);
      });
  };
  //delete matching documents
  const deleteMany = async (collection, query) => {
    return collection.deleteMany(query).catch((err) => {
      console.log("Could not delete many ", query, err.message);
    });
  };
  //delete one matching document
  const deleteOne = async (collection, query) => {
    return collection.deleteOne(query).catch((err) => {
      console.log("Could not delete one ", query, err.message);
    });
  };
  //insert data into our collection
  const insertMany = async (collection, documents) => {
    return collection
      .insertMany(documents)
      .then((res) => console.log("Data inserted with IDs", res.insertedIds))
      .catch((err) => {
        console.log("Could not add data ", err.message);
        if (!(err.name === "BulkWriteError" && err.code === 11000)) throw err;
      });
  };
  const insertOne = async (collection, document) => {
    return await collection
      .insertOne(document)
      .then((res) => console.log("Data inserted with ID", res.insertedId))
      .catch((err) => {
        console.log("Could not add data ", err.message);
        if (!(err.name === "BulkWriteError" && err.code === 11000)) throw err;
      });
  };
  //-------------------------------------------------------------------------

  const logRequest = async (req, res, next) => {
    const client = util.getMongoClient();
    client
      .connect()
      .then((conn) => {
        console.log("\t|inside connect()");
        console.log("\t|Connected successfully to MongoDB!");

        let collection = client.db().collection("Requests");
        let log = Log(req.method, req.url, req.query, res.statusCode);
        //console.log(log)
        util.insertOne(collection, log);
      })
      .catch((err) => console.log(`\t|Could not connect to MongoDB Server\n\t|${err}`))
      .finally(() => {
        //client.close()
        //console.log('Disconnected')
      });
    next();
  };
  const util = {
    url: "localhost",
    port: 27017,
    database: connection.DATABASE,
    collections: ["logs", "posts", "users", "roles"],
    getMongoClient: getMongoClient,
    logRequest: logRequest,
    find: find,
    insertOne: insertOne,
    insertMany: insertMany,
    deleteMany,
    deleteOne,
  };
  const moduleExport = util;
  if (typeof __dirname != "undefined") module.exports = moduleExport;
})();
