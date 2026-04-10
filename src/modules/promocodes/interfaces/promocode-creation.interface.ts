export interface PromocodeCreationAttributes {
    code: string;
    discountPercentage: number;
    activationLimit: number;
    expirationDate: Date;
}
