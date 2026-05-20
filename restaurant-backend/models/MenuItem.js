const mongoose = require("mongoose");

const menuItemSchema = new mongoose.Schema(
    {
        name:  {type:String, required: true, trim: true, unique: true},
        price: {type: Number, required: true, min: 0},
        desc:  {type: String, default: "", trim: true},
        img:   {type: String, default: ""},
        tag:   {type: String, default: ""},
        available: {type:Boolean, default: true},
    },
    {timestamps: true}
);

module.exports = mongoose.model("MenuItem", menuItemSchema);