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
    // const Newuser={
    //     id:users.length+1,
    //     name:req.body.name,
    //     email:req.body.email
    // };
    users.push(req.body);
    res.status(201).json(users);

});

app.put('/api/users/:id',(req,res)=>{
    const user=users.find(u => u.id == parseInt(req.params.id));
    if(!user) return res.status(404).json({message:'user not found'});
    user.name=req.body.name;
    user.email=req.body.email;
    res.json(users);
});

app.delete('/api/users/:id',(req,res)=>{
    const userIndex=users.findIndex(u => u.id == parseInt(req.params.id));
    if(userIndex == -1) return res.status(404).json({message:'user not found'});
    users.splice(userIndex,1);
    res.json(users);
});
app.listen(3000,()=>{
    console.log('server started at port 3000');
})
                    