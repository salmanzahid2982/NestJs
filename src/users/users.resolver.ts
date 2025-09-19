import { Resolver, Query, Args, Mutation } from '@nestjs/graphql';
import { UsersService } from './users.service';
import { UserInput } from './types/users.input';
import { CreateUserDto } from './dto/create-user.dto';
import { UseGuards } from '@nestjs/common';
import { GqlJwtGuard } from 'src/auth/guards/gql-jwt-guard/gql-jwt.guard';
import { Roles } from 'src/auth/decorators/roles.decorator';
import { Role } from 'src/Utils/consts';
import { RolesGuard } from 'src/auth/guards/roles/roles.guard';

@Resolver()
export class UsersResolver {
  constructor(private readonly usersService: UsersService) {}

  @Roles(Role.EMPLOYEE)
  @UseGuards(RolesGuard)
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