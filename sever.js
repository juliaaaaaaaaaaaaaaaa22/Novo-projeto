const http = require("http");
const app = require("./app");
require("doenv").config('./ .env')

const server = http.createServer(app);

server.listen(process.env.PORTA_API || 3000, ()=> {
    console.log("Express rodando na porta 3000..", process.env.PORTA_API || 3000);
});