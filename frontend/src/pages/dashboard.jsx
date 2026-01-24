import { useEffect,useState } from "react";

export default function Dashboard(){
    const [data,setData] = useState(null);
    const [error,setError] = useState("");

    useEffect(()=>{
        const fetchProtected = async() => {
            try{
                const res = await fetch("http://localhost:5000/api/auth/me",{
                    credentials:"include",
                });

                if(!res.ok){
                    throw new Error("Not Authenticated");
                }

                const result = await res.json();
                setData(result);
            } catch (error) {
                setError(error.message);
            }
        };

        fetchProtected();
    },[]);

    if(error){
        return <h2>{error}</h2>
    }

    if(!data){
        return <h2>Loading...</h2>
    }

    return (
        <div>
            <h1>Dashboard</h1>
            <p>{data.message}</p>
            <pre>{JSON.stringify(data.user,null,2)}</pre>
        </div>
    );
}