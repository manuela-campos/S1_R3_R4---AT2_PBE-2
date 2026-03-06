import{db} from "../database/connection.database";
import { Professor } from "../models/professor.model";
import { ResultSetHeader, RowDataPacket } from "mysql2";

export class ProfessorRepository{
    async findAll(): Promise<[]>{ //ESPERO QUE TENHO RETORNO DESSE TIPO
        const [rows] = await db.execute<[]>
        ('SELECT * FROM professor;');
        return rows;
    }
    
    async selectById(idProfessor:number): Promise<RowDataPacket[]>{
        const sql ='SELECT * FROM professor WHERE idProfessor = ?;';
        const values = [idProfessor] ;
        const [rows] = await db.execute<RowDataPacket[]>(sql, values);
        return rows;
    }

    // Omit =>  omite os campos discriminados, ou seja, só usa a interface mais sem o campo id porque ele é auto increment
    async create(dados: Omit<Professor, 'idProfessor'> ): Promise<ResultSetHeader>{
        const sql ='INSERT INTO professor (nomeProfessor, emailProfessor, disciplina, cargaHoraria) VALUES (?,?,?,?);';
        const values = [dados.Nome, dados.Email, dados.Disciplina, dados.CargaHoraria] ;
        const [rows] = await db.execute<ResultSetHeader>(sql, values);
        return rows;
    }

    // Aqui vai receber o id da categoria que quer atualizar e logo em seguida os campos que quer atualizar
    async update(idProfessor: number, dados: Omit<Professor, 'idProfessor'> ): Promise<ResultSetHeader>{
        const sql ='UPDATE professor SET nomeProfessor = ?, emailProfessor = ?, disciplina = ?, cargaHoraria = ? WHERE idProfessor=?;';
        const values = [dados.Nome, dados.Email, dados.Disciplina, dados.CargaHoraria, idProfessor] ;
        const [rows] = await db.execute<ResultSetHeader>(sql, values);
        return rows;
    }
    async delete(idProfessor: number ): Promise<ResultSetHeader>{
        const sql ='DELETE FROM professor WHERE idProfessor=?;';
        const values = [idProfessor] ;
        const [rows] = await db.execute<ResultSetHeader>(sql, values);
        return rows;
    }
}