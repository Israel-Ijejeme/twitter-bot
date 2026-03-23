import { TwitterApi } from "twitter-api-v2";
import dotenv from "dotenv";
dotenv.config();

const client = new TwitterApi({
    appKey: process.env.API_KEY,
    appSecret: process.env.API_SECRET,
    accessToken: process.env.ACCESS_TOKEN,
    accessSecret: process.env.ACCESS_SECRET,
});

const tweet = async () => {
    try{
        await client.v2.tweet('JS bot project: Hello World!!');
        console.log('A tweet was just sent')
    } catch(err){
        console.log('An error occured: ', err);
    }
}

tweet();