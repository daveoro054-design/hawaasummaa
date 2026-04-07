'use client'

import { useState, useEffect } from "react"
import { getCurrentUser, logoutUser } from "@/services/auth"


export default function Home() {
  const [user, setUser]=useState(null);
  const [loading, setLoading]=useState(true);

  

  useEffect(()=>{
    checkUser();
  }, [])

  const checkUser= async()=>{
    const result = await getCurrentUser();

    if(result.success) {
      setUser(result.user)
    }

    setLoading(false)
  }

  const handlelogOut = async()=>{
    await logoutUser();
    setUser(null)
  }

  return (
    <div style={{textAlign:'center'}}>
     
      {loading ? (
        <p>checking Authentication...</p>
      ) : user ? (
        <div>
           <h1>Welcome to hawaasummaa social media!</h1>
          <h2>logged in</h2>
          <p>Name:{user.name}</p>
          <p>Email:{user.email}</p>
          <p>User ID:{user.id}</p>
          <button
           onClick={handlelogOut}
            style={{
            width:'100%',
            padding:'10px',
            backgroundColor: loading ? '#ccc':'#0070f3',
            color:'white'
           }}
          
          >
            Logout
          </button>
          <div style={{marginTop:'20px'}}>
            <a href="/posts" style={{color:'green'}}>
              View posts
            </a>
          </div>
        </div>
      ) : (
        <div>
          <h2>Not logged in</h2>
          <p>please login or register to continue</p>

          <div style={{textAlign:'center',border:'2px solid',padding:'30px', margin:'0 auto',maxWidth:'250px',minHeight:'15vh',border:'2px solid #044408fd',borderRadius:'6px',backgroundColor:'#d9edf1',boxShadow:'5px'}}>
           
            <a href="/login" style={{color:'green'}}>
              LOGIN
            </a>


            <h3 style={{color:'black'}}>Register</h3>


            <a href="/register" style={{color:'green',padding:'20px'}}>
              Sign Up
            </a>
          </div>
        </div>
      ) }
    </div>
  )
}