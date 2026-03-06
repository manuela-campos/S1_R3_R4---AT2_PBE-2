import { RowDataPacket } from "mysql2";
import { Pessoa } from "./pessoa.model";

export class Aluno extends Pessoa {
  private _idAluno?: number;
  private _matricula: string;
  private _curso: string;
  private _mediaFinal: number;

  constructor(
    nome: string,
    email: string,
    matricula: string,
    curso: string,
    mediaFinal: number,
    idAluno?: number,
  ) {
    super(nome, email);
    this._idAluno = idAluno;
    this._matricula = matricula;
    this._curso = curso;
    this._mediaFinal = mediaFinal;
  }

  // GETTERS
  public get IdAluno(): number | undefined {
    return this._idAluno;
  }

  get Matricula(): string {
    return this._matricula;
  }

  get Curso(): string {
    return this._curso;
  }

  get MediaFinal(): number {
    return this._mediaFinal;
  }

  // SETTERS
  set Matricula(valor: string) {
    const values = (valor ?? "").trim();
    // Regra simples: 4-20 caracteres alfanuméricos, hífen e barra permitidos
    const regex = /^[A-Za-z0-9\-\/]{4,20}$/;
    if (!regex.test(values)) {
      throw new Error(
        "Matrícula inválida. Use 4 a 20 caracteres (letras, números).",
      );
    }
    this._matricula = values;
  }

  set MediaFinal(valor: number) {
    if (Number.isNaN(valor) || valor < 0 || valor > 10) {
      throw new RangeError("Média final deve estar entre 0 e 10.");
    }
    this._mediaFinal = Math.round(valor * 100) / 100;
  }

  public static criar(
    nome: string,
    email: string,
    matricula: string,
    curso: string,
    mediaFinal: number,
  ): Aluno {
    return new Aluno(nome, email, matricula, curso, mediaFinal);
  }

  // update
  public static editar(
    nome: string,
    email: string,
    matricula: string,
    curso: string,
    mediaFinal: number,
    idAluno: number,
  ) {
    return new Aluno(nome, email, matricula, curso, mediaFinal, idAluno);
  }

  mostrarDados(): string {
    return [
      "--- Dados do Aluno ---",
      `Nome: ${this.Nome}`,
      `E-mail: ${this.Email}`,
      `Matrícula: ${this.Matricula}`,
      `Curso: ${this.Curso}`,
      `Média Final: ${this.MediaFinal}`,
      `Aprovado: ${this.estaAprovado() ? "Sim" : "Não"}`,
    ].join("\n");
  }

  estaAprovado(): boolean {
    return this.MediaFinal >= 6.0;
  }
  inserir(): Aluno {
    return this;
  }

  alterar(): Aluno {
    return this;
  }
}
