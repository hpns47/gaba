import { applyDecorators } from '@nestjs/common';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';

export function SwaggerGetPromocodes() {
    return applyDecorators(
        ApiOperation({ summary: 'Получение списка всех промокодов', description: 'Возвращает полный список существующих промокодов.' }),
        ApiResponse({ status: 200, description: 'Список промокодов успешно получен.' })
    );
}
