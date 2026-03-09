const express = require ('express');
const app = express();
const bodyParser = require('bodyParcer');

app.use((req,res,next) => {
    res.header("Accesss-Control-Allow-Origin", "*");
    res.header(
        "Acess-Control-Allow-Headers",
        "origin, X-Requested-With, Content-Type, Accept, Authorization"
    );

    if (req.method === "OPTIONS") {
        res.header("Acess-control-Allow-Methods", "PUT, POST, PATCH DELETE, GET");
        return res.status(200).json({});
    }
    next();
});

app.use((req,res, next) => {
    const error = new Error ('Not found...');
    error.status = 404;
    next(error);
});

app.use ((error,req,res) => {
    res.status(error.status || 500);
    res.json ({
        error:{
            message: error.message
        }
    });
});

module.exports = app;