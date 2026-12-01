import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateCoursDto {
  @ApiProperty({ example: 'Développement Web NestJS' })
  @IsString()
  @IsNotEmpty()
  titre: string;
}