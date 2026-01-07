import { Body, Controller, Delete, Get, Param, Post, Put, Req, UseGuards } from '@nestjs/common';
import { TodoService } from './todo.service';
import { AuthGuard } from '@nestjs/passport';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';

@Controller('todo')
export class TodoController {
    constructor(private todoService: TodoService){}

    @Get()
    @UseGuards(AuthGuard())
    async getAllTodos(@Req() req){
        return this.todoService.findAll(req.user)
    }

    @Post()
    @UseGuards(AuthGuard())
    async createTodo(
        @Body() createTodoDto: CreateTodoDto,
        @Req() req
    ){
        return this.todoService.create(createTodoDto,req)
    }

    @Get(':id')
    @UseGuards(AuthGuard())
    async getTodo(@Param('id') id: string) {
        return this.todoService.finById(id)
    }

    @Put(':id')
    @UseGuards(AuthGuard())
    async updateTodo(
        @Param('id') id: string,
        @Body() updateTodoDto: UpdateTodoDto
    ){
        return this.todoService.updateById(id, updateTodoDto)
    }

    @Put(':id/toggle')
    @UseGuards(AuthGuard())
    async toggleTodo(@Param('id') id: string){
        return this.todoService.toggleComplete(id);
    }

    @Delete(':id')
    @UseGuards(AuthGuard())
    async deleteTodo(@Param('id') id: string){
        return this.todoService.deleteById(id)
    }
}
