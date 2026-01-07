import { Injectable, NotFoundException } from '@nestjs/common';
import { Todo } from './schemas/todo.schemas';
import mongoose from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { User } from 'src/auth/schemas/user.schema';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';

@Injectable()
export class TodoService {
    constructor(
        @InjectModel(Todo.name)
        private todoModel: mongoose.Model<Todo>
    ){}
    async findAll(user: User): Promise<Todo[]> {
    return await this.todoModel.find({user: user._id}).sort({createAt: -1});
}

    async create(createTodoDto: CreateTodoDto, user: User): Promise<Todo> {
        const data = Object.assign(createTodoDto, { user: user._id });
        return await this.todoModel.create(data as any);
    }

    async finById(id: string): Promise<Todo> {
        const todo = await this.todoModel.findById(id);
        if(!todo){
            throw new NotFoundException('Todo not found');
        }
        return todo;
    }

    async updateById( id: string, updateTodoDto: UpdateTodoDto ): Promise<Todo | null> {
        const todo = await this.todoModel.findById(id);
        if(!todo){
            throw new NotFoundException('Todo not found')
        }
        return await this.todoModel.findByIdAndUpdate(id, updateTodoDto, {
            new: true,
            runValidators: true,
        });
    }

    async deleteById(id: string): Promise<Todo | null> {
        const todo = this.todoModel.findById(id)
        if(!todo){
            throw new NotFoundException('Todo not found')
        }
        return await this.todoModel.findByIdAndDelete(id);
    }
    
    async toggleComplete(id : string): Promise<Todo | null>{
        const todo = await this.todoModel.findById(id)
        if (!todo) {
            throw new NotFoundException('Todo not found')
        }
        return await this.todoModel.findByIdAndUpdate(
            id,
            {completed: !todo.completed},
            {new: true}
        )
    }
}



