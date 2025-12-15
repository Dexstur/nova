import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class StandardResponse<T = any> {
  @ApiProperty({ description: 'Response message' })
  message: string;

  @ApiProperty({})
  data: T;
}

export class PaginatedResponse<T> extends StandardResponse<T[]> {
  @ApiProperty({ description: 'Current page number', example: 1 })
  page: number;

  @ApiProperty({ description: 'Number of items per page', example: 30 })
  limit: number;

  @ApiProperty({ description: 'Total number of items', example: 50 })
  total: number;

  @ApiProperty()
  data: T[];
}
