let mongoose=require("mongoose");
let express=require("express")
let cors=require("cors")

let app=express();
app.use(cors())
app.use(express.json())

app.listen(2222,()=>{
    console.log("server is running in the 2222 port")
})

app.post("/mydetails", async (req, res) => {
  try {
    let userobject = new usermodel({
      firstName: req.body.firstName,
      lastName: req.body.lastName,
      email: req.body.email,
      password: req.body.password,
      mobileNumber: req.body.mobileNumber
    });
  if(req.body.firstName && req.body.lastName && req.body.email && req.body.password && req.body.mobileNumber){
  await userobject.save(); 
    console.log(" Data inserted successfully");

    res.json({ status: "success", msg: "Data inserted successfully" });
  }
  else{
    console.log("insert data fully")
  }
    
  } catch (err) {
    console.log(" Error inserting data:", err);
    res.status(500).json({ status: "error", msg: "Database insert failed" });
  }
});



let userschema=new mongoose.Schema({
    firstName:String,
    lastName:String,
    email:String,
    password:String,
    mobileNumber:Number
})
let usermodel=new mongoose.model("bhava",userschema,"mydetails")





let myfunction=async()=>{
    try{
       mongoose.connect("mongodb+srv://bhavanarayanachukka:narayana123@cluster0.2ybtcaq.mongodb.net/MERN2506?retryWrites=true&w=majority&appName=Cluster0")
       console.log("connected to database successfully")
      
    }
    catch(err){
        console.log("something is went wrong plz check the url of database")
    }
}
myfunction()
   