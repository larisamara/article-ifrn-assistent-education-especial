import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsuarioService } from '../usuario/usuario.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly usuarioService: UsuarioService,
    private readonly jwtService: JwtService,
  ) {}

  async register(registerDto: RegisterDto) {
    const existing = await this.usuarioService.findByEmail(registerDto.email);
    if (existing) {
      throw new ConflictException('E-mail já cadastrado');
    }

    const hashedPassword = await bcrypt.hash(registerDto.senha, 10);
    const user = await this.usuarioService.create({
      ...registerDto,
      senha: hashedPassword,
    });

    const { senha, ...result } = user;
    return result;
  }

  async login(loginDto: LoginDto) {
    const user = await this.usuarioService.findByEmail(loginDto.email);
    if (!user) {
      throw new UnauthorizedException('E-mail ou senha incorretos');
    }

    const isPasswordValid = await bcrypt.compare(loginDto.senha, user.senha);
    if (!isPasswordValid) {
      throw new UnauthorizedException('E-mail ou senha incorretos');
    }

    const payload = { sub: user.id, email: user.email, role: user.role };
    const token = this.jwtService.sign(payload);

    const { senha, ...usuario } = user;
    return { token, usuario };
  }

  async validateUser(id: string) {
    const user = await this.usuarioService.findById(id);
    if (!user) {
      return null;
    }
    const { senha, ...result } = user;
    return result;
  }
}
