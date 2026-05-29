import { PrismaService } from '../prisma/prisma.service';
export declare class MessagesService {
    private prisma;
    constructor(prisma: PrismaService);
    create(data: {
        content: string;
        senderId: string;
        channelId: string;
        parentId?: string;
    }): Promise<{
        reactions: {
            id: string;
            userId: string;
            emoji: string;
            messageId: string;
        }[];
        sender: {
            id: string;
            username: string;
            avatar: string | null;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        channelId: string;
        content: string;
        parentId: string | null;
        senderId: string;
    }>;
    findByChannel(channelId: string, limit?: number, cursor?: string): Promise<({
        reactions: {
            id: string;
            userId: string;
            emoji: string;
            messageId: string;
        }[];
        _count: {
            replies: number;
        };
        sender: {
            id: string;
            username: string;
            avatar: string | null;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        channelId: string;
        content: string;
        parentId: string | null;
        senderId: string;
    })[]>;
    addReaction(messageId: string, userId: string, emoji: string): Promise<{
        id: string;
        userId: string;
        emoji: string;
        messageId: string;
    }>;
}
