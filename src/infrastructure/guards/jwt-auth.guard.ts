import {
    CanActivate,
    ExecutionContext,
    Injectable,
    UnauthorizedException,
} from "@nestjs/common";
import { Observable } from "rxjs";
import { JwtService } from "@nestjs/jwt";
import * as process from "process";
import { IUserRequest } from "../../interfaces/IUserRequest.interface";

@Injectable()
export class JwtAuthGuard implements CanActivate {
    constructor(private jwtService: JwtService) {}

    canActivate(
        context: ExecutionContext,
    ): boolean | Promise<boolean> | Observable<boolean> {
        const req: IUserRequest = context.switchToHttp().getRequest();
        const authHeader: string | null = req.headers.get("authorization");

        if (authHeader) {
            const bearer = authHeader.split(" ")[0];
            const token = authHeader.split(" ")[1];

            if (bearer !== "Bearer" || !token) {
                throw new UnauthorizedException({
                    message: "Необходима авторизация",
                });
            }

            req.user = this.jwtService.verify(token, {
                secret: process.env.JWT_SECRET,
            });

            return true;
        }

        throw new UnauthorizedException({
            message: "Необходима авторизация",
        });
    }
}
