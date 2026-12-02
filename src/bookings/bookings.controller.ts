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
import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';

@ApiTags('bookings')
@Controller()
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Post('showings/:id/bookings')
  @ApiOperation({ summary: 'Забронювати місця на сеанс' })
  @ApiCreatedResponse({ description: 'Бронювання успішно створено' })
  @ApiBadRequestResponse({
    description: 'Невалідні дані або місце виходить за межі залу',
  })
  @ApiNotFoundResponse({ description: 'Сеанс не знайдено' })
  @ApiConflictResponse({ description: 'Одне або кілька місць уже заброньовані' })
  create(
    @Param('id', ParseUUIDPipe) showingId: string,
    @Body() createBookingDto: CreateBookingDto,
  ) {
    return this.bookingsService.create(showingId, createBookingDto);
  }

  @Get('bookings')
  @ApiOperation({ summary: 'Отримати список усіх бронювань' })
  @ApiOkResponse({ description: 'Список бронювань' })
  findAll() {
    return this.bookingsService.findAll();
  }

  @Get('showings/:id/bookings')
  @ApiOperation({ summary: 'Отримати бронювання для конкретного сеансу' })
  @ApiOkResponse({ description: 'Список бронювань сеансу' })
  @ApiBadRequestResponse({ description: 'Невалідний формат UUID' })
  @ApiNotFoundResponse({ description: 'Сеанс не знайдено' })
  findByShowing(@Param('id', ParseUUIDPipe) showingId: string) {
    return this.bookingsService.findByShowing(showingId);
  }

  @Get('showings/:id/seats')
  @ApiOperation({ summary: 'Отримати карту місць для сеансу' })
  @ApiOkResponse({ description: 'Карта місць із позначками зайнятості' })
  @ApiBadRequestResponse({ description: 'Невалідний формат UUID' })
  @ApiNotFoundResponse({ description: 'Сеанс не знайдено' })
  getSeats(@Param('id', ParseUUIDPipe) showingId: string) {
    return this.bookingsService.getSeatsForShowing(showingId);
  }

  @Delete('bookings/:id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Скасувати бронювання та звільнити місця' })
  @ApiNoContentResponse({ description: 'Бронювання успішно видалено' })
  @ApiBadRequestResponse({ description: 'Невалідний формат UUID' })
  @ApiNotFoundResponse({ description: 'Бронювання не знайдено' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.bookingsService.remove(id);
  }
}