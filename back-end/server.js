const express = require('express')
const cors = require('cors');
const db = require('mysql');

const app = express();
app.use(express.json());
app.use(cors());

const port = 5000;


const connection = db.createConnection({
        host:'localhost',
        user:'khuntunlar',
        password:'khuntunlar2024',
        database:"react_crud_part_one" 
});


/*
Page	        Limit	    (page - 1) * limit (Offset)	        Records Fetched
1	            5	            (1 - 1) * 5 = 0	                    1 - 5
2	            5	            (2 - 1) * 5 = 5	                    6 - 10
3	            5	            (3 - 1) * 5 = 10	                11 - 15
*/


// Fetch Data Including Pagination
// app.get('/user',(req,res)=>{
    
//     const page = parseInt(req.query.page) || 1;
//     const limit = parseInt(req.query.limit) || 5;
//     const offset = (page - 1) * limit;
    
//     const totalUsersQuery = "SELECT COUNT(*) AS total FROM users";

//     connection.query(totalUsersQuery,(err,totalResult)=>{

//         if (err) return res.status(500).json({ error: err });

//         const totalUsers = totalResult[0].total;
//         const totalPages = Math.ceil(totalUsers / limit);

//         const sql = "SELECT * FROM users LIMIT ? OFFSET ?";
//         connection.query(sql,[limit,offset],(err,result)=>{
//             if (err) return res.status(500).json({ error: err });

//             res.json({
//                 list:result,
//                 totalPages:totalPages,
//                 currentPage:page
//             });
//         });

//     });
    
// });


// Fetch Data Including Pagination And Live Search
app.get('/user',(req,res)=>{
    
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;
    const offset = (page - 1) * limit;

    const search = req.query.search ? `%${req.query.search}%` : "%";
    
    const totalUsersQuery = "SELECT COUNT(*) AS total FROM users WHERE username LIKE ? OR email LIKE ?";

    connection.query(totalUsersQuery,[search,search],(err,totalResult)=>{

        if (err) return res.status(500).json({ error: err });

        const totalUsers = totalResult[0].total;
        const totalPages = Math.ceil(totalUsers / limit);

        const sql = "SELECT * FROM users WHERE username LIKE ? OR email LIKE ? LIMIT ? OFFSET ?";
        connection.query(sql,[search,search,limit,offset],(err,result)=>{
            if (err) return res.status(500).json({ error: err });

            res.json({
                list:result,
                totalPages:totalPages,
                currentPage:page
            });
        });

    });
    
});


// Store Data
app.post('/user/store',(req,res)=>{
    const sql = "INSERT INTO users (username,email) VALUE(?,?)";
    const {username,email} = req.body;
    
    if(!username) return res.status(400).json({msg:"username is required"});
    if(!email) return res.status(400).json({msg:"email is required"});

    const emailRegex = /\S+@\S+\.\S+/;

    if(!emailRegex.test(email)){
        return res.status(400).json({msg:"Invalid email format"});
    }

    // Check Already Exist Email
    const checkEmail = "SELECT email FROM users WHERE email = ?";
    connection.query(checkEmail,[email],(err,result)=>{
        if (err) return res.status(500).json({ msg: "Database error", error: err });

        if (result.length > 0) {
            return res.status(400).json({ msg: "Email is already registered." });
        }


        const values = [
            username,
            email
        ];
    
        connection.query(sql,values,(err,result)=>{
            if(err) return res.status(500).json({message:err});
            res.status(201).json({msg:"User created successfully"});
        })


    }); 
    
});


// Edit Data
app.get('/user/edit/:id',(req,res)=>{
    const sql = "SELECT * FROM users WHERE id = ?";
    const id = req.params.id;
    connection.query(sql,[id],(err,result)=>{
        if(err) return res.status(500).json({msg:err});
        if(result.length == 0) return res.status(404).json({msg:"User not found"});
        res.json(result);
    })
    
});


// Update Data
app.put('/user/update/:id',(req,res)=>{
   
    const sql = "UPDATE users SET username = ?, email = ? WHERE id = ?";
    const {id} = req.params;
    const {username,email} = req.body;
    
    if(!username) return res.status(400).json({msg:"username is required"});
    if(!email) return res.status(400).json({msg:"email is required"});

    // Must Order Align Query Above username,email,id like that.
    const values = [
        username,
        email,
        id
    ];

    connection.query(sql,values,(err,result)=>{
        if(err) return res.status(500).json({message:err});
        if(result.affectedRows == 0) return res.status(404).json({msg:"User not found"});
        res.status(201).json({msg:"User created successfully"});
    })
    
});


// Delete Data
app.delete('/user/delete/:id',(req,res)=>{
    const {id} = req.params;
    const sql = "DELETE FROM users WHERE id = ?";
    connection.query(sql,[id],(err,result)=>{
        if(err) return res.status(500).json({msg:err});
        res.json(result);
    })
    
});


app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});