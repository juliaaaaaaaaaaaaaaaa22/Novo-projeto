const db = require('../../mongo');

exports.createCollection = async(req,res,next)=>{
    try{
        const collectionName = req.boby.collecion_name;

        const client = mongo.connectDB();
        await client.createCollection(collectionName)

        return res.status(201).send({"mensagem": "Collection criada com sucesso"})

    } catch (error) {
        return res.status(500).send({"error": error});
    }
}