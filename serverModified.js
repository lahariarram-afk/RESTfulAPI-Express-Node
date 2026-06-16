const express=require('express');
const app=express();
app.use(express.json());
const users=[
    {
        id:1,
        name:'alice',
        email:'alice@gmail.com'
    },
    {
        id:2,
        name:'mike',
        email:'mike@gmail.com'
    }
]
app.get('/api/users',(req,res)=>{
    res.send(users);
});
app.get('/api/users/:id',(req,res)=>{
    const user=users.find(u => u.id == parseInt(req.params.id));
    if(!user) return res.status(404).json({message:'user not found'});
    res.json(user);
})
app.post('/api/users',(req,res)=>{
    const Newuser={
        id:users.length>0 ? users[users.length-1].id+1:1,
        ...req.body
    };
    users.push(Newuser);
    res.status(201).send("user added");

});

app.put('/api/users/:id',(req,res)=>{
    const id=req.params.id;
    const user=req.body;
    const index=users.findIndex(u => u.id == id);
    if(index == -1) return res.status(404).json({message:"user not found"});
    users[index]={...users[index],...user};
    res.send("user updated");
});

app.delete('/api/users/:id',(req,res)=>{
    const userIndex=users.findIndex(u => u.id == parseInt(req.params.id));
    if(userIndex == -1) return res.status(404).json({message:'user not found'});
    users.splice(userIndex,1);
    res.send("user deleted");
});
app.listen(3000,()=>{
    console.log('server started at port 3000');
})
                    