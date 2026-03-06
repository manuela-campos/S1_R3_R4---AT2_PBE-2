import { Router } from "express";
import { AlunoController } from "../controllers/aluno.controller";


const alunoController = new AlunoController();
const alunoRoutes = Router();

alunoRoutes.get('/aluno', alunoController.selecionarTodos);
alunoRoutes.get('/aluno/:id', alunoController.selecionarId);
alunoRoutes.post('/aluno', alunoController.criar);
alunoRoutes.patch('/aluno', alunoController.editar);
alunoRoutes.delete('/aluno', alunoController.excluir)

export default alunoRoutes;