import { Args, Mutation, Resolver } from '@nestjs/graphql';
import { AuthService } from './auth.service';
import { UserInput } from 'src/users/types/users.input';
import { CreateUserDto } from 'src/users/dto/create-user.dto';
import { AuthInput } from './types/auth.input';
// import { SignInDTO } from './dto/signin.dto';
import { AuthPayload } from './entities/auth-payload';

@Resolver()
export class AuthResolver {
  constructor(private readonly authService: AuthService) {}

  @Mutation(() => CreateUserDto)
  signUp(@Args('input') input: UserInput) {
    return this.authService.registerUser(input);
  }

  @Mutation(() => AuthPayload)
  async signIn(@Args('input') input: AuthInput) {
    console.log("signin",">>>working fine<<<");
    const user = await this.authService.validateLocalUser(input);
    return this.authService.login(user);
  }
}
