const mongoose = require('mongoose');
mongoose.connect('mongodb://localhost:27017/formDemo');
const formSchema = new mongoose.Schema({
  name : String,
  age_user : Number,
  password_user :String
});
module.exports = mongoose.model('Form',formSchema);


