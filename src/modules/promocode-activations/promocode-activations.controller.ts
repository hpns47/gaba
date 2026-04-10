import { Body, Controller, Param, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { PromocodeActivationsService } from './promocode-activations.service';
import { ActivatePromocodeDto } from './dto/activate-promocode.dto';
import { PromocodeActivationResponse } from './interfaces/promocode-activation-response.interface';
import { SwaggerActivatePromocode } from './swagger/activate-promocode.swagger.decorator';

@ApiTags('Активация промокодов')
@Controller('promocodes')
export class PromocodeActivationsController {
    constructor(private readonly promocodeActivationsService: PromocodeActivationsService) {}

    @SwaggerActivatePromocode()
    @Post(':code/activate')
    async activatePromocode(
        @Param('code') code: string,
        @Body() activatePromocodeDto: ActivatePromocodeDto,
    ): Promise<PromocodeActivationResponse> {
        return this.promocodeActivationsService.activatePromocode(code, activatePromocodeDto);
    }
}
