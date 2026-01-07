import { BadRequestException, Injectable, NotAcceptableException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Book, Category } from './schemas/book.schema';
import mongoose from 'mongoose';
import { Query } from 'express-serve-static-core'
import { User } from 'src/auth/schemas/user.schema';
import { S3 } from 'aws-sdk';
import { v2 as cloudinary } from 'cloudinary';

@Injectable()
export class BookService {
    constructor(
        @InjectModel(Book.name)
        private bookModel: mongoose.Model<Book>
    ) { }

    async findAll(query: Query): Promise<Book[]> {

        const resPerPage = 2;
        const currentPage = Number(query.page) || 1;
        const skip = resPerPage * (currentPage - 1)
        const keyword = query.keyword
            ? {
                title: {
                    $regex: query.keyword as string,
                    $options: 'i'
                }
            } : {}
        const books = await this.bookModel.find({ ...keyword }).limit(resPerPage).skip(skip);
        return books;
    }

    async create(book: Book, user: User): Promise<Book> {

        const data = Object.assign(book, { user: user._id })
        const res = await this.bookModel.create(data)
        return res;
    }
    async findById(id: string): Promise<Book> {

        const isValidId = mongoose.isValidObjectId(id)
        if (!isValidId) {
            throw new BadRequestException('Please enter correcrt id.')
        }

        const book = await this.bookModel.findById(id);
        if (!book) {
            throw new NotFoundException('Book not found')
        }
        return book;
    }

    async updateById(id: string, book: Book): Promise<Book | null> {

        const singlBook = await this.bookModel.findById(id)

        if (!singlBook) {
            throw new NotFoundException('Book not found')
        }

        return await this.bookModel.findByIdAndUpdate(id, book, {
            new: true,
            runValidators: true,
        })
    }
    async deleteById(id: string): Promise<Book | null> {
        return await this.bookModel.findByIdAndDelete(id)
    }

    // async uploadImages(id: string, files: Array<Express.Multer.File>) {
    //     const book = await this.bookModel.findById(id);
    //     if (!book) {
    //         throw new NotAcceptableException('Book not found.')
    //     }

    //     const s3 = new S3({
    //         accessKeyId: process.env.AWS_ACCESS_KEY,
    //         secretAccessKey: process.env.AWS_SECRET_KEY,
    //     })

    //     const images: object[] = [];

    //     const uploadPromises = files.map(async (file) => {
    //         const filename = file.originalname
    //         const params = {
    //             Bucket: `${process.env.AWS_S3_BUCKET_NAME}/book`,
    //             Key: filename,
    //             Body: file.buffer
    //         }
    //         const uploadResponse = await s3.upload(params).promise();

    //         images.push({
    //             Bucket: uploadResponse.Bucket,
    //             Key: uploadResponse.Key,
    //             Location: uploadResponse.Location,
    //         })
    //     })

    //     await Promise.all(uploadPromises);

    //     book.images = images;

    //     await book.save();

    //     return book;
    // }

    async uploadingImagesToCloudinary(id: string, files: Array<Express.Multer.File>) {
        cloudinary.config({
            cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
            api_key: process.env.CLOUDINARY_API_KEY,
            api_secret: process.env.CLOUDINARY_API_SECRET
        })
        const book = await this.bookModel.findById(id)
        if (!book) {
            throw new NotAcceptableException('Book not found.')
        }

        const images: { public_id: string, url: string }[] = [];

        const uploadPromises = files.map(async (file) => {
            return new Promise((resolve, reject) => {
                cloudinary.uploader.upload_stream(
                    {
                        folder: 'books',
                        resource_type: 'image'
                    },
                    (error, result) => {
                        if (error) {
                            reject(error);
                        } else {
                            images.push({
                                public_id: result?.public_id as string,
                                url: result?.secure_url as string,
                            });
                            resolve(result);
                        }
                    }
                ).end(file.buffer)
            });
        });
        await Promise.all(uploadPromises);

        book.imagess = images;
        await book.save();
        return book;
    }
}
