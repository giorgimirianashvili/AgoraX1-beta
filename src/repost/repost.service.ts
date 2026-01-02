import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';
import { CreateRepostDto } from './dto/create-repost.dto';
import { UpdateRepostDto } from './dto/update-repost.dto';

@Injectable()
export class RepostService {
  constructor(private readonly prisma: PrismaService) {}

  create(createRepostDto: CreateRepostDto) {
    return 'This action adds a new repost';
  }

  findAll() {
    return `This action returns all repost`;
  }

  findOne(id: number) {
    return `This action returns a #${id} repost`;
  }

  /**
   
   * Update user's reposts array.
   * Expected updateRepostDto shape: { userId: string, postId: string, action?: 'add'|'remove' }
   * - userId may be the user's `id` or `identifier`.
   */
  async update(id: number, updateRepostDto: UpdateRepostDto) {
    const { userId, postId, action } = updateRepostDto as any;

    if (!userId || !postId) {
      throw new BadRequestException('Both userId and postId are required');
    }

    // Try to find user by id first, then by identifier
    let user = await this.prisma.user.findUnique({
      where: { id: userId } as any,
    });
    if (!user) {
      user = await this.prisma.user.findUnique({
        where: { identifier: userId } as any,
      });
    }
    if (!user) {
      throw new NotFoundException('User not found');
    }

    // We only support storing reposts in the `post_id` array field of the user model.
    // Read current post_id array, default to empty array.
    const current: string[] = (user as any).post_id ?? [];

    if (action === 'remove') {
      const filtered = current.filter((r) => r !== postId);
      if (filtered.length === current.length) {
        return { message: 'no_change', reposts: current };
      }

      const updated = await this.prisma.user.update({
        where: { id: user.id },
        data: { post_id: filtered },
      });

      return { message: 'removed', reposts: updated.post_id };
    }

    // default action: add
    if (current.includes(postId)) {
      return { message: 'already_exists', reposts: current };
    }

    const updated = await this.prisma.user.update({
      where: { id: user.id },
      data: { post_id: { push: postId } },
    });

    return { message: 'added', reposts: updated.post_id };
  }

  remove(id: number) {
    return `This action removes a #${id} repost`;
  }
}
