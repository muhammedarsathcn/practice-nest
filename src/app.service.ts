import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    const a = 10;
    console.log(a);
    console.log(a + a);
    const user={name:"ars"}
    return 'Hello World!';
  }
}
