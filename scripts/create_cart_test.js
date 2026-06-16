const mongoose = require('mongoose');
const { cartModel } = require('../src/models/cartModel');
(async()=>{
  try{
    await mongoose.connect('mongodb://localhost:27017/e-ecommoric');
    const userId = '6a318daf19dd065adb411712';
    const objId = new mongoose.Types.ObjectId(userId);
    const cart = await cartModel.create({ userID: objId, totalprice: 0, itmes: [], status: 'active' });
    console.log('created cart:', cart);
    await mongoose.disconnect();
  }catch(e){
    console.error('create error:', e);
    process.exit(1);
  }
})();
