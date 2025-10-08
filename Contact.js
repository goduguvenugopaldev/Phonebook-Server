const mongoose = require("mongoose");

// schema and model creating for contacts

const contactsSchema = new mongoose.Schema({
  fullName: {
    type: String,
    require: true,
  },
  phoneNumber: {
    type: Number,
    require: true,
  },
});

const Contact = mongoose.model("Contact", contactsSchema);

module.exports = Contact;
