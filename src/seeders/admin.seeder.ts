import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AdminEntity } from '@/models/entities/admin.entity';
import { Configuration } from "@/config";
import * as bcrypt from 'bcrypt';

@Injectable()
export class AdminSeeder {
    constructor(
        @InjectRepository(AdminEntity)
        private readonly adminRepository: Repository<AdminEntity>,
    ) {}

    async seed() {
        const adminInfo = {
            email: 'admin@gmail.vn',
            password: await bcrypt.hash("password", Configuration.SALT)
        };
        const existingAdmin = await this.adminRepository.findOne({ where: { email: adminInfo.email } })
        if (!existingAdmin) {
            const admin = this.adminRepository.create(adminInfo);
            await this.adminRepository.save(admin);
        }
    }
}
