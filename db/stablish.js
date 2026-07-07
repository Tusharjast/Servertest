const mongoose = require('mongoose');


async function conntecDB() {

    try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log('Database connected successfully');
    }
    catch(err){
        console.log(err);
    }


}


module.exports = conntecDB;