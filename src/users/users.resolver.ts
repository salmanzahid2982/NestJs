import { Resolver, Query, Args, Mutation } from '@nestjs/graphql';
import { UsersService } from './users.service';
import { UserInput } from './types/users.input';
import { CreateUserDto } from './dto/create-user.dto';
import { UseGuards } from '@nestjs/common';
import { GqlJwtGuard } from 'src/auth/guards/gql-jwt-guard/gql-jwt.guard';

@Resolver()
export class UsersResolver {
  constructor(private readonly usersService: UsersService) {}

  @UseGuards(GqlJwtGuard)
  @Query(() => [CreateUserDto])
  findAll() {
    return this.usersService.findAll();
  }

  @Mutation(() => CreateUserDto)
  create(@Args('input') input: UserInput) {
    return this.usersService.create(input);
  }
}