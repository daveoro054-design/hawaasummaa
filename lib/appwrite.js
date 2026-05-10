import {Client, Account, Databases, ID, Query} from 'appwrite'

const client =new Client();

client
.setEndpoint('https://fra.cloud.appwrite.io/v1')
.setProject('6a00720a0008840acec5');

//services
export const account=new Account(client);
export const databases=new Databases(client);
export {ID, Query};

export const DATABASE_ID='6a0076000024726944d8';
export const COLLECTIONS={
    USERS:'users',
    POSTS:'posts',
    COMMENTS:'comments'
}