const User=require('../model/User');

//register a new user
const registerUser=async(req,res) =>{
    const{name,email,password }=req.body;
    try{
        const existingUser=await User.findOne({email});
        if(existingUser){
            return res.status(400).json({message: 'User already exists'  });
        }
        const newuser= new User({name, email, password });
        await newuser.save();
        res.status(201).json({message: 'User registered successfully'  });
     } catch(error){
        res.status(500).json({message: 'server error'});
     }
};
