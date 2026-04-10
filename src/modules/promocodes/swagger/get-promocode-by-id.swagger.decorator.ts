import { applyDecorators } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';

export function SwaggerGetPromocodeById() {
    return applyDecorators(
        ApiOperation({ summary: 'Получение промокода по его ID', description: 'Возвращает детальную информацию о промокоде по указанному UUID.' }),
        ApiParam({ name: 'id', description: 'Уникальный идентификатор промокода (UUID)' }),
        ApiResponse({ status: 200, description: 'Промокод успешно получен.' }),
        ApiResponse({ status: 404, description: 'Промокод не найден.' })
    );
}
