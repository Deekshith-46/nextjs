const { default: mongoose } = require("mongoose");

const laptopScheme = new mongoose.Schema({
    lapName:{
        type:String,
        required:true
    },
    lapModel:{
        type:String,
        required:true
    },
    lapPrice:{
        type:Number,
        required:true
    }
},{timestamps:true});

const LaptopModal = mongoose.models['laptop'] || mongoose.model('laptop', laptopScheme);
export default LaptopModal;