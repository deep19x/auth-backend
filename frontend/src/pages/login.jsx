import { useState } from "react";

export default function Login(){

    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");

    const handleLogin = async(e) => {
        e.preventDefault();

        const res = await fetch("http://localhost:5000/api/auth/login",{
            method:"POST",
            headers:{
                "Content-Type":"application/json",
            },
            credentials:"include",
            body: JSON.stringify({email,password}),
        });

        const data = await res.json();
        console.log(data);
    }


    return (
        <div>
            <form onSubmit={handleLogin}>
                <input type="email" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
                <input type="password" placeholder="password" value={password} onChange={(e)=>setPassword(e.target.value)} />
                <button type="submit">Login</button>
            </form>
        </div>
    )
}