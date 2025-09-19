// In your users.schema.ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { Role } from 'src/Utils/consts';

@Schema()
export class User extends Document {
  @Prop({ required: true, unique: true })
  email: string;

  @Prop({ required: true })
  password: string;

  @Prop({ required: true })
  role: Role;

  @Prop({ default: () => Math.floor(Math.random() * 1000000) })
  userId: number; // Ensure this has a default value
}

export const UserSchema = SchemaFactory.createForClass(User);
