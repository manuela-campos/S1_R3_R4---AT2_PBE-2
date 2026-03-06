import { ProfessorRepository } from "../repository/professor.repository";
import { Professor } from "../models/professor.model";
import { log } from "console";

export class ProfessorService{
    // A service precisa de um repository, se ninguém passar um repository, ela cria um automaticamente
    constructor(private _repository = new ProfessorRepository()){}
    // Vai chamar o repositório, executar a findAll e retorna as categorias do banco
        async selecionarTodos(){
            return await this._repository.findAll();
        }

        async selecionarId(idProfessor:number){
            return await this._repository.selectById(idProfessor);
        }

        async criar(nomeProfessor:string, emailProfessor: string, disciplina: string, cargaHoraria:number, idProfessor: number) {
            const professores = Professor.criar(nomeProfessor, emailProfessor, disciplina, cargaHoraria, idProfessor);
            return await this._repository.create(professores);
        }
        async editar(nomeProfessor:string, emailProfessor: string, disciplina: string, cargaHoraria:number, idProfessor: number){
            const professor = Professor.editar(nomeProfessor, emailProfessor, disciplina, cargaHoraria, idProfessor);
            return await this._repository.update(idProfessor, professor);
        }
        async excluir(idProfessor:number){
            return await this._repository.delete(idProfessor);
        }
}