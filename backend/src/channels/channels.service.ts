import { Injectable, ForbiddenException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ChannelType, Prisma } from '@prisma/client';

@Injectable()
export class ChannelsService {
  constructor(private prisma: PrismaService) {}

  async create(data: { name?: string; type: ChannelType; ownerId: string; members?: string[] }) {
    const { name, type, ownerId, members } = data;
    
    return this.prisma.channel.create({
      data: {
        name,
        type,
        ownerId,
        members: {
          create: [
            { userId: ownerId, role: 'ADMIN' },
            ...(members?.map(userId => ({ userId, role: 'MEMBER' })) || [])
          ]
        }
      },
      include: {
        members: {
          include: {
            user: {
              select: { id: true, username: true, avatar: true, status: true }
            }
          }
        }
      }
    });
  }

  async findAll(userId: string) {
    return this.prisma.channel.findMany({
      where: {
        OR: [
          { type: 'PUBLIC' },
          { members: { some: { userId } } }
        ]
      },
      include: {
        _count: {
          select: { messages: true }
        }
      }
    });
  }

  async findOne(id: string, userId: string) {
    const channel = await this.prisma.channel.findUnique({
      where: { id },
      include: {
        members: {
          include: {
            user: {
              select: { id: true, username: true, avatar: true, status: true }
            }
          }
        }
      }
    });

    if (!channel) throw new NotFoundException('Channel not found');
    
    const isMember = channel.members.some(m => m.userId === userId);
    if (channel.type !== 'PUBLIC' && !isMember) {
      throw new ForbiddenException('You do not have access to this channel');
    }

    return channel;
  }

  async addMember(channelId: string, userId: string, requesterId: string) {
    const channel = await this.findOne(channelId, requesterId);
    
    // Check if requester is ADMIN or MODERATOR (simplified to ADMIN for MVP)
    const requester = channel.members.find(m => m.userId === requesterId);
    if (requester?.role !== 'ADMIN') {
      throw new ForbiddenException('Only admins can add members');
    }

    return this.prisma.channelMember.create({
      data: {
        channelId,
        userId,
        role: 'MEMBER'
      }
    });
  }
}
