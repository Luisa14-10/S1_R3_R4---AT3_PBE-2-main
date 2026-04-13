import 'dotenv/config';
import express from "express";
import routes from './routes/routes.js';

const app = express();
app.use(express.json());
app.use('/', routes);

const SERVER_PORT = process.env.SERVER_PORT;
console.log(process.env.SERVER_PORT);

app.listen(SERVER_PORT, ()=>{
    console.log(`Servidor rodando em: http://localhost:${SERVER_PORT}`);
})