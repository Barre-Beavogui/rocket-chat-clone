import { OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../../users/users.service';
import { MessagesService } from '../../messages/messages.service';
export declare class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
    private jwtService;
    private usersService;
    private messagesService;
    server: Server;
    constructor(jwtService: JwtService, usersService: UsersService, messagesService: MessagesService);
    handleConnection(client: Socket): Promise<void>;
    handleDisconnect(client: Socket): Promise<void>;
    handleJoinRoom(client: Socket, roomId: string): {
        event: string;
        data: string;
    };
    handleLeaveRoom(client: Socket, roomId: string): {
        event: string;
        data: string;
    };
    handleMessage(client: Socket, data: {
        channelId: string;
        content: string;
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
    handleTyping(client: Socket, data: {
        channelId: string;
        isTyping: boolean;
    }): void;
}
