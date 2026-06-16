const mongoose = require('mongoose');
(async()=>{
  try{
    await mongoose.connect('mongodb://localhost:27017/e-ecommoric');
    const carts = await mongoose.connection.db.collection('carts').find({ userID: { $type: 2 } }).toArray();
    console.log('string-userID carts count:', carts.length);
    console.log(JSON.stringify(carts, null, 2));
    await mongoose.disconnect();
  }catch(e){
    console.error(e);
    process.exit(1);
  }
})();
