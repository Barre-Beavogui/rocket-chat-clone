import { Controller, Get, Post, Body, Param, UseGuards, Request } from '@nestjs/common';
import { ChannelsService } from './channels.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ChannelType } from '@prisma/client';

@Controller('channels')
@UseGuards(JwtAuthGuard)
export class ChannelsController {
  constructor(private readonly channelsService: ChannelsService) {}

  @Post()
  create(@Request() req, @Body() body: { name?: string; type: ChannelType; members?: string[] }) {
    return this.channelsService.create({
      ...body,
      ownerId: req.user.userId,
    });
  }

  @Get()
  findAll(@Request() req) {
    return this.channelsService.findAll(req.user.userId);
  }

  @Get(':id')
  findOne(@Param('id') id: string, @Request() req) {
    return this.channelsService.findOne(id, req.user.userId);
  }

  @Post(':id/members')
  addMember(@Param('id') id: string, @Body('userId') userId: string, @Request() req) {
    return this.channelsService.addMember(id, userId, req.user.userId);
  }
}
