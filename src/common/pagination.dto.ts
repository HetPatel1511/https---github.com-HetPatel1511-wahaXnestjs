// generated-with-ai
import { Transform } from 'class-transformer';
import { IsInt, IsOptional, Max, Min } from 'class-validator';

export class PageQueryDto {
  @IsOptional()
  @Transform(({ value }) => parseInt(value, 10))
  @IsInt()
  @Min(1)
  page?: number = 1;

  @IsOptional()
  @Transform(({ value }) => parseInt(value, 10))
  @IsInt()
  @Min(1)
  @Max(100)
  size?: number = 20;
}

export const toSkipTake = (q: PageQueryDto) => {
  const page = q.page ?? 1;
  const size = q.size ?? 20;
  const skip = (page - 1) * size;
  const take = size;
  return { skip, take };
};


