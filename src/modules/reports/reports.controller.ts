import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import { ReportsService } from './reports.service';
import { UserRole } from '../users/user.entity';

@ApiTags('reports')
@ApiBearerAuth()
@Roles(UserRole.STUDENT, UserRole.TEACHER)
@Controller('reports')
export class ReportsController {
  constructor(private readonly service: ReportsService) {}

  @Get('today')
  @ApiOperation({ summary: '今日学习数据(首页仪表盘)' })
  today(@CurrentUser('userId') userId: string) {
    return this.service.today(userId);
  }

  @Get('weekly')
  @ApiOperation({ summary: '本周学习报告' })
  weekly(@CurrentUser('userId') userId: string) {
    return this.service.weekly(userId);
  }
}
