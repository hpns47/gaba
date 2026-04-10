import { applyDecorators } from '@nestjs/common';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';

export function SwaggerCreatePromocode() {
    return applyDecorators(
        ApiOperation({ summary: 'Создание нового промокода', description: 'Позволяет создать новый промокод с ограничением по количеству активаций и сроку действия.' }),
        ApiResponse({ status: 201, description: 'Промокод успешно создан.' }),
        ApiResponse({ status: 400, description: 'Некорректные данные или промокод с таким кодом уже существует.' })
    );
}
