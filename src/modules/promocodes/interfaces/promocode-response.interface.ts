export interface PromocodeResponse {
    id: string;
    code: string;
    discountPercentage: number;
    activationLimit: number;
    expirationDate: Date;
    createdAt: Date;
    updatedAt: Date;
}
