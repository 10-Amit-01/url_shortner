const redis = require("redis");


const redisClient = redis.createClient({
    url: process.env.REDIS_URL,
});

redisClient.on("error", (err) => {
    console.log("Redis error", err);
})

const conncetRedis = async () => {
    try {
        await redisClient.connect();
        console.log("Connected to Redis");
    } catch (err) {
        console.log(err);
    }
}

module.exports = { conncetRedis, redisClient };
