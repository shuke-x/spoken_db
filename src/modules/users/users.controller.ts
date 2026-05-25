import { Controller, Get, Patch, Body } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { IsEnum, IsNumber, IsOptional, Min, Max } from 'class-validator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import { UsersService } from './users.service';
import { LearningGoal, UserRole } from './user.entity';

class UpdateGoalDto {
  @IsEnum(LearningGoal)
  goal: LearningGoal;

  @IsOptional()
  @IsNumber()
  @Min(4)
  @Max(9)
  ieltsTargetScore?: number;
}

@ApiTags('users')
@ApiBearerAuth()
@Roles(UserRole.STUDENT, UserRole.TEACHER)
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('me')
  @ApiOperation({ summary: '获取当前登录用户信息' })
  async me(@CurrentUser('userId') userId: string) {
    return this.usersService.findById(userId);
  }

  @Patch('me/goal')
  @ApiOperation({ summary: '设置学习目标' })
  async updateGoal(
    @CurrentUser('userId') userId: string,
    @Body() dto: UpdateGoalDto,
  ) {
    return this.usersService.updateLearningGoal(
      userId,
      dto.goal,
      dto.ieltsTargetScore,
    );
  }
}
