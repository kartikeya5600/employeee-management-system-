import { useState } from "react";

function UserAdd(){
    const [name,setName]=useState("");
    const [age,setAge]=useState("");
    const [email,setEmail]=useState(" ");

     const createUser=async()=>{
console.log(name,age,email);
const url ="http://localhost:3000/users"
let response = await fetch(url,{
    method:'Post',
     headers: {                 
      "Content-Type": "application/json"
    },
    body:JSON.stringify({name,age,email})
});
response = await response.json();

if(response){
    alert("new user added")
}else{
    alert("not applicable!!")
}
    }
    return( <div className="user-edit-container">
        <div  className="user-edit-box" style={{ display: "flex", flexDirection: "column", gap: "20px", width: "250px" }}>
        <h1>Add new user to the database</h1>
        
        <input type="text" onChange={(e)=>setName(e.target.value)} placeholder=" enter name" />
      
        <input type="text" onChange={(e)=>setAge(e.target.value)} placeholder=" enter age" />
  
        <input type="text" onChange={(e)=>setEmail(e.target.value)} placeholder=" enter email" />
        
        <button onClick={createUser}>submit</button>
        
        </div>
        </div>
    );
}
export default UserAdd;