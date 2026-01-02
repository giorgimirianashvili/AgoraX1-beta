import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { RegModule } from './reg/reg.module';
import { DelModule } from './del/del.module';
import { AuthModule } from './auth/auth.module';
import { BlogModule } from './blog/blog.module';
import { UsersModule } from './users/users.module';
import { LikeModule } from './like/like.module';
import { DislikeModule } from './dislike/dislike.module';
import { CommentModule } from './comment/comment.module';
import { RepostModule } from './repost/repost.module';
import { JwtverifierModule } from './jwtverifier/jwtverifier.module';

@Module({
  imports: [
    RegModule,
    DelModule,
    AuthModule,
    BlogModule,
    UsersModule,
    LikeModule,
    DislikeModule,
    CommentModule,
    RepostModule,
    JwtverifierModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
