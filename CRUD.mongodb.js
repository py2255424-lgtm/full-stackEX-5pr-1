//crud opration
use("CrudDb")
//CREATE

// db.createCollection("courses")

// db.courses.insertOne({
//     name:"prince kumar",
//     price: 3,
//     assigment: 3,
//     project: 23,
// })
// db.courses.insertMany([
   
//    { name: "Prince Kumar",
//     price: 3,
//     assignment: 3,
//     project: 23
//   },
//   {
//     name: "Riya Sharma",
//     price: 4,
//     assignment: 5,
//     project: 18
//   },
//   {
//     name: "Amit Verma",
//     price: 2,
//     assignment: 4,
//     project: 21
//   },
//   {
//     name: "Sneha Patel",
//     price: 5,
//     assignment: 2,
//     project: 25
//   },
//   {
//     name: "Rahul Singh",
//     price: 3,
//     assignment: 3,
//     project: 20
//   },
//   {
//     name: "Kavya Nair",
//     price: 4,
//     assignment: 5,
//     project: 22
//   },
//   {
//     name: "Arjun Mehta",
//     price: 3,
//     assignment: 4,
//     project: 19
//   },
//   {
//     name: "Neha Gupta",
//     price: 2,
//     assignment: 2,
//     project: 24
//   },
//   {
//     name: "Vikas Yadav",
//     price: 4,
//     assignment: 3,
//     project: 26
//   },
//   {
//     name: "Tanya Rao",
//     price: 5,
//     assignment: 4,
//     project: 27
//   }
  

// ]);

// // READ: 
//  let a = db.courses.findOne({price: 2}) 
//  console.log(a.toArray())

//   let b = db.courses.findOne({price: 2}) 
//  console.log(b)

// UPDATE
// db.courses.updateOne({price: 2},{$set:{price:100}})
//   db.courses.updateMany({price: 2},{$set:{price:1000}})
// delete:
db.courses.deleteOne({price:100})
 