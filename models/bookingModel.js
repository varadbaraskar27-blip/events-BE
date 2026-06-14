let { MongoClient, ObjectId } = require("mongodb");
let url= process.env.MONGO_URL;
let addBooking=(obj,res)=>{
    let client = new MongoClient(url);
    let db = client.db("Mern");
    let collect = db.collection("events")
    collect.insertOne(obj)
    .then((result)=>res.send("Success"))
    .catch((err)=>res.send(err))
    .finally(()=>client.close())
}

let getAllBooking=(res)=>{
    let client = new MongoClient(url);
    let db = client.db("Mern");
    let collect = db.collection("events")
    collect.find().toArray()
    .then((result)=>res.send(result))
    .catch((err)=>res.send(err))
    .finally(()=>client.close())

}
let updateBooking=(id,data,res)=>{
    let client = new MongoClient(url);
    let db = client.db("Mern");
    let collect = db.collection("events")
    collect.updateOne({_id: new ObjectId (id)},{$set:data})
    .then((result)=>res.send(result))
    .catch((err)=>res.send(err))
    .finally(()=>client.close())
}
let deleteBooking=(id,data,res)=>{
    let client = new MongoClient(url);
    let db = client.db("Mern");
    let collect = db.collection("events")
    collect.deleteOne({_id: new ObjectId (id)},{$set:data})
    .then((result)=>res.send(result))
    .catch((err)=>res.send(err))
    .finally(()=>client.close())
}

module.exports = { addBooking,getAllBooking,updateBooking,deleteBooking};
