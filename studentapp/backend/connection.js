const mongoose=require('mongoose')
mongoose.connect("mongodb://blessyshibu:blessy@ac-h8sti0z-shard-00-00.kqnynqc.mongodb.net:27017,ac-h8sti0z-shard-00-01.kqnynqc.mongodb.net:27017,ac-h8sti0z-shard-00-02.kqnynqc.mongodb.net:27017/?ssl=true&replicaSet=atlas-13zm2e-shard-0&authSource=admin&appName=Cluster0")
 .then(() => {
    console.log('Connected!')

 })
 .catch((err) => {
    console.log(err)

 })
