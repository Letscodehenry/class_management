const express = require(`express`);
const app = express()
const PORT = 3000;

app.use(express.json());

let users = [
    {id:1, lastName:'caliwanagan',firstName:'henry',section:'BSIT-4A',status:'p'},
    {id:2, lastName:'caliwanagan',firstName:'henrieta',section:'BSIT-4A',status:'a'}
];

app.get(`/users`,(req,res)=>{
    const{lastName,firstName,section,status}=req.body;

    const userIndex = users.findIndex(user=> user.firstName === firstName && user.lastName === lastName);

    if(userIndex !== -1){
        users[userIndex].status = status;
        console.log('Updated attendance for ${lastName}${firstName} to:${status}');
        res.status(200).json({message:`attendance for ${lastName} ${firstName} has been updated to ${status}`});

    }
    else{
        const newUser={
            id:users.lenght+1,
            lastName,
            section,
            status
        };
        user.push(newUser);
        console.log(`New user added:${lastName} ${firstName} with status:${status}`);
        res.status(201).jason({message:`New student ${lastName} ${firstName} has been added with status ${status}`});

    };
});

app.get(`/user`,(req,res)=>{
    res.status(200).json(users);
});

app.get(`/`,(req,res)=>{
    res.send(`Server is up and running!`);
});

app.listen(PORT,()=>{
    console.log(`Server is running at http://localhost:${PORT} `);
});
