import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { PromocodeActivation } from './models/promocode-activation.model';
import { PromocodeActivationsService } from './promocode-activations.service';
import { PromocodeActivationsController } from './promocode-activations.controller';
import { PromocodesModule } from '../promocodes/promocodes.module';

@Module({
    imports: [SequelizeModule.forFeature([PromocodeActivation]), PromocodesModule],
    providers: [PromocodeActivationsService],
    controllers: [PromocodeActivationsController],
    exports: [PromocodeActivationsService],
})
export class PromocodeActivationsModule {}
