import {databases, DATABASE_ID, COLLECTIONS,ID, Query} from '@/lib/appwrite';

//1.create A new post.
export async function createPost(userId,userEmail, userName, content){
    try {
        console.log('create post for user:', userId);

        const post=await databases.createDocument(
            DATABASE_ID,
            COLLECTIONS.POSTS,
            ID.unique(),
            {
                userId,
                userEmail,
                userName,
                content,
                $createdAt:new Date().toISOString()
            }
        );

        console.log('post created with id:',post.$id);
        return {success:true, post};
    } catch (error) {
        console.log('create post error:',error.message);
        return {success:false, error:error.message};
        
    }
}

//2.Get All Posts(Newest First).

export async function getAllPosts() {
    try {
        console.log('Fetching all posts:');

        const posts=await databases.listDocuments(
            DATABASE_ID,
            COLLECTIONS.POSTS,
            [
                Query.orderDesc('$createdAt') //Newest first
            ]
        );

        console.log('Found ${posts.total} posts');
        return {
            success:true,
            posts:posts.documents
        };
    } catch (error) {
       console.log('Get posts error:', error.message);
       return {success: false, error: error.message};
    }
}
//3.GET POSTS BY USER
export async function getUserPosts(userId){
    try {
        console.log('fetching posts for user:', userId);

        const posts=await databases.listDocuments(
            DATABASE_ID,
            COLLECTIONS.POSTS,
            [
                Query.equal('userId', userId),
                Query.orderDesc('$createdAt')
            ]
        );

        return{success:true,
               posts:posts.documents};
        
    } catch (error) {
        console.log('get user posts error:',error.message);
        return{success:false, error:error.message};
        
    }
}

//4.DELETE A POST.
export async function deletePost(postId){
    try {
        console.log('delete post', postId);

        await databases.deleteDocument(
            DATABASE_ID,
            COLLECTIONS.POSTS,
            postId
        );

        console.log('post deleted');
        return{success:true};
    } catch (error) {
        console.log('delete post error:', error.message);
        return{success:false, error:error.message};
    }
}
