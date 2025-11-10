// server/test-setup/db.js
process.env.MONGOMS_LOGLEVEL = 'error';
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

let mongoServer;

module.exports.connect = async () => {
  mongoServer = await MongoMemoryServer.create({
    binary: { downloadDir: './mongo-binaries' }, // cached binary
  });
  const uri = mongoServer.getUri();

  await mongoose.connect(uri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    serverSelectionTimeoutMS: 30000, // 30s timeout
  });
};

module.exports.clearDatabase = async () => {
  if (mongoose.connection.readyState === 1) {
    const collections = mongoose.connection.collections;
    for (const key in collections) {
      await collections[key].deleteMany({});
    }
  }
};

module.exports.closeDatabase = async () => {
  if (mongoose.connection.readyState !== 0) {
    try {
      await mongoose.connection.dropDatabase();
    } catch (err) {
      // Ignore if already dropped
    }
    await mongoose.connection.close();
  }
  if (mongoServer) await mongoServer.stop();
};
