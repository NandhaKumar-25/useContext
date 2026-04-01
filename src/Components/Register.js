import { useState } from "react";

function Register(){
    const[form,setForm]=useState({
        username:"",
        password:""
    });

    const handlerChange=(e)=>{
        setForm({
            ...form,
            [e.target.name]:e.target.value
        });
    };

    const handleSubmit=(e)=>{
        e.preventDefault();
        localStorage.setItem("userData",JSON.stringify(form));
        alert("Registered successfully!");
    };

    return(
        <form onSubmit={handleSubmit}>
            <h2>Register</h2>

            <input
            type="text"
            name="username"
            placeholder="Username"
            onChange={handlerChange}
            />

            <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handlerChange}
            />

            <button type="submit">Register</button>

        </form>
    );
}
export default Register;