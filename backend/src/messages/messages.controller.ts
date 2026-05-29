import { Controller, Get, Post, Body, Param, Query, UseGuards, Request } from '@nestjs/common';
import { MessagesService } from './messages.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('messages')
@UseGuards(JwtAuthGuard)
export class MessagesController {
  constructor(private readonly messagesService: MessagesService) {}

  @Get('channel/:channelId')
  findByChannel(
    @Param('channelId') channelId: string,
    @Query('limit') limit?: number,
    @Query('cursor') cursor?: string,
  ) {
    return this.messagesService.findByChannel(channelId, limit ? +limit : 50, cursor);
  }

  @Post(':id/reactions')
  addReaction(
    @Param('id') id: string,
    @Body('emoji') emoji: string,
    @Request() req,
  ) {
    return this.messagesService.addReaction(id, req.user.userId, emoji);
  }
}
