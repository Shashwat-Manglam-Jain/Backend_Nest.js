import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';
import { User } from './user.schema';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User.name) private userModel: Model<User>,
    private jwtService: JwtService,
  ) {}

  async register(data) {
    const hashedPassword = await bcrypt.hash(data.password, 10);
    const user = new this.userModel({
      ...data,
      password: hashedPassword,
    });
    return user.save();
  }

  async login(data) {
  //  password explicitly select
  const user = await this.userModel
    .findOne({ email: data.email })
    .select('+password');

  if (!user) {
    throw new UnauthorizedException('Invalid credentials');
  }

  if (!data.password) {
    throw new UnauthorizedException('Password missing');
  }

  const isMatch = await bcrypt.compare(
    data.password,
    user.password, // ab defined
  );

  if (!isMatch) {
    throw new UnauthorizedException('Invalid credentials');
  }

  const payload = { id: user._id, email: user.email };
  const token = this.jwtService.sign(payload);

  return {
    message: 'Login successful',
    token,
  };
}

}
