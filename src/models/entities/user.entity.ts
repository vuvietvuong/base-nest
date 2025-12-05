import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity({ name: 'tb_user' })
export class UserEntity {
  @PrimaryGeneratedColumn({ name: 'id' })
  id: number;
  @Column({ name: 'address', unique: true })
  address: string;
  @Column({ name: 'email', unique: true, nullable: true })
  email: string;
  @Column({ name: 'is_login', default: true })
  isLogin: boolean;
  @Column({ name: 'is_verify', default: false })
  isVerify: boolean;
  @Column({ name: 'verification_token', nullable: true, unique: true })
  verificationToken: string;
  @CreateDateColumn({
    name: 'created_at',
    type: 'timestamp',
  })
  createdAt: number;
  @UpdateDateColumn({
    name: 'updated_at',
    type: 'timestamp',
  })
  updatedAt: number;
}
