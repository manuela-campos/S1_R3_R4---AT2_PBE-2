import { RowDataPacket } from "mysql2";
import { Pessoa } from "../models/pessoa.model";

export class Professor extends Pessoa {
  private _idProfessor?: number;
  private _disciplina: string;
  private _cargaHoraria: number;

  constructor(
    nome: string,
    email: string,
    disciplina: string,
    cargaHoraria: number,
    idProfessor: number
  ) {
    super(nome, email);

    this._idProfessor = idProfessor;
    this._disciplina = disciplina;
    this._cargaHoraria = cargaHoraria;
  }

  public get IdProfessor(): number | undefined {
    return this._idProfessor;
  }

  get Disciplina(): string {
    return this._disciplina;
  }

  public get CargaHoraria(): number  {
    return this._cargaHoraria;
  }

  public static criar(
    nome: string,
    email: string,
    disciplina: string,
    cargaHoraria: number,
    idAluno: number
  ): Professor {
    return new Professor(nome,
      email,
      disciplina,
      cargaHoraria, idAluno);
  }

  // update
  public static editar( nome: string,
    email: string,
    disciplina: string,
    cargaHoraria: number, idAluno: number) {
    return new Professor(nome,
      email,
      disciplina,
      cargaHoraria, idAluno);
  }

  public mostrarDados(): string {
    return `mostrarDados() | Disciplina: ${this._disciplina} | Carga Horária: ${this._cargaHoraria}`;
  }

  inserir(): Professor {
   return this;
 }
 
  alterar(): Professor {
   return this;
 }
}