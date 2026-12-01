import { Module } from '@nestjs/common';
import { QuizBuilderController } from './quizzes.controller';
import { QuizzesService } from './quizzes.service';

@Module({ controllers: [QuizBuilderController], providers: [QuizzesService], exports: [QuizzesService] })
export class QuizzesModule {}
