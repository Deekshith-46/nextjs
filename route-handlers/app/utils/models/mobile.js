const { default: mongoose } = require("mongoose");

const MobileSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true,
        unique:true
    },
    model:{
        type:String,
        required:true,
        unique:true
    },
    price:{
        type:Number,
        required:true
    }
}, {timestamps:true})

const MobileModal = mongoose.models['mobile'] || mongoose.model('mobile', MobileSchema);
export default MobileModal;