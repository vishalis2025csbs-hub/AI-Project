import {io} from "socket.io-client";
 //connect React to backend
 const socket=io("http://localhost:5000",{
    withCredentials: true
 });
 //Connect to backend
     socket.on("connect",() =>{
       console.log("Connected to server:",socket.id);
     });
     //check connection error
     socket.on("conect_error",(error)=>{
       console.log("Connection error:",error.message);
     });
 export default socket;