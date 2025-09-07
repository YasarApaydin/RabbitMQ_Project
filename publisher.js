const amqp = require("amqplib");
const message = {
description : "Bu bir test mesajıdır."
};

const queueName = process.argv[2] || "HelloQouen";

const data = require("./data.json");


connect_rabbitmq();



async function  connect_rabbitmq() {
    try{
    const connect = await amqp.connect("amqp://localhost:5672");
    const channel = await connect.createChannel();
    const assertion = await channel.assertQueue(queueName);


    data.forEach(i => {
               message.description =i.id;
    channel.sendToQueue(queueName,Buffer.from(JSON.stringify(message)));

    console.log("Gönderilen Mesaj: ",i.id);
    });

/* Interval*/
/*
    setInterval(() => {

        message.description = new Date().getTime() + "- Bu bir test mesajıdır.";
    channel.sendToQueue(queueName,Buffer.from(JSON.stringify(message)));

console.log("Gönderilen Mesaj: ",message);
    }, 1000);
*/



    
    }catch(err){
console.log("Error",err);


    }

}