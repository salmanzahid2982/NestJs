import { Args, Mutation, Resolver } from '@nestjs/graphql';
// import { CreateUserInput } from 'src/users/dto/create-user.input';
// import { User } from 'src/users/entities/user.entity';
import { AuthService } from './auth.service';
import { UserInput } from 'src/users/users.input';
import { CreateUserDto } from 'src/users/dto/create-user.input';

@Resolver()
export class AuthResolver {
  constructor(private readonly authService: AuthService) {}

  @Mutation(() => CreateUserDto)
  signUp(@Args('input') input: UserInput) {
    return this.authService.registerUser(input);
  }
}
