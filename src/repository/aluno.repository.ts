import { db } from "../database/connection.database";
import { Aluno } from "../models/aluno.model";
import { ResultSetHeader, RowDataPacket } from "mysql2";

export class AlunoRepository {
  async findAll(): Promise<[]> {
    //ESPERO QUE TENHO RETORNO DESSE TIPO
    const [rows] = await db.execute<[]>("SELECT * FROM aluno;");
    return rows;
  }

  async selectById(idAluno: number): Promise<RowDataPacket[]> {
    const sql = "SELECT * FROM aluno WHERE idAluno = ?;";
    const values = [idAluno];
    const [rows] = await db.execute<RowDataPacket[]>(sql, values);
    return rows;
  }

  // Omit =>  omite os campos discriminados, ou seja, só usa a interface mais sem o campo id porque ele é auto increment
  async create(dados: Omit<Aluno, "idAluno">): Promise<ResultSetHeader> {
    const sql =
      "INSERT INTO aluno (nomeAluno, emailAluno, matricula, curso, mediaFinal) VALUES (?,?,?,?,?);";
    const values = [
      dados.Nome,
      dados.Email,
      dados.Matricula,
      dados.Curso,
      dados.MediaFinal,
    ];
    const [rows] = await db.execute<ResultSetHeader>(sql, values);
    return rows;
  }

  // Aqui vai receber o id da categoria que quer atualizar e logo em seguida os campos que quer atualizar
  async update(
    idAluno: number,
    dados: Omit<Aluno, "idAluno">,
  ): Promise<ResultSetHeader> {
    const sql =
      "UPDATE aluno SET nomeAluno = ?, emailAluno = ?, matricula = ?, curso = ?, mediaFinal =?  WHERE idAluno=?;";
    const values = [
      dados.Nome,
      dados.Email,
      dados.Matricula,
      dados.Curso,
      dados.MediaFinal,
      idAluno,
    ];
    const [rows] = await db.execute<ResultSetHeader>(sql, values);
    return rows;
  }
  async delete(idAluno: number): Promise<ResultSetHeader> {
    const sql = "DELETE FROM aluno WHERE idAluno=?;";
    const values = [idAluno];
    const [rows] = await db.execute<ResultSetHeader>(sql, values);
    return rows;
  }
}

// ResultSetHeader nos retorna
// {
//   fieldCount: 0,
//   affectedRows: 1,
//   insertId: 5,
//   warningStatus: 0
// }
