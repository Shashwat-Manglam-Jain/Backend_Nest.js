import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Product } from './product.schema';

@Injectable()
export class ProductService {
  constructor(
    @InjectModel(Product.name) private productModel: Model<Product>,
  ) {}

  //Create
  create(data) {
    return new this.productModel(data).save();
  }

  //Get all with filters
  async findAll(query) {
    const filter: any = {};

    //Name search
    if (query.name) {
      filter.name = { $regex: query.name, $options: 'i' };
    }

    //Price range
    if (query.minPrice) {
      filter.price = { ...filter.price, $gte: Number(query.minPrice) };
    }

    if (query.maxPrice) {
      filter.price = { ...filter.price, $lte: Number(query.maxPrice) };
    }

    return this.productModel.find(filter);
  }

  // Update
  async update(id: string, data) {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid product id');
    }

    const product = await this.productModel.findByIdAndUpdate(
      id,
      data,
      { new: true },
    );

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    return product;
  }

  // Delete
  async delete(id: string) {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid product id');
    }

    const product = await this.productModel.findByIdAndDelete(id);

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    return { message: 'Product deleted successfully' };
  }
}
