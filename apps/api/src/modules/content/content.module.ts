import { Module } from '@nestjs/common';
import { CoursesModule } from '../courses/courses.module';
import { QuizzesModule } from '../quizzes/quizzes.module';
import { ContentController } from './content.controller';
import { ContentService } from './content.service';

@Module({ imports: [CoursesModule, QuizzesModule], controllers: [ContentController], providers: [ContentService], exports: [ContentService] })
export class ContentModule {}
