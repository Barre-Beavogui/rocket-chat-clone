import { Module } from '@nestjs/common';
import { ChatGateway } from './chat/chat.gateway';
import { UsersModule } from '../users/users.module';
import { MessagesModule } from '../messages/messages.module';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [UsersModule, MessagesModule, JwtModule],
  providers: [ChatGateway],
})
export class ChatModule {}
