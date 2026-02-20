import {Client, Account, Databases, ID, Query} from 'appwrite'

const client =new Client();

client
.setEndpoint('https://fra.cloud.appwrite.io/v1')
.setProject('69901f900012b4029a93')

//services
export const account=new Account(client);
export const databases=new Databases(client);
export {ID, Query};

export const DATABASE_ID='6991aef700230f3979e7';
export const COLLECTIONS={
    USERS:'users',
    POSTS:'posts',
    COMMENTS:'comments'
}