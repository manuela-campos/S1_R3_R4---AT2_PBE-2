import { RowDataPacket } from "mysql2";
export interface IPessoa {
  mostrarDados(): string;
}

export abstract class Pessoa {
  protected _nome: string = "";
  protected _email: string = "";

  constructor(nome: string, email: string) {
    this._nome = nome;
    this._email = email;
  }

  // GETTERS
  get Nome(): string {
    return this._nome;
  }

  get Email(): string {
    return this._email;
  }

  // SETTERS com validações simples
  set Nome(valor: string) {
    const nomeTratado = (valor ?? "").trim();
    if (nomeTratado.length < 2) {
      throw new Error("Nome deve ter pelo menos 2 caracteres.");
    }
    this._nome = nomeTratado;
  }

  set Email(valor: string) {
    const emailTratado = (valor ?? "").trim().toLowerCase();
    // Validação simples de e-mail
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexEmail.test(emailTratado)) {
      throw new Error("E-mail inválido.");
    }
    this._email = emailTratado;
  }
}