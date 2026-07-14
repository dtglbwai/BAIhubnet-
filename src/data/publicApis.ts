export interface PublicAPI {
  API: string;
  Description: string;
  Auth: string;
  HTTPS: boolean;
  Cors: string;
  Category: string;
}

export const publicApis: PublicAPI[] = [
  { API: 'AdoptAPet', Description: 'Resource to help you find your new best friend', Auth: 'apiKey', HTTPS: true, Cors: 'yes', Category: 'Animals' },
  { API: 'Axolotl', Description: 'Collection of axolotl pictures and facts', Auth: '', HTTPS: true, Cors: 'yes', Category: 'Animals' },
  { API: 'Cat', Description: 'Pictures of cats', Auth: 'apiKey', HTTPS: true, Cors: 'yes', Category: 'Animals' },
  { API: 'Dog', Description: 'Dog images', Auth: 'apiKey', HTTPS: true, Cors: 'yes', Category: 'Animals' },
  { API: 'Cat Facts', Description: 'Daily cat facts', Auth: '', HTTPS: true, Cors: 'yes', Category: 'Animals' },
  { API: 'CoinDesk', Description: 'Bitcoin price index', Auth: '', HTTPS: true, Cors: 'yes', Category: 'Cryptocurrency' },
  { API: 'CoinGecko', Description: 'Cryptocurrency data', Auth: '', HTTPS: true, Cors: 'yes', Category: 'Cryptocurrency' },
  { API: 'OpenWeatherMap', Description: 'Weather data', Auth: 'apiKey', HTTPS: true, Cors: 'yes', Category: 'Weather' },
];
