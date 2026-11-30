import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';
import { User } from '../users/entities/user.entity';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { ApiException } from '../common/exceptions/api.exception';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  // Valida duplicados, guarda la contraseña como hash y devuelve una sesión.
  async register(dto: RegisterDto) {
    const existing = await this.usersService.findByEmail(dto.email);
    if (existing) throw new ApiException(409, 'EMAIL_TAKEN', 'Email already registered');

    const passwordHash = await bcrypt.hash(dto.password, 10);
    const user = await this.usersService.create({
      nombre: dto.nombre,
      email: dto.email,
      passwordHash,
      rol: 'estudiante',
    });
    const token = this.signToken(user);
    return { token, user: this.usersService.toPublic(user) };
  }

  // Compara la contraseña con el hash almacenado antes de emitir el JWT.
  async login(dto: LoginDto) {
    const user = await this.usersService.findByEmail(dto.email);
    if (!user) throw new ApiException(401, 'INVALID_CREDENTIALS', 'Invalid email or password');

    const valid = await bcrypt.compare(dto.password, user.passwordHash);
    if (!valid) throw new ApiException(401, 'INVALID_CREDENTIALS', 'Invalid email or password');

    const token = this.signToken(user);
    return { token, user: this.usersService.toPublic(user) };
  }

  private signToken(user: Pick<User, 'id' | 'email' | 'rol'>): string {
    return this.jwtService.sign({ sub: user.id, email: user.email, rol: user.rol });
  }
}
