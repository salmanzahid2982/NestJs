import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { CatsService } from './cats.service';
import { CreateCatDto } from './dto/create-cat.dto';
import { CatInput } from './cats.input';
import { UseGuards } from '@nestjs/common';
import { GqlJwtGuard } from 'src/auth/guards/gql-jwt-guard/gql-jwt.guard';
import { CurrentUser } from 'src/auth/decorators/current-user.decorator';
import { Cat } from './cats.schema';
import { JwtUser } from 'src/auth/types/jwt-user';
import { Roles } from 'src/auth/decorators/roles.decorator';
import { Role } from 'src/Utils/consts';
import { RolesGuard } from 'src/auth/guards/roles/roles.guard';

@Resolver()
export class CatsResolver {
  constructor(private readonly catsService: CatsService) {}

  @Query(() => String, { name: 'helloUser' })
  hello(): string {
    return 'Hello from UsersResolver!';
  }

  @Roles(Role.EMPLOYEE)
  @UseGuards(RolesGuard)
  @UseGuards(GqlJwtGuard)
  @Query(() => [CreateCatDto])
  async cats(@CurrentUser() currentUser: JwtUser): Promise<Cat[]> {
    console.log(currentUser, '>> current user');
    return this.catsService.findAll();
  }

  @Mutation(() => CreateCatDto)
  async createCat(@Args('input') input: CatInput) {
    return this.catsService.create(input);
  }
}
