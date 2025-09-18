import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.input';
import { InjectModel } from '@nestjs/mongoose';
import { User } from './users.schema';
import { Model } from 'mongoose';

@Injectable()
export class UsersService {
  constructor(@InjectModel('User') private userModel: Model<User>) {}

  create(CreateUserDto: CreateUserDto): Promise<User> {
    const createdCat = new this.userModel(CreateUserDto);
    return createdCat.save();
  }

  findAll(): Promise<User[]> {
    return this.userModel.find().exec();
  }
}
