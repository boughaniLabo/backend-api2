import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Admin } from '../admin/admin.entity';
import * as bcrypt from 'bcryptjs';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Admin)
    private adminRepo: Repository<Admin>,
    private jwtService: JwtService,
  ) {}

  async register(username: string, password: string) {
    const existing = await this.adminRepo.findOne({ where: { username } });
    if (existing) throw new Error('Username already exists');
    const hashed = await bcrypt.hash(password, 10);
    const admin = this.adminRepo.create({ username, password: hashed });
    await this.adminRepo.save(admin);
    return { message: 'Admin registered' };
  }

  async login(username: string, password: string) {
    const admin = await this.adminRepo.findOne({ where: { username } });
    if (!admin) throw new UnauthorizedException('Invalid credentials');
    const valid = await bcrypt.compare(password, admin.password);
    if (!valid) throw new UnauthorizedException('Invalid credentials');
    const payload = { sub: admin.id, username: admin.username };
    const token = await this.jwtService.signAsync(payload);
    return { access_token: token };
  }

  async validateAdminPayload(payload: { sub: number; username: string }) {
    return this.adminRepo.findOne({ where: { id: payload.sub, username: payload.username } });
  }
}
