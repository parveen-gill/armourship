require('dotenv').config();
const express=require('express');
const cors=require('cors');
const { dbConnection } =require('./database/db');

const bodyParser = require('body-parser')
const app=express();


const PORT=process.env.PORT || 3000;
app.use(bodyParser.json());
app.use(cors());
app.use(cors(
    {
      origin:"http://localhost:3000",
      methods:"GET,PUT,POST,DELETE" ,
      allowedHeaders:"Content-Type,Authorization"   
    }
))



dbConnection();
app.listen(PORT,()=>{
    console.log(`Server is running on PORT ${PORT}`)
})
