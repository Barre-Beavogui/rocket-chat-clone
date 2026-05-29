import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class MessagesService {
  constructor(private prisma: PrismaService) {}

  async create(data: { content: string; senderId: string; channelId: string; parentId?: string }) {
    return this.prisma.message.create({
      data,
      include: {
        sender: {
          select: { id: true, username: true, avatar: true }
        },
        reactions: true
      }
    });
  }

  async findByChannel(channelId: string, limit = 50, cursor?: string) {
    return this.prisma.message.findMany({
      where: { channelId, parentId: null },
      take: limit,
      ...(cursor ? { skip: 1, cursor: { id: cursor } } : {}),
      orderBy: { createdAt: 'desc' },
      include: {
        sender: {
          select: { id: true, username: true, avatar: true }
        },
        reactions: true,
        _count: {
          select: { replies: true }
        }
      }
    });
  }

  async addReaction(messageId: string, userId: string, emoji: string) {
    return this.prisma.reaction.upsert({
      where: {
        userId_messageId_emoji: { userId, messageId, emoji }
      },
      create: { userId, messageId, emoji },
      update: {}
    });
  }
}
