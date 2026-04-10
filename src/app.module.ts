import { Module } from "@nestjs/common";
import { ConfigHostModule } from "./config/config.module";
import { AppController } from "./app.controller";
import { DatabaseModule } from "./modules/database/database.module";
import { CacheModule } from "./modules/cache/cache.module";
import { PromocodesModule } from "./modules/promocodes/promocodes.module";
import { PromocodeActivationsModule } from "./modules/promocode-activations/promocode-activations.module";

@Module({
    imports: [
        ConfigHostModule,
        DatabaseModule,
        CacheModule,
        PromocodesModule,
        PromocodeActivationsModule,
    ],
    controllers: [AppController],
    providers: [],
})
export class AppModule {}
