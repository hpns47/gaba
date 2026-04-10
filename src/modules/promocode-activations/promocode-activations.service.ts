import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Transaction } from 'sequelize';
import { Sequelize } from 'sequelize-typescript';
import { PromocodeActivation } from './models/promocode-activation.model';
import { PromocodesService } from '../promocodes/promocodes.service';
import { ActivatePromocodeDto } from './dto/activate-promocode.dto';
import { PromocodeActivationResponse } from './interfaces/promocode-activation-response.interface';

@Injectable()
export class PromocodeActivationsService {
    constructor(
        @InjectModel(PromocodeActivation)
        private readonly promocodeActivationModel: typeof PromocodeActivation,
        private readonly promocodesService: PromocodesService,
        private readonly sequelize: Sequelize,
    ) {}

    async activatePromocode(code: string, dto: ActivatePromocodeDto): Promise<PromocodeActivationResponse> {
        return this.sequelize.transaction(async (transaction: Transaction) => {
            const promocode = await this.promocodesService.getPromocodeByCodeWithLock(code, transaction);

            if (!promocode) {
                throw new NotFoundException('Promocode not found');
            }

            const currentDate = new Date();
            if (promocode.expirationDate < currentDate) {
                throw new BadRequestException('Promocode has expired');
            }

            const currentActivationsCount = await this.promocodeActivationModel.count({
                where: { promocodeId: promocode.id },
                transaction,
            });

            if (currentActivationsCount >= promocode.activationLimit) {
                throw new BadRequestException('Promocode activation limit reached');
            }

            const existingActivation = await this.promocodeActivationModel.findOne({
                where: { promocodeId: promocode.id, email: dto.email },
                transaction,
            });

            if (existingActivation) {
                throw new BadRequestException('Email has already activated this promocode');
            }

            const newActivation = await this.promocodeActivationModel.create(
                {
                    promocodeId: promocode.id,
                    email: dto.email,
                },
                { transaction },
            );

            return newActivation.toJSON() as PromocodeActivationResponse;
        });
    }
}
