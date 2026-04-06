import { Router } from "express";
import clienteController from "../controllers/clienteController.js";

const clienteRoutes = Router();

clienteRoutes.post('/', clienteController.criar);
clienteRoutes.get('/', clienteController.selecionar);
clienteRoutes.put('/', clienteController.atualizar);
clienteRoutes.delete('/:id', clienteController.deletar);

export default clienteRoutes;