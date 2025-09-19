import { ObjectType, Field } from '@nestjs/graphql';

@ObjectType()
export class SignInDTO {
  @Field()
  email: string;

  @Field()
  password: string;
}
