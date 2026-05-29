"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChatGateway = void 0;
const websockets_1 = require("@nestjs/websockets");
const socket_io_1 = require("socket.io");
const jwt_1 = require("@nestjs/jwt");
const users_service_1 = require("../../users/users.service");
const messages_service_1 = require("../../messages/messages.service");
let ChatGateway = class ChatGateway {
    jwtService;
    usersService;
    messagesService;
    server;
    constructor(jwtService, usersService, messagesService) {
        this.jwtService = jwtService;
        this.usersService = usersService;
        this.messagesService = messagesService;
    }
    async handleConnection(client) {
        try {
            const token = client.handshake.auth.token || client.handshake.headers.authorization?.split(' ')[1];
            if (!token) {
                client.disconnect();
                return;
            }
            const payload = this.jwtService.verify(token);
            const user = await this.usersService.findOne(payload.sub);
            if (!user) {
                client.disconnect();
                return;
            }
            client.data.user = user;
            await this.usersService.update(user.id, { status: 'ONLINE' });
            this.server.emit('userStatusChanged', { userId: user.id, status: 'ONLINE' });
            console.log(`Client connected: ${user.username}`);
        }
        catch (e) {
            client.disconnect();
        }
    }
    async handleDisconnect(client) {
        const user = client.data.user;
        if (user) {
            await this.usersService.update(user.id, { status: 'OFFLINE' });
            this.server.emit('userStatusChanged', { userId: user.id, status: 'OFFLINE' });
            console.log(`Client disconnected: ${user.username}`);
        }
    }
    handleJoinRoom(client, roomId) {
        client.join(roomId);
        return { event: 'joinedRoom', data: roomId };
    }
    handleLeaveRoom(client, roomId) {
        client.leave(roomId);
        return { event: 'leftRoom', data: roomId };
    }
    async handleMessage(client, data) {
        const user = client.data.user;
        const message = await this.messagesService.create({
            content: data.content,
            senderId: user.id,
            channelId: data.channelId,
            parentId: data.parentId,
        });
        this.server.to(data.channelId).emit('newMessage', message);
        return message;
    }
    handleTyping(client, data) {
        const user = client.data.user;
        client.to(data.channelId).emit('userTyping', {
            userId: user.id,
            username: user.username,
            isTyping: data.isTyping,
            channelId: data.channelId,
        });
    }
};
exports.ChatGateway = ChatGateway;
__decorate([
    (0, websockets_1.WebSocketServer)(),
    __metadata("design:type", socket_io_1.Server)
], ChatGateway.prototype, "server", void 0);
__decorate([
    (0, websockets_1.SubscribeMessage)('joinRoom'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, String]),
    __metadata("design:returntype", void 0)
], ChatGateway.prototype, "handleJoinRoom", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('leaveRoom'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, String]),
    __metadata("design:returntype", void 0)
], ChatGateway.prototype, "handleLeaveRoom", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('sendMessage'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", Promise)
], ChatGateway.prototype, "handleMessage", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('typing'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", void 0)
], ChatGateway.prototype, "handleTyping", null);
exports.ChatGateway = ChatGateway = __decorate([
    (0, websockets_1.WebSocketGateway)({
        cors: {
            origin: '*',
        },
    }),
    __metadata("design:paramtypes", [jwt_1.JwtService,
        users_service_1.UsersService,
        messages_service_1.MessagesService])
], ChatGateway);
//# sourceMappingURL=chat.gateway.js.map