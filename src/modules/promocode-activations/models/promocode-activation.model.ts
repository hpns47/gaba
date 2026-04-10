import { Column, DataType, Model, Table, ForeignKey, BelongsTo } from 'sequelize-typescript';
import { Promocode } from '../../promocodes/models/promocode.model';
import { PromocodeActivationCreationAttributes } from '../interfaces/promocode-activation-creation.interface';

@Table({ tableName: 'promocode_activations', timestamps: true })
export class PromocodeActivation extends Model<PromocodeActivation, PromocodeActivationCreationAttributes> {
    @Column({
        type: DataType.UUID,
        defaultValue: DataType.UUIDV4,
        primaryKey: true,
    })
    declare id: string;

    @ForeignKey(() => Promocode)
    @Column({
        type: DataType.UUID,
        allowNull: false,
    })
    declare promocodeId: string;

    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    declare email: string;

    @BelongsTo(() => Promocode)
    declare promocode: Promocode;
}
