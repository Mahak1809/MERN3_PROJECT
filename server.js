import express from 'express';
import cors from 'cors';
const app = express();
app.use(cors());
app.use(express.json());
let users = [];
app.post("/",(request,response)=>{
    const { name , email , password, dob} = request.body;
    users.push({
        name,
        email,
        password,
        dob
    });
    console.log(users);
    
    response.send("User Registered Successfully");
})

app.post("/login",(request,response)=>{
    const {email,password}=request.body;
    const user = users.find((data)=>{
          return data.email === email && data.password === password;
    });
    if(user){
        response.json({
            success:true,
            message:"Login Successful"
        });
    } else {
        response.json({
            success:false,
            message:"Invalid Credentials"
        });
    }
});
app.listen(3000,()=>{
    console.log("Connection established successfully!!");
})