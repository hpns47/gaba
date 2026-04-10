import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Promocode } from './models/promocode.model';
import { CreatePromocodeDto } from './dto/create-promocode.dto';
import { PromocodeResponse } from './interfaces/promocode-response.interface';

@Injectable()
export class PromocodesService {
    constructor(
        @InjectModel(Promocode)
        private readonly promocodeModel: typeof Promocode,
    ) {}

    async createPromocode(dto: CreatePromocodeDto): Promise<PromocodeResponse> {
        const existingPromocode = await this.promocodeModel.findOne({ where: { code: dto.code } });
        if (existingPromocode) {
            throw new BadRequestException('Promocode with this code already exists');
        }

        const newPromocode = await this.promocodeModel.create({
            code: dto.code,
            discountPercentage: dto.discountPercentage,
            activationLimit: dto.activationLimit,
            expirationDate: new Date(dto.expirationDate),
        });

        return newPromocode.toJSON() as PromocodeResponse;
    }

    async getPromocodes(): Promise<PromocodeResponse[]> {
        const promocodes = await this.promocodeModel.findAll();
        return promocodes.map((promocode) => promocode.toJSON() as PromocodeResponse);
    }

    async getPromocodeById(id: string): Promise<PromocodeResponse> {
        const promocode = await this.promocodeModel.findByPk(id);
        if (!promocode) {
            throw new NotFoundException('Promocode not found');
        }
        return promocode.toJSON() as PromocodeResponse;
    }

    async getPromocodeByCodeWithLock(code: string, transaction: any): Promise<Promocode | null> {
        return this.promocodeModel.findOne({
            where: { code },
            transaction,
            lock: transaction.LOCK?.UPDATE || transaction.constructor.LOCK.UPDATE,
        });
    }
}
