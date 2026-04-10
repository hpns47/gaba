import { applyDecorators } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';

export function SwaggerActivatePromocode() {
    return applyDecorators(
        ApiOperation({ summary: 'Активация промокода', description: 'Привязывает email к промокоду, если не превышен лимит и не истек срок действия.' }),
        ApiParam({ name: 'code', description: 'Символьный код промокода', example: 'SUMMER2025' }),
        ApiResponse({ status: 201, description: 'Промокод успешно активирован.' }),
        ApiResponse({ status: 400, description: 'Лимит активаций исчерпан, промокод истек, или этот email уже активировал промокод.' }),
        ApiResponse({ status: 404, description: 'Промокод не найден.' })
    );
}
