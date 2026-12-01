import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsEmail } from 'class-validator';

export class CreateEtudiantDto {
  @ApiProperty({ example: 'Amira Ben Ali' })
  @IsString()
  @IsNotEmpty()
  nom: string;

  @ApiProperty({ example: 'amira@example.com' })
  @IsEmail()
  email: string;
}