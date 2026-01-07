import { Body, Controller, Delete, Get, Param, Post, Put, Query, Req, UploadedFiles, UseGuards, UseInterceptors } from '@nestjs/common';
import { BookService } from './book.service';
import { Book } from './schemas/book.schema';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import type { Query as ExpressQuery } from 'express-serve-static-core'
import { AuthGuard } from '@nestjs/passport';
import { FilesInterceptor } from '@nestjs/platform-express';

@Controller('book')
export class BookController {
    constructor(private bookService: BookService) { }

    @Get()
    async getAllBooks(
        @Query() query: ExpressQuery,
    ) : Promise<Book[]> {
        return this.bookService.findAll(query)
    }

    @Post()
    @UseGuards(AuthGuard())
    async createBook(
        @Body()
        book: CreateBookDto,
        @Req() req,
    ): Promise<Book> {
        return this.bookService.create(book, req.user);
    }

    @Get(':id')
    async getBook(
        @Param('id')
        id: string,
    ): Promise<Book | null> {
        return this.bookService.findById(id)
    }
    
    @Put(':id')
    async Updatebook(
        @Param('id')
        id: string,
        @Body()
        book: UpdateBookDto,
    ): Promise<Book | null> {
        return this.bookService.updateById(id, book)
    }

    @Delete(':id')
    async Deletebook(
        @Param('id')
        id: string,
    ): Promise<Book | null>{
        return this.bookService.deleteById(id);
    }
    
    @Put('upload/:id')
    @UseGuards(AuthGuard())
    @UseInterceptors(FilesInterceptor('files'))
    async uploadImages(
        @Param('id') id: string,
        @UploadedFiles() files:Array<Express.Multer.File>
    ){
        console.log(id);
        
     console.log(files);
     return;
     
    }

    
    @Put('uploads/:id')
    @UseInterceptors(FilesInterceptor('files'))
    async uploadingImagesToCloudinary(
        @Param('id') id: string,
        @UploadedFiles() files: Array<Express.Multer.File>
    ){
        return this.bookService.uploadingImagesToCloudinary(id, files)
    }
}
