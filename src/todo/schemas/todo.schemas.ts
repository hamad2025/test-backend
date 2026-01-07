import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose from "mongoose";
import { User } from "src/auth/schemas/user.schema";

export enum Priority {
    LOW = 'Low',
    MEDIUM = 'Medium',
    HIGH = 'High'
}

export enum Status {
    PENDING = 'Pending',
    IN_PROGRESS = 'In Progress',
    COMPLETED = 'Completed'
}
 @Schema({
    timestamps: true
})
export class Todo{
   @Prop({ required: true })
   title: string;
   
   @Prop()
   description: string;

   @Prop({ default: false })
   completed: boolean;

   @Prop({ default: Priority.MEDIUM })
    priority: Priority;

    @Prop({ default: Status.PENDING })
    status: Status;

    @Prop()
    dueDate: Date;

    @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'User' })
    user: User;
 }
 export const TodoSchema = SchemaFactory.createForClass(Todo);
