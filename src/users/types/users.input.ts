import { Field, InputType } from '@nestjs/graphql';
import { Role } from 'src/Utils/consts';

@InputType()
export class UserInput {
  @Field()
  readonly username: string;
  @Field()
  readonly email: string;
  @Field()
  readonly password: string;
  @Field()
  readonly role: Role;
}
