import { AlunoRepository } from "../repository/aluno.repository";
import { Aluno } from "../models/aluno.model";
import { log } from "console";

export class AlunoService {
  constructor(private _repository = new AlunoRepository()) {}
  // Vai chamar o repositório, executar a findAll e retorna as categorias do banco
  async selecionarTodos() {
    return await this._repository.findAll();
  }
  async selecionarId(idAluno: number) {
    return await this._repository.selectById(idAluno);
  }

  async criar(
    nomeAluno: string,
    emailAluno: string,
    matricula: string,
    curso: string,
    mediaFinal: number
  ) {
    const alunos = Aluno.criar(
      nomeAluno,
      emailAluno,
      matricula,
      curso,
      mediaFinal
  );
    return await this._repository.create(alunos);
  }
  async editar(
    nomeAluno: string,
    emailAluno: string,
    matricula: string,
    curso: string,
    mediaFinal: number,
    idAluno: number,
  ) {
    const alunos = Aluno.editar(
      nomeAluno,
      emailAluno,
      matricula,
      curso,
      mediaFinal,
      idAluno
    );
    return await this._repository.update(idAluno, alunos);
  }
  async excluir(idAluno: number) {
    return await this._repository.delete(idAluno);
  }
}
