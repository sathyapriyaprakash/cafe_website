const dns = require('dns');
dns.setServers(['8.8.8.8']);

const hosts = [
  'pcy-shard-00-00.1ucxoeo.mongodb.net',
  'pcy-shard-00-01.1ucxoeo.mongodb.net',
  'pcy-shard-00-02.1ucxoeo.mongodb.net'
];

async function resolve(host) {
  try {
    const cnames = await new Promise((resolve, reject) => {
      dns.resolveCname(host, (err, res) => err ? reject(err) : resolve(res));
    });
    console.log(`${host} CNAME -> ${cnames.join(', ')}`);
    for (const cname of cnames) {
      const ips = await new Promise((resolve, reject) => {
        dns.resolve4(cname, (err, res) => err ? resolve([]) : resolve(res));
      });
      if (ips.length > 0) console.log(`  ${cname} -> ${ips.join(', ')}`);
    }
  } catch (err) {
    // If not CNAME, try A directly
    try {
      const ips = await new Promise((resolve, reject) => {
        dns.resolve4(host, (err, res) => err ? reject(err) : resolve(res));
      });
      console.log(`${host} A -> ${ips.join(', ')}`);
    } catch (err2) {
      console.error(`Error resolving ${host}:`, err2.message);
    }
  }
}

async function start() {
  for (const host of hosts) {
    await resolve(host);
  }
}

start();
