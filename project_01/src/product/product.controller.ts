import {
  Controller,
  Post,
  Get,
  Put,
  Delete,
  Body,
  Param,
  UseGuards,
  Query,
} from '@nestjs/common';
import { ProductService } from './product.service';
import { JwtAuthGuard } from 'src/auth/jwt-auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard) 
@Controller('product')
export class ProductController {
  constructor(private productService: ProductService) {}


  @Post()
  create(@Body() body) {
    return this.productService.create(body);
  }


  // Example: product?name=phone&minPrice=100&maxPrice=500
  @Get()
  findAll(@Query() query) {
    return this.productService.findAll(query);
  }


  @Put(':id')
  update(@Param('id') id: string, @Body() body) {
    return this.productService.update(id, body);
  }


  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.productService.delete(id);
  }
}
