import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Query,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { ShowingsService } from './showings.service';
import { CreateShowingDto } from './dto/create-showing.dto';
import { GetShowingsQueryDto } from './dto/get-showings-query.dto';
import {
  PaginatedShowingsResponseDto,
  ShowingItemDto,
} from './dto/paginated-showings-response.dto';

@ApiTags('showings')
@Controller('showings')
export class ShowingsController {
  constructor(private readonly showingsService: ShowingsService) {}

  @Post()
  @ApiOperation({ summary: 'Створити новий сеанс' })
  @ApiCreatedResponse({
    description: 'Сеанс успішно створено',
    type: ShowingItemDto,
  })
  @ApiBadRequestResponse({ description: 'Невалідні дані сеансу' })
  @ApiNotFoundResponse({ description: 'Фільм або зал не знайдено' })
  create(@Body() createShowingDto: CreateShowingDto) {
    return this.showingsService.create(createShowingDto);
  }

  @Get()
  @ApiOperation({
    summary: 'Отримати список сеансів із фільтрацією, сортуванням та пагінацією',
  })
  @ApiOkResponse({
    description: 'Сторінка сеансів',
    type: PaginatedShowingsResponseDto,
  })
  @ApiBadRequestResponse({ description: 'Невалідні query-параметри' })
  findAll(@Query() query: GetShowingsQueryDto) {
    return this.showingsService.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Отримати сеанс за ID' })
  @ApiOkResponse({
    description: 'Дані сеансу',
    type: ShowingItemDto,
  })
  @ApiBadRequestResponse({ description: 'Невалідний формат UUID' })
  @ApiNotFoundResponse({ description: 'Сеанс не знайдено' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.showingsService.findOne(id);
  }
}