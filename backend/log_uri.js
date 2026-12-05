const dotenv = require('dotenv');
dotenv.config();
console.log('FULL_URI_START');
console.log(process.env.MONGO_URI);
console.log('FULL_URI_END');
