import { HttpException, HttpStatus } from "@nestjs/common";
import { ValidationError } from "./interfaces/validation-exception.interface";

export class ValidationException extends HttpException {
    messages: ValidationError[];

    constructor(public validationErrors: ValidationError[]) {
        super(validationErrors, HttpStatus.BAD_REQUEST);
        this.messages = validationErrors;
    }
}
