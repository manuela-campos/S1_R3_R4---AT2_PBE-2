import { Router } from "express";
import { ProfessorController } from "../controllers/professor.controller";


const professorController = new ProfessorController();
const professorRoutes = Router();

professorRoutes.get('/professor', professorController.selecionarTodos);
professorRoutes.get('/professor/:id', professorController.selecionarId);
professorRoutes.post('/professor', professorController.criar);
professorRoutes.patch('/professor', professorController.editar);
professorRoutes.delete('/professor', professorController.excluir)

export default professorRoutes;