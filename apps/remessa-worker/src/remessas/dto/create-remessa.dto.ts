import { IsString, IsUrl } from 'class-validator';

export class CreateRemessaDto {
  @IsUrl({}, { message: 'O campo fileUrl deve ser uma URL válida.' })
  @IsString()
  fileUrl: string;
}