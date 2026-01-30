import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { Student } from './student.model';
import { StudentService } from './student.service';
import { CreateStudentInput } from './dto/create-student.input';
import { UpdateStudentInput } from './dto/update-student.input';

@Resolver(() => Student)
export class StudentResolver {
  constructor(private readonly studentService: StudentService) {}

  @Query(() => [Student])
  students() {
    return this.studentService.findAll();
  }

  @Query(() => Student, { nullable: true })
  student(@Args('id') id: number) {
    return this.studentService.findOne(id);
  }

  @Mutation(() => Student)
  createStudent(@Args('input') input: CreateStudentInput) {
    return this.studentService.create(input);
  }

  @Mutation(() => Student)
  updateStudent(@Args('input') input: UpdateStudentInput) {
    return this.studentService.update(input);
  }

  @Mutation(() => Student)
  deleteStudent(@Args('id') id: number) {
    return this.studentService.delete(id);
  }
}
