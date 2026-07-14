import { Injectable } from '@nestjs/common';

@Injectable()
export class ProductsService {
  getAllProducts(): string {
    return 'Это список продуктов (пока заглушка)';
  }
}
