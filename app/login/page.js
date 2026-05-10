'use client'

import { useState } from "react"
import { useRouter } from "next/navigation"

import { loginUser } from "@/services/auth";


export default function LoginPage() {
    const [email, setEmail]=useState('');
    const [password, setPassword]=useState('');
    const [error, setError]=useState('');
    const [loading, setLoading]=useState(false);

    const router=useRouter();

    const handleSubmit= async(e)=> {
        e.preventDefault();
        setError('');
        setLoading(true);

       

        const result= await loginUser(email, password);

        if(result.success) {
            router.push("/")
        }else {
            setError(result.error)
        }
        setLoading(false);
    };
        
    return (
        <div style={{textAlign:'center',maxWidth:'400px',margin:'0 auto',backgrounColor:'green'}}>
            <h2>Login</h2>

            <form onSubmit={handleSubmit}>
                <div style={{marginBottom:'15px'}}>
                 <label>Email:</label>
                 <input
                  type="email"
                  value={email}
                  onChange={(e)=>
                    setEmail(e.target.value)
                 }

                 required
                 style={{
                    width:'100%',
                    padding:'8px',
                    border:'2px solid #055a4fe7',
                    borderRadius:'6px'
                  }}
                 />
                </div>
                
                <div style={{marginBottom:'15px'}}>
                  <label>Password</label>
                <input
                 type="password"
                 value={password}
                 onChange={(e)=>
                    setPassword(e.target.value)
                 }

                 required
                 style={{
                    width:'100%',
                    padding:'8px',
                    border:'2px solid #055a4fe7',
                    borderRadius:'6px'
                 }}
                />
                </div>
                
                {error && (
                    <div style={{color:'red', marginBottom:'15px',padding:'10px',backgroundColor:'#ffe6e6'}}>
                        {error}
                    </div>
                )}

                <button
                 type="submit"
                 disabled={loading}
                 style={{
                    width:'100%',
                    padding:'10px',
                    backgroundColor:loading ? '#ccc':'#0070f3',color:'white'
                 }}

                >
                    {loading ? 'Logging in..': 'Login'}
                </button>
            </form>

            <div style={{marginTop:'20px',textAlign:'center'}}>
                <p>Don't have an account?<a href="/register">Register</a></p>
            </div>
        </div>
    )

};