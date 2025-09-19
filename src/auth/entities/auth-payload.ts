import { Field, Int, ObjectType } from '@nestjs/graphql';
import { Role } from 'src/Utils/consts';

@ObjectType()
export class AuthPayload {
  @Field(() => Int)
  userId: number;

  @Field()
  role: Role;

  @Field()
  accessToken: string;
}
