import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Promocode } from './models/promocode.model';
import { PromocodesService } from './promocodes.service';
import { PromocodesController } from './promocodes.controller';

@Module({
    imports: [SequelizeModule.forFeature([Promocode])],
    providers: [PromocodesService],
    controllers: [PromocodesController],
    exports: [PromocodesService],
})
export class PromocodesModule {}
