import { account,ID } from "@/lib/appwrite";

export async function registerUser(email, password, name) {
    try{
        console.log('registering user:',email);

        const user= await account.create(
            ID.unique(),
            email,
            password,
            name
        );

        console.log('user created successfully')

        await loginUser(email, password);

        return {success:true, userId: user.$id}
    }catch(error) {
        console.log('Registeration error:', error || error.message)

        return {
            success:false,
            error: error.message || 'Registration failed. Try different email'
        }
    }
    
}

export async function loginUser(email, password) {
    try {
        
        console.log('loggin in:', email)

        const session = await account.createEmailPasswordSession(email, password);
        console.log('session created', session.$id)

        const user = await account.get();

        console.log('loggin in as:', user.name, user.email)

        return {
            success: true,
            user: {
                id: user.$id,
                email: user.email,
                name: user.name
            }
        }
    } catch (error) {
        console.log('login error:', error || error.message)

        return {
            success:false,
            error: error.message || 'login failed. check email or password'
        }
    }
}

export async function logoutUser() {
    try {
        await account.deleteSession('current');
        console.log('logged out successfully')

        return {
            success: true
        }
    } catch (error) {
        return {
            success: false,
            error: error.message
        }
    }
}

export async function getCurrentUser() {
    try {
        const user = await account.get();
        console.log('current user:', user.email, user.name)

        return {
            success: true,
            user: {
                id: user.$id,
                email: user.email,
                name: user.name
            }
        }
    } catch (error) {
       console.log('No use logged in') 

       return {
        success: true,
        error:"No user logged in"
       }
    }
}

export async function checkAuthStatus() {
    try {
        await account.get();
    } catch (error) {
       return false
    }
}