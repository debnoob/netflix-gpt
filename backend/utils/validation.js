import express from 'express';
import cors from 'cors';
import { schemaModel } from './db.js'
const app = express();
app.use(express.json());
app.use(cors());
app.post('/register', async (req, res) => {
    const { email,password,fullname } = req.body;
    try {
        const newUser = new schemaModel({fullname : fullname , email : email , password : password });
       await newUser.save();
        res.send("successfully saved to db");
        
    } catch (error) {
        res.send("error");
        
    }
    




})
app.post('/login' , async(req,res)=>{
    const { email,password } = req.body;
    try {
        const user = await schemaModel.findOne({email});
        if(!user){
            return res.json({ ok : false , error : "Wrong email does not match in database"});
        }
        if(user.password != password){
            return res.json({ ok : false , error : "Passwords dont match"});
        }
        else{
            console.log("Saved");
          return   res.send("Successfully logged in");
        }
        
    } catch (error) {

      return  res.send("error");

        
    }

})
app.listen(3000,()=> {
    console.log("listening");

}

);

