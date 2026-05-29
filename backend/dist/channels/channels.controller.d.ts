import { ChannelsService } from './channels.service';
import { ChannelType } from '@prisma/client';
export declare class ChannelsController {
    private readonly channelsService;
    constructor(channelsService: ChannelsService);
    create(req: any, body: {
        name?: string;
        type: ChannelType;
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
    findAll(req: any): Promise<({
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
    findOne(id: string, req: any): Promise<{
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
    addMember(id: string, userId: string, req: any): Promise<{
        id: string;
        role: string;
        joinedAt: Date;
        channelId: string;
        userId: string;
    }>;
}
