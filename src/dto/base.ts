import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsOptional, IsPositive, Min } from 'class-validator';

export class PaginationDto {
  @ApiPropertyOptional({
    description: 'Page number for pagination',
    type: Number,
  })
  @IsInt()
  @IsOptional()
  @IsPositive()
  page?: number;

  @ApiPropertyOptional({
    description: 'Number of items per page for pagination',
    type: Number,
  })
  @IsInt()
  @IsOptional()
  @IsPositive()
  @Min(10)
  limit?: number;
}
