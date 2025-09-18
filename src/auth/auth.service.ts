import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { hash } from 'argon2';
import { Model } from 'mongoose';
import { CreateUserDto } from 'src/users/dto/create-user.input';
import { User } from 'src/users/users.schema';

@Injectable()
export class AuthService {
  constructor(@InjectModel('User') private userModel: Model<User>) {}

  async registerUser(input: CreateUserDto) {
    const hashedPassword = await hash(input.password);
    const newUser = await this.userModel.create({
      ...input,
      password: hashedPassword,
    });
    return newUser
  }
}
