import { Resolver, Query, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { UserType } from './dto/user.object-type';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '@prisma/client';

@Resolver(() => UserType)
@UseGuards(JwtAuthGuard, RolesGuard)
export class UsersResolver {
  constructor(private usersService: UsersService) {}

  @Query(() => [UserType])
  @Roles(Role.ADMIN)
  users() {
    return this.usersService.findAll();
  }

  @Query(() => UserType)
  @Roles(Role.ADMIN)
  user(@Args('id', { type: () => ID }) id: string) {
    return this.usersService.findOne(id);
  }
}
