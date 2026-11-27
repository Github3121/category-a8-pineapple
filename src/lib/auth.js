import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";

const client = new MongoClient("mongodb://mdsani3121_db_user:R2MwNyRzCaLTkgq2@ac-upcpecv-shard-00-00.noafspl.mongodb.net:27017,ac-upcpecv-shard-00-01.noafspl.mongodb.net:27017,ac-upcpecv-shard-00-02.noafspl.mongodb.net:27017/?ssl=true&replicaSet=atlas-137gsg-shard-0&authSource=admin");
const db = client.db('QurbaniHat');
export const auth = betterAuth({
    database: mongodbAdapter(db, {
        client,
    }),
    emailAndPassword: {    
        enabled: true
    } 
});