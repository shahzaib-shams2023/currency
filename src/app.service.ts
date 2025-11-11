import { Injectable } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class AppService {
  private readonly apiKey = process.env.FREE_CURRENCY_API_KEY;
  private readonly baseUrl = 'https://api.freecurrencyapi.com/v1';

  async getCurrencies() {
    const res = await axios.get(`${this.baseUrl}/currencies`, {
      params: { apikey: this.apiKey },
    });
    return res.data;
  }

  async convert(from: string, to: string, amount: number, date?: string) {
    let url = `${this.baseUrl}/latest`;
    const params: any = { base_currency: from, currencies: to, apikey: this.apiKey };

    if (date) {
      url = `${this.baseUrl}/historical`;
      params.date = date; // format: YYYY-MM-DD
    }

    const res = await axios.get(url, { params });
    const rate = res.data.data[to];
    if (rate === undefined) throw new Error('Rate not found');

    return {
      from,
      to,
      amount,
      converted: parseFloat((amount * rate).toFixed(4)),
      rate,
      date: date || new Date().toISOString().split('T')[0],
    };
  }
}