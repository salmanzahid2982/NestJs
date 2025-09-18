import { ObjectType, Field } from '@nestjs/graphql';

@ObjectType()
export class CreateUserDto {
  @Field()
  username: string;

  @Field()
  email: string;

  @Field()
  password: string;
}
