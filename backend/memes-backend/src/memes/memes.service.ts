import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import axios from 'axios';

import { Meme } from './meme.schema';
import { CreateMemeDto } from './create-meme.dto';
import { UpdateMemeDto } from './update-meme.dto';
import { ImgflipMeme } from './imgflip.interface';

@Injectable()
export class MemesService implements OnModuleInit {
  constructor(
    @InjectModel(Meme.name)
    private readonly memeModel: Model<Meme>,
  ) {}

  // 🔹 רץ אוטומטית כשהשרת עולה
  async onModuleInit(): Promise<void> {
    const count = await this.memeModel.countDocuments().exec();

    if (count === 0) {
      console.log('📥 No memes found, seeding from Imgflip...');
      await this.seedFromImgflip();
    } else {
      console.log(`✅ Memes already exist (${count})`);
    }
  }

  // 🔹 משיכת memes מ־Imgflip ושמירה ל־DB
  private async seedFromImgflip(): Promise<void> {
    const response = await axios.get<{
      data: {
        memes: ImgflipMeme[];
      };
    }>('https://api.imgflip.com/get_memes');

    const memes = response.data.data.memes.map((m) => ({
      name: m.name,
      imageUrl: m.url,
    }));

    await this.memeModel.insertMany(memes);
    console.log(`🎉 Seeded ${memes.length} memes`);
  }

  // 🔹 POST /memes
  async create(dto: CreateMemeDto): Promise<Meme> {
    const meme = new this.memeModel(dto);
    return meme.save();
  }

  // 🔹 GET /memes?page=1&limit=10
  async findAllPaginated(page: number, limit: number): Promise<Meme[]> {
    const skip = (page - 1) * limit;

    return this.memeModel.find().skip(skip).limit(limit).exec();
  }

  // 🔹 PUT /memes/:id
  async update(id: string, dto: UpdateMemeDto): Promise<Meme | null> {
    return this.memeModel
      .findByIdAndUpdate(id, { $set: dto }, { new: true })
      .exec();
  }
}
