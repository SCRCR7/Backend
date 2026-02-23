// two thing run server and connectDb
const app = require('./src/app');
const connectDb = require('./src/config/database');
require
require('dotenv').config() 




connectDb();
app.listen(3000,()=>{
    console.log("Server is running on port 3000");
})