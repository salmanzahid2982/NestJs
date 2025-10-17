import {
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { hash, verify } from 'argon2';
import { Model } from 'mongoose';
import { CreateUserDto } from 'src/users/dto/create-user.dto';
import { User } from 'src/users/users.schema';
import { AuthJWTPayload } from './types/Auth-Jwt-Payload';
import { JwtService } from '@nestjs/jwt';
import { AuthPayload } from './entities/auth-payload';
import { AuthInput } from './types/auth.input';
import { JwtUser } from './types/jwt-user';
import { RESPONSE_MESSAGES } from 'src/Utils/consts';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel('User') private userModel: Model<User>,
    private readonly JwtService: JwtService,
  ) {}

  async registerUser(input: CreateUserDto) {
    const hashedPassword = await hash(input.password);
    const newUser = await this.userModel.create({
      ...input,
      password: hashedPassword,
    });
    return newUser;
  }

  async validateLocalUser({ email, password }: AuthInput) {
    console.log(email,">>> email", password, ">>> password");
    const user = await this.userModel.findOne({ email }).exec();
    console.log(user,">>>> user >>>>>")
    if (!user) {
      throw new UnauthorizedException(RESPONSE_MESSAGES.USER_NOT_FOUND);
    }
    const passwordMatched = await verify(user.password, password);
    if (!passwordMatched) throw new UnauthorizedException();
    return user;
  }

  async generateToken(userId: number) {
    const payload: AuthJWTPayload = {
      sub: { userId: Number(userId) },
    };
    const accessToken = await this.JwtService.signAsync(payload);
    return { accessToken };
  }

  async login(user: User): Promise<AuthPayload> {
    const userId = Number(user.userId);
    const { accessToken } = await this.generateToken(userId);
    return {
      userId: userId,
      role: user.role,
      accessToken,
    };
  }

  async validateJwtUser(userId: number): Promise<JwtUser> {
    if (!userId) {
      throw new NotFoundException(RESPONSE_MESSAGES.INVALID_USER_ID);
    }

    const user = await this.userModel.findOne({ userId }).select('role').exec();

    if (!user) {
      throw new NotFoundException(RESPONSE_MESSAGES.USER_NOT_FOUND);
    }

    const jwtUser: JwtUser = {
      userId: Number(user.id),
      role: user.role,
    };

    return jwtUser;
  }
}
