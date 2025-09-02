const mongoose = require('mongoose');
mongoose.connect("mongodb+srv://mohitbalaji2005_db_user:bitsathy@cluster0.hu29czl.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0").then(()=>{
    console.log("mongodb connected....");
}).catch((error)=>{
    console.log({message : "mongodb not connected...." , error});
})

  