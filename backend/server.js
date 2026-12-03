require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();
app.use(cors());

app.use(express.json());

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

db.connect((err) => {
    
    if (err) {
        console.error("MySQL connection failed:", err);
        return;
    }

    console.log("Connected to MySQL!");
});





app.post("/api/transactions", (req, res) => {
            
            
         if (!req.body.description || req.body.description.trim() === "" || typeof req.body.description!=="string" ) {
            // console.log("invalid discription")
            return res.status(400).json({ message: "Invalid description" });

                }

        if (!req.body.amount || typeof req.body.amount !== "number" || req.body.amount <= 0 ) {
            return res.status(400).json({ message: "Invalid amount" });
                }

        if (!req.body.type || req.body.type !== "income" && req.body.type !== "expense") {
            return res.status(400).json({ message: "Invalid type" });
                }

        if (!req.body.date || req.body.date.trim() === "") {
            return res.status(400).json({ message: "Invalid date" });
                } 
        if(isNaN(new Date(req.body.date).getTime())){
            return res.status(400).json({
                message: "invalid Date"
            });
        }
        
               
    db.query( `INSERT INTO transactions (description, amount, type, date) VALUES (?,?,?,?)`,
                [
                    req.body.description,
                    req.body.amount,
                    req.body.type,
                    req.body.date
                ],
                (err, result) => {
                if(err){
                    console.error(err)
                    return res.status(500).json({
                        message: "Database error"

                    })
                } 
                res.status(201).json({
                    message:"Transaction successfully created",
                    id:result.insertId
                })
            

                    }
                )
       


});
app.get("/api/transactions", (req,res) =>{

    db.query("SELECT * FROM transactions", (err,result) => {
            if(err){

            }
            res.json(result);
    }

    )
    
})
app.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
});