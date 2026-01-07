import { IsOptional, IsString, IsBoolean, IsEnum, IsDateString, IsNotEmpty } from 'class-validator';
import { Priority, Status } from '../schemas/todo.schemas';

export class UpdateTodoDto {
    @IsNotEmpty()
    @IsString()
    title: string;

    @IsOptional()
    @IsString()
    description: string;

    @IsOptional()
    @IsBoolean()
    completed: boolean;

    @IsOptional()
    @IsEnum(Priority)
    priority: Priority;

    @IsOptional()
    @IsEnum(Status)
    status: Status;

    @IsOptional()
    @IsDateString()
    dueDate: Date;
}