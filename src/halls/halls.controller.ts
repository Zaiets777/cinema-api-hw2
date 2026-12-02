import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Post,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { HallsService } from './halls.service';
import { CreateHallDto } from './dto/create-hall.dto';

@ApiTags('halls')
@Controller('halls')
export class HallsController {
  constructor(private readonly hallsService: HallsService) {}

  @Post()
  @ApiOperation({ summary: 'Створити новий зал' })
  @ApiCreatedResponse({ description: 'Зал успішно створено' })
  @ApiBadRequestResponse({ description: 'Невалідні дані залу' })
  @ApiConflictResponse({ description: 'Зал із такою назвою вже існує' })
  create(@Body() createHallDto: CreateHallDto) {
    return this.hallsService.create(createHallDto);
  }

  @Get()
  @ApiOperation({ summary: 'Отримати список усіх залів' })
  @ApiOkResponse({ description: 'Список залів' })
  findAll() {
    return this.hallsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Отримати зал за ID' })
  @ApiOkResponse({ description: 'Дані залу' })
  @ApiBadRequestResponse({ description: 'Невалідний формат UUID' })
  @ApiNotFoundResponse({ description: 'Зал не знайдено' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.hallsService.findOne(id);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Видалити зал' })
  @ApiNoContentResponse({ description: 'Зал успішно видалено' })
  @ApiBadRequestResponse({ description: 'Невалідний формат UUID' })
  @ApiNotFoundResponse({ description: 'Зал не знайдено' })
  @ApiConflictResponse({ description: 'Неможливо видалити зал із сеансами' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.hallsService.remove(id);
  }
}