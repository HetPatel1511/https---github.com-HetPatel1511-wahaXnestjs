// generated-with-ai
import { IsString, IsObject, IsNumber, IsBoolean, IsOptional, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class WahaWebhookMeDto {
  @ApiProperty()
  @IsString()
  id!: string;

  @ApiProperty()
  @IsString()
  pushName!: string;
}

export class WahaWebhookPayloadDto {
  @ApiProperty()
  @IsString()
  id!: string;

  @ApiProperty()
  @IsNumber()
  timestamp!: number;

  @ApiProperty()
  @IsString()
  from!: string;

  @ApiProperty()
  @IsBoolean()
  fromMe!: boolean;

  @ApiProperty()
  @IsString()
  source!: string;

  @ApiProperty()
  @IsString()
  to!: string;

  @ApiProperty()
  @IsString()
  body!: string;

  @ApiProperty()
  @IsBoolean()
  hasMedia!: boolean;

  @ApiProperty()
  @IsOptional()
  media?: any;

  @ApiProperty()
  @IsNumber()
  ack!: number;

  @ApiProperty()
  @IsString()
  ackName!: string;

  @ApiProperty()
  @IsArray()
  vCards!: any[];

  @ApiProperty()
  @IsObject()
  _data!: Record<string, any>;
}

export class WahaWebhookEnvironmentDto {
  @ApiProperty()
  @IsString()
  version!: string;

  @ApiProperty()
  @IsString()
  engine!: string;

  @ApiProperty()
  @IsString()
  tier!: string;

  @ApiProperty()
  @IsString()
  browser!: string;
}

export class WahaWebhookDto {
  @ApiProperty()
  @IsString()
  id!: string;

  @ApiProperty()
  @IsNumber()
  timestamp!: number;

  @ApiProperty()
  @IsString()
  event!: string;

  @ApiProperty()
  @IsString()
  session!: string;

  @ApiProperty()
  @IsObject()
  metadata!: Record<string, any>;

  @ApiProperty()
  @ValidateNested()
  @Type(() => WahaWebhookMeDto)
  me!: WahaWebhookMeDto;

  @ApiProperty()
  @ValidateNested()
  @Type(() => WahaWebhookPayloadDto)
  payload!: WahaWebhookPayloadDto;

  @ApiProperty()
  @IsString()
  engine!: string;

  @ApiProperty()
  @ValidateNested()
  @Type(() => WahaWebhookEnvironmentDto)
  environment!: WahaWebhookEnvironmentDto;
}
