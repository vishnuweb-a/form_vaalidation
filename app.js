const express =  require('express');
const app = express();
const path = require('path');
const form = require("./form");

app.set("view engine", "ejs");

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/',(req,res)=>{
  res.send(("hello vishnu"));
})
app.get('/form',(req,res)=>{
  res.render('index');
})
app.post('/submit', async (req,res)=>{
  const data =  form(req.body)
 const result = await form.create({
    name : data.name,
    age_user : data.age_user,
    password_user : data.password_user
 });
 res.send(result);
 })


app.listen(3000,()=>{
  console.log("server is running on port 3000");
})

