'use client'

import { useState } from "react";
import { useRouter } from "next/navigation";

import { registerUser } from "@/services/auth";

export default function RegisterPage() {
    const [name, setName]=useState('');
    const [email, setEmail]=useState('');
    const [password, setPassword]=useState('');
    const [confirmPassword, setConfirmPassword]=useState('');
    const [error, setError]=useState('');
    const [loading, setLoading]=useState(false);
    const [success, setSuccess]=useState(false);

    const router= useRouter();

    const handleSubmit = async(e)=>{
        e.preventDefault();
        setError('')

        if(password!==confirmPassword) {
            setError('password do not match');

            return
        }

        if(password.length<8) {
            setError('password must be 8 character');

            return
        }

        setLoading(true);

        const result = await registerUser(email, password, name);

        if(result.success) {
            setSuccess(true);
            setTimeout(()=>{
                router.push('/')
            }, 2000)
        }else {
            setError(result.error)
        }
        setLoading(false)

    };


    if(success) {
        return (
            <div style={{textAlign:'center'}}>
                <h2>Registration successful</h2>
                <p>Redirecting to Home...</p>

                
            </div>
        )
    }

return (
    <div style={{textAlign:'center',maxWidth:'400px',margin:'0 auto',backgrounColor:'green'}}>
        <h2>Register new user</h2>
        <form onSubmit={handleSubmit}>
          <label>Name:</label>
        <input
         type="text"
         value={name}
         onChange={(e)=>
            setName(e.target.value)
         }

         required
         style={{
            width:'100%',
            padding:'8px',
            border:'2px solid #044408fd',
            borderRadius:'6px'

         }}
        />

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
            border:'2px solid #044408fd',
            borderRadius:'6px'
         }}
        />
        
        <label>Password:</label>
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
            border:'2px solid #044408fd',
            borderRadius:'6px'
          }}
        />

        <label>Confirm password:</label>
        <input
         type="password"
         value={confirmPassword}
         onChange={(e)=>
            setConfirmPassword(e.target.value)
         }
         required
         style={{
            width:'100%',
            padding:'8px',
            border:'2px solid #044408fd',
            borderRadius:'6px'
         }}
        />

        {error &&(
            <div>
                {error}
            </div>
        )}
         
        <button
         type="submit"
         disabled={loading}
         style={{
            width:'100%',
            padding:'10px',
            backgroundColor:loading ? 'white':'green'
         }}
        
        >
             {loading ? 'Registering..':'Register'}
        </button>
        </form>

        <p>Already have an account?</p>

        <a href="/login">
          login
        </a>
    </div>
)


}