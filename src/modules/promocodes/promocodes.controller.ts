import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { PromocodesService } from './promocodes.service';
import { CreatePromocodeDto } from './dto/create-promocode.dto';
import { PromocodeResponse } from './interfaces/promocode-response.interface';
import { SwaggerCreatePromocode } from './swagger/create-promocode.swagger.decorator';
import { SwaggerGetPromocodes } from './swagger/get-promocodes.swagger.decorator';
import { SwaggerGetPromocodeById } from './swagger/get-promocode-by-id.swagger.decorator';

@ApiTags('Промокоды')
@Controller('promocodes')
export class PromocodesController {
    constructor(private readonly promocodesService: PromocodesService) {}

    @SwaggerCreatePromocode()
    @Post()
    async createPromocode(@Body() createPromocodeDto: CreatePromocodeDto): Promise<PromocodeResponse> {
        return this.promocodesService.createPromocode(createPromocodeDto);
    }

    @SwaggerGetPromocodes()
    @Get()
    async getPromocodes(): Promise<PromocodeResponse[]> {
        return this.promocodesService.getPromocodes();
    }

    @SwaggerGetPromocodeById()
    @Get(':id')
    async getPromocodeById(@Param('id') id: string): Promise<PromocodeResponse> {
        return this.promocodesService.getPromocodeById(id);
    }
}
