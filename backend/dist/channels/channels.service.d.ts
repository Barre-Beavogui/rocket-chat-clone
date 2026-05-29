import { PrismaService } from '../prisma/prisma.service';
import { ChannelType } from '@prisma/client';
export declare class ChannelsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(data: {
        name?: string;
        type: ChannelType;
        ownerId: string;
        members?: string[];
    }): Promise<{
        members: ({
            user: {
                id: string;
                username: string;
                avatar: string | null;
                status: import(".prisma/client").$Enums.UserStatus;
            };
        } & {
            id: string;
            role: string;
            joinedAt: Date;
            channelId: string;
            userId: string;
        })[];
    } & {
        name: string | null;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        type: import(".prisma/client").$Enums.ChannelType;
        description: string | null;
        ownerId: string;
    }>;
    findAll(userId: string): Promise<({
        _count: {
            messages: number;
        };
    } & {
        name: string | null;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        type: import(".prisma/client").$Enums.ChannelType;
        description: string | null;
        ownerId: string;
    })[]>;
    findOne(id: string, userId: string): Promise<{
        members: ({
            user: {
                id: string;
                username: string;
                avatar: string | null;
                status: import(".prisma/client").$Enums.UserStatus;
            };
        } & {
            id: string;
            role: string;
            joinedAt: Date;
            channelId: string;
            userId: string;
        })[];
    } & {
        name: string | null;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        type: import(".prisma/client").$Enums.ChannelType;
        description: string | null;
        ownerId: string;
    }>;
    addMember(channelId: string, userId: string, requesterId: string): Promise<{
        id: string;
        role: string;
        joinedAt: Date;
        channelId: string;
        userId: string;
    }>;
}
