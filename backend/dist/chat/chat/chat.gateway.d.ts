import { OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../../users/users.service';
export declare class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
    private jwtService;
    private usersService;
    server: Server;
    constructor(jwtService: JwtService, usersService: UsersService);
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
    }): {
        id: string;
        content: string;
        sender: {
            id: any;
            username: any;
            avatar: any;
        };
        channelId: string;
        createdAt: Date;
    };
    handleTyping(client: Socket, data: {
        channelId: string;
        isTyping: boolean;
    }): void;
}
