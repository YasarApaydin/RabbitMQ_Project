const amqp = require("amqplib");
const queueName = process.argv[2] || "HelloQouen";
const data = require("./data.json");
connect_rabbitmq();



async function  connect_rabbitmq() {
    try{
    const connect = await amqp.connect("amqp://localhost:5672");
    const channel = await connect.createChannel();
    const assertion = await channel.assertQueue(queueName);
    console.log("Mesajlar dinleniyor...");
   channel.consume(queueName, message =>{
    const messageInfo = JSON.parse(message.content.toString());
    const userInfo = data.find(i => i.id == messageInfo.description);
    if(userInfo){
        console.log("İşlenen Kayıt",userInfo);
        channel.ack(message);
    }




   });


    
    }catch(err){
console.log("Error",err);


    }

}