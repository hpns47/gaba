import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty } from 'class-validator';

export class ActivatePromocodeDto {
    @ApiProperty({ description: 'Email пользователя для активации промокода', example: 'user@example.com' })
    @IsNotEmpty()
    @IsEmail()
    email: string;
}
