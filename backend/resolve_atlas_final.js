const dns = require('dns');
dns.setServers(['8.8.8.8']);

const targets = [
  'ac-2ztcpcy-shard-00-00.1ucxoeo.mongodb.net',
  'ac-2ztcpcy-shard-00-01.1ucxoeo.mongodb.net',
  'ac-2ztcpcy-shard-00-02.1ucxoeo.mongodb.net'
];

async function resolveAll() {
  for (const target of targets) {
    try {
      const addresses = await new Promise((resolve, reject) => {
        dns.lookup(target, { all: true }, (err, addr) => err ? reject(err) : resolve(addr));
      });
      console.log(`${target} -> ${addresses.map(a => a.address).join(', ')}`);
    } catch (err) {
      console.error(`Error for ${target}: ${err.message}`);
    }
  }
}

resolveAll();
