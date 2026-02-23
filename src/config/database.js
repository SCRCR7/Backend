const mongoose = require('mongoose');


async function connectDb(){
   await mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        console.log("Connected To Db");
    })
}


module.exports = connectDb