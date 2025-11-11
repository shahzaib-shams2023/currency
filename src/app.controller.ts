import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('currencies')
  getCurrencies() {
    return this.appService.getCurrencies();
  }

  @Post('convert')
  convert(
    @Body('from') from: string,
    @Body('to') to: string,
    @Body('amount') amount: number,
    @Body('date') date?: string,
  ) {
    return this.appService.convert(from, to, amount, date);
  }
}