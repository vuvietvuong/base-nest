import { NestFactory } from "@nestjs/core";
import { AdminSeeder } from "@/seeders/admin.seeder";
import { AppModule } from "@/app.module";

async function runAllSeeder() {
    NestFactory.createApplicationContext(AppModule)
        .then(appContext => {
            const adminSeeder = appContext.get(AdminSeeder);
            adminSeeder.seed().finally(() => appContext.close());
        })
        .catch(error => {
            throw error;
        });
}
runAllSeeder();
