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
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChannelsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let ChannelsService = class ChannelsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(data) {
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
    async findAll(userId) {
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
    async findOne(id, userId) {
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
        if (!channel)
            throw new common_1.NotFoundException('Channel not found');
        const isMember = channel.members.some(m => m.userId === userId);
        if (channel.type !== 'PUBLIC' && !isMember) {
            throw new common_1.ForbiddenException('You do not have access to this channel');
        }
        return channel;
    }
    async addMember(channelId, userId, requesterId) {
        const channel = await this.findOne(channelId, requesterId);
        const requester = channel.members.find(m => m.userId === requesterId);
        if (requester?.role !== 'ADMIN') {
            throw new common_1.ForbiddenException('Only admins can add members');
        }
        return this.prisma.channelMember.create({
            data: {
                channelId,
                userId,
                role: 'MEMBER'
            }
        });
    }
};
exports.ChannelsService = ChannelsService;
exports.ChannelsService = ChannelsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ChannelsService);
//# sourceMappingURL=channels.service.js.map