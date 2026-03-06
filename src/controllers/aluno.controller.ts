import { Request, Response } from "express";
import { AlunoService } from "../services/aluno.services";

export class AlunoController{
    constructor (private _service = new AlunoService()){}

    selecionarTodos = async (req: Request, res:Response) => {
        try {
            const alunos = await this._service.selecionarTodos();
            res.status(200).json({alunos})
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
            const idAluno = Number(req.params.idAluno);
            console.log(idAluno);
            const consulta = await this._service.selecionarId(idAluno);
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
            const {nomeAluno,emailAluno, matricula, curso, mediaFinal} = req.body;
            const novo = await this._service.criar(nomeAluno,emailAluno, matricula, curso, mediaFinal);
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
            const {nomeAluno,emailAluno, matricula, curso, mediaFinal} = req.body;
            const idAluno = Number(req.query.idAluno)
            const alterado = await this._service.editar(nomeAluno,emailAluno, matricula, curso, mediaFinal, idAluno);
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
            const idAluno = Number(req.query.idAluno)
            const exclusao = await this._service.excluir(idAluno);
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