import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type MemeDocument = Meme & Document;

@Schema({ timestamps: true })
export class Meme {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  imageUrl: string;
}

export const MemeSchema = SchemaFactory.createForClass(Meme);
