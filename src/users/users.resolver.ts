import { Resolver, Query, Args, Mutation } from '@nestjs/graphql';
import { UsersService } from './users.service';
import { UserInput } from './users.input';
import { CreateUserDto } from './dto/create-user.input';

@Resolver()
export class UsersResolver {
  constructor(private readonly usersService: UsersService) {}

  @Query(() => [CreateUserDto])
  findAll() {
    return this.usersService.findAll();
  }

  @Mutation(() => CreateUserDto)
  create(@Args('input') input: UserInput) {
    return this.usersService.create(input);
  }
}