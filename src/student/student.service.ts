import { Injectable } from '@nestjs/common';
import { pgClient } from '../Database/pg.client';
import { CreateStudentInput } from './dto/create-student.input';
import { UpdateStudentInput } from './dto/update-student.input';

@Injectable()
export class StudentService {
  async findAll() {
    const result = await pgClient.query('SELECT * FROM students ORDER BY id DESC');
    return result.rows;
  }

  async findOne(id: number) {
    const result = await pgClient.query('SELECT * FROM students WHERE id=$1', [id]);
    return result.rows[0];
  }

  async create(input: CreateStudentInput) {
    const result = await pgClient.query(
      `INSERT INTO students (name, email, phone, course, created_at)
       VALUES ($1, $2, $3, $4, NOW()) RETURNING *`,
      [input.name, input.email, input.phone, input.course],
    );
    return result.rows[0];
  }

  async update(input: UpdateStudentInput) {
    const result = await pgClient.query(
      `UPDATE students SET 
        name=$1, email=$2, phone=$3, course=$4
       WHERE id=$5 RETURNING *`,
      [input.name, input.email, input.phone, input.course, input.id],
    );
    return result.rows[0];
  }

  async delete(id: number) {
    const result = await pgClient.query(
      'DELETE FROM students WHERE id=$1 RETURNING *',
      [id],
    );
    return result.rows[0];
  }
}
