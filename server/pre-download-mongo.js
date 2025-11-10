// server/pre-download-mongo.js
const { MongoMemoryServer } = require('mongodb-memory-server');

(async () => {
  console.log('Downloading MongoDB binary...');
  await MongoMemoryServer.create({
    binary: { downloadDir: './mongo-binaries' },
  });
  console.log('MongoDB binary downloaded!');
})();
