import { Request, Response } from "express";
import { ProfessorService } from "../services/professor.services";

export class ProfessorController{
    constructor (private _service = new ProfessorService()){}

    selecionarTodos = async (req: Request, res:Response) => {
        try {
            const professores = await this._service.selecionarTodos();
            res.status(200).json({professores})
        } catch (error: unknown) {
            console.error(error);
            if(error instanceof Error){
                return res.status(500).json({message: 'Ocorreu um erro no servidor', errorMessage: error.message});
            }
            res.status(500).json({message: 'Ocorreu um erro no servidor', errorMessage: 'Erro desconhecido'});
        }
    }

    selecionarId = async (req: Request, res:Response) => {
        try {
            
            const idProfessor = Number(req.params.idProfessor);
            console.log(idProfessor);
            const consulta = await this._service.selecionarId(idProfessor);
            console.log(consulta)
            res.status(200).json({consulta})
        } catch (error: unknown) {
            console.error(error);
            if(error instanceof Error){
                return res.status(500).json({message: 'Ocorreu um erro no servidor', errorMessage: error.message});
            }
            res.status(500).json({message: 'Ocorreu um erro no servidor', errorMessage: 'Erro desconhecido'});
        }
    }

    criar = async (req: Request, res:Response) => {
        try {
            const {nomeProfessor,emailProfessor, disciplina, cargaHoraria } = req.body;
            const idProfessor = Number(req.params.id);
            const novo = await this._service.criar(nomeProfessor, emailProfessor, disciplina, cargaHoraria, idProfessor);
            res.status(201).json({novo})
        } catch (error: unknown) {
            console.error(error);
            if(error instanceof Error){
                return res.status(500).json({message: 'Ocorreu um erro no servidor', errorMessage: error.message});
            }
            res.status(500).json({message: 'Ocorreu um erro no servidor', errorMessage: 'Erro desconhecido'});
        }
    }

    editar = async (req: Request, res:Response) => {
        try {
            const {nomeProfessor, emailProfessor, disciplina, cargaHoraria} = req.body;
            const idProfessor = Number(req.query.id)
            const alterado = await this._service.editar(nomeProfessor, emailProfessor, disciplina, cargaHoraria,idProfessor);
            res.status(200).json({alterado})
        } catch (error: unknown) {
            console.error(error);
            if(error instanceof Error){
                return res.status(500).json({message: 'Ocorreu um erro no servidor', errorMessage: error.message});
            }
            res.status(500).json({message: 'Ocorreu um erro no servidor', errorMessage: 'Erro desconhecido'});
        }
    }

    excluir = async (req: Request, res:Response) => {
        try {
            // const {id} = req.params;
            const idProfessor = Number(req.query.idProfessor)
            const exclusao = await this._service.excluir(idProfessor);
            res.status(200).json({exclusao})
        } catch (error: unknown) {
            console.error(error);
            if(error instanceof Error){
                return res.status(500).json({message: 'Ocorreu um erro no servidor', errorMessage: error.message});
            }
            res.status(500).json({message: 'Ocorreu um erro no servidor', errorMessage: 'Erro desconhecido'});
        }
    }
}