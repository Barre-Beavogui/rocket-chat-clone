import { MessagesService } from './messages.service';
export declare class MessagesController {
    private readonly messagesService;
    constructor(messagesService: MessagesService);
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
    addReaction(id: string, emoji: string, req: any): Promise<{
        id: string;
        userId: string;
        emoji: string;
        messageId: string;
    }>;
}
