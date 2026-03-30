import express from 'express'

const app =express()
const PORT=process.env.PORT || 5000

app.get('/',(req,res)=>{
    res.status(200).json({message:"Hello from DevOps intern app! "})
})

app.get('/health',(req,res)=>{
    res.status(200).json({status:"ok"})
})


app.use((req,res)=>{
    res.status(404).json({error:"Not Found"})
})

const server=app.listen(PORT,'0.0.0.0',()=>{
    console.log(`server is runing on PORT: ${PORT}`)
})


process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully...');
  server.close(() => process.exit(0));
});

export default server