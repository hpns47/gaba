import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsInt, IsNotEmpty, IsString, Max, Min } from 'class-validator';

export class CreatePromocodeDto {
    @ApiProperty({ description: 'Уникальный код промокода', example: 'SUMMER2025' })
    @IsNotEmpty()
    @IsString()
    code: string;

    @ApiProperty({ description: 'Процент скидки', minimum: 1, maximum: 100, example: 15 })
    @IsNotEmpty()
    @IsInt()
    @Min(1)
    @Max(100)
    discountPercentage: number;

    @ApiProperty({ description: 'Лимит активаций промокода', minimum: 1, example: 100 })
    @IsNotEmpty()
    @IsInt()
    @Min(1)
    activationLimit: number;

    @ApiProperty({ description: 'Дата и время истечения срока действия промокода', example: '2026-12-31T23:59:59Z' })
    @IsNotEmpty()
    @IsDateString()
    expirationDate: string;
}
