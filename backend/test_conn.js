const mongoose = require('mongoose');
const dotenv = require('dotenv');
const dns = require('dns');
dotenv.config();

// DNS Override for Atlas shards
const dnsMap = {
  'cluster0-shard-00-00.1ucxoeo.mongodb.net': '13.127.182.204',
  'cluster0-shard-00-01.1ucxoeo.mongodb.net': '13.232.148.19',
  'cluster0-shard-00-02.1ucxoeo.mongodb.net': '13.127.104.225'
};

const originalLookup = dns.lookup;
dns.lookup = (hostname, options, callback) => {
  if (typeof options === 'function') {
    callback = options;
    options = {};
  }
  if (dnsMap[hostname]) {
    console.log(`🔍 DNS Override: ${hostname} -> ${dnsMap[hostname]}`);
    return callback(null, dnsMap[hostname], 4);
  }
  return originalLookup(hostname, options, callback);
};

mongoose.set('debug', true);
const uri = process.env.MONGO_URI;
console.log('Testing URI:', uri ? uri.substring(0, 20) + '...' : 'UNDEFINED');

mongoose.connect(uri)
  .then(() => {
    console.log('✅ Success!');
    process.exit(0);
  })
  .catch(err => {
    console.error('❌ Failed:', err);
    process.exit(1);
  });
