import { IsEmail, IsNotEmpty, IsString, IsUUID } from 'class-validator';

export class EnsureUserDto {
  @IsUUID()
  id: string;

  @IsEmail()
  email: string;

  @IsString()
  @IsNotEmpty()
  fullName: string;
}