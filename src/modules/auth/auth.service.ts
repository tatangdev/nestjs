import { Injectable } from '@nestjs/common';
import { RegisterInput } from './auth.dto';

@Injectable()
export class AuthService {
  async register(data: RegisterInput) {
    // Here you use the inferred type
    const result = await this.resolveAfter2Seconds();
    console.log({ result, data });
  }

  private resolveAfter2Seconds() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve('resolved');
      }, 2000);
    });
  }
}
