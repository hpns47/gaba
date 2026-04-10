import { Column, DataType, Model, Table, HasMany } from 'sequelize-typescript';
import { PromocodeActivation } from '../../promocode-activations/models/promocode-activation.model';
import { PromocodeCreationAttributes } from '../interfaces/promocode-creation.interface';

@Table({ tableName: 'promocodes', timestamps: true })
export class Promocode extends Model<Promocode, PromocodeCreationAttributes> {
    @Column({
        type: DataType.UUID,
        defaultValue: DataType.UUIDV4,
        primaryKey: true,
    })
    declare id: string;

    @Column({
        type: DataType.STRING,
        unique: true,
        allowNull: false,
    })
    declare code: string;

    @Column({
        type: DataType.INTEGER,
        allowNull: false,
    })
    declare discountPercentage: number;

    @Column({
        type: DataType.INTEGER,
        allowNull: false,
    })
    declare activationLimit: number;

    @Column({
        type: DataType.DATE,
        allowNull: false,
    })
    declare expirationDate: Date;

    @HasMany(() => PromocodeActivation)
    declare activations: PromocodeActivation[];
}
