import { Role } from 'src/Utils/consts';

export type JwtUser = {
  userId?: number | null;
  role: Role;
};
