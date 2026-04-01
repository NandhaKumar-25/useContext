import { useContext, useState } from "react";
import { AuthContext } from "../Context/AuthContext";

function Login(){
    const[form,setForm]=useState({
        username:"",
        password:""
    });

    const {login}=useContext(AuthContext);

    const handleChange=(e)=>{
        setForm({
            ...form,
            [e.target.name]:e.target.value
        });
    };

    const handleSubmit=(e)=>{
        e.preventDefault();
        const stored=JSON.parse(localStorage.getItem("userData"));

        if(
            stored.username===form.username &&
            stored.password===form.password
        ){
            login(form);
        }else{
            alert("Invalid Credentials");
        }
    };

    return(
                <form onSubmit={handleSubmit}>
                    <h2>Login</h2>
        
                    <input
                    type="text"
                    name="username"
                    placeholder="Username"
                    onChange={handleChange}
                    />
        
                    <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    onChange={handleChange}
                    />
        
                    <button type="submit">Login</button>
        
                </form>
            );
        }
export default Login;
