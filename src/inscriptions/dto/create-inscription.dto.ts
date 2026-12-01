import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsInt, Min } from 'class-validator';

export class CreateInscriptionDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  @Min(1)
  etudiantId: number;

  @ApiProperty({ example: 1 })
  @IsInt()
  @Min(1)
  coursId: number;

  @ApiProperty({ example: '2026-12-01' })
  @IsString()
  @IsNotEmpty()
  date: string;
}