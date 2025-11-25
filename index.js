import express from "express"
import cors from "cors"


const app = express()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended : true}))

const blogs = [
  {
    id: 1,
    title: "The Power of Consistency in Coding",
    content: "Learning to code is less about speed and more about consistency. Even practicing 1 hour daily can be more effective than long irregular sessions.",
    author: "Akash Patel",
    date: "2025-08-18"
  },
  {
    id: 2,
    title: "Why JavaScript is Everywhere",
    content: "From frontend to backend, mobile apps to servers, JavaScript has become the backbone of modern development. Its ecosystem makes it impossible to ignore.",
    author: "Akash Patel",
    date: "2025-08-17"
  },
  {
    id: 3,
    title: "Balancing Theory and Practice",
    content: "Reading about programming concepts is good, but building projects is what makes them stick. The best way to learn is by doing.",
    author: "Akash Patel",
    date: "2025-08-16"
  },
  {
    id: 4,
    title: "The Rise of AI Tools in Development",
    content: "AI is not replacing developers, but helping them code faster and smarter. The real winners are those who know how to use these tools effectively.",
    author: "Akash Patel",
    date: "2025-08-15"
  },
  {
    id: 5,
    title: "Why Beginners Struggle with Debugging",
    content: "Most beginners find debugging hard because they panic when they see errors. Debugging is simply problem-solving, step by step, with patience.",
    author: "Akash Patel",
    date: "2025-08-14"
  }
];


app.get("/blogs",(req,res)=>{
    res.json(blogs)
})
app.get("/newblog", (req, res) => {
  res.json(blogs);  // shows blogs at /newblog
})


app.post("/newblog",(req,res)=>{
  console.log(req.body)
  blogs.push(req.body)
  res.status(200).json({msg :"blog Added"})
  //res.send("hello")
})


app.listen(8080,()=>{
    console.log("server run at 8080")
})