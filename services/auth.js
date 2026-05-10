import { account,ID } from "@/lib/appwrite";

//Registering a new user.
export async function registerUser(name,email,password){
    try{
        console.log('Registering user:',email);
        const user=await account.create(
            ID.unique(),
            name,
            email,
            password
        );
        console.log('user successfully created');
        await loginUser(email,password);
        return {success:true, userId:user.$id};

    }catch(error){
        console.log('registering error:',error || error.message);
        return{
            success:false,
            error:error.message || 'Registeration failed .Try different email.'
        }
    }
}
//creating login user.
export async function loginUser(email,password){
    try {
        console.log('Login in user:',email);
        const session=await account.createEmailPasswordSession(email,password);
        console.log('session created',session.$id);

        const user=await account.get();
        console.log('login as',user.name,user.email);
        return {success:true,
            user:{
                id:user.$id,
                name:user.name,
                email:user.email
            }
        }
    }catch(error){
        console.log('login error:',error.message);
        return {success:false,
                error:error.message || 'Login failed. Check your passord and email.'
        }
    }
}
//Logout user.
export async function logoutUser(){
    try {
        await account.deleteSession('current');
        console.log('logged out successfully');
        return{
            success:true
        }
    }catch(error){
        return{
            success:false,
            error:error.message
        }
    }
}
//Get current user.
export async function getCurrentUser(){
    try {
        const user=await account.get();
        console.log('current user:',user.name,user.email);
        return{
            success:true,
            user:{
                id:user.$id,
                name:user.name,
                email:user.email
            }
        }
    }catch(error){
        console.log('No user logged in');
        return{
            success:false,
            error:'No user logged in'
        }
    }
}

//check if user is authenticated.
export async function checkAuthStatus(){
    try {
        await account.get();
    }catch(error){
        return {
            success:false
        }
    }
}