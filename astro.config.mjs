import { networkInterfaces } from 'node:os';

function developmentHost() {
  if (process.env.DEV_HOST) return process.env.DEV_HOST;
  const addresses = Object.entries(networkInterfaces()).flatMap(([name, list]) =>
    list.filter(ip => !ip.internal && ip.family === 'IPv4' &&
      /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(ip.address))
      .map(ip => ({name, address: ip.address}))
  );
  const wifi = addresses.filter(ip => /^(wi-?fi|wl)/i.test(ip.name));
  const choices = wifi.length ? wifi : addresses;
  return choices.length === 1 ? choices[0].address : 'localhost';
}

export default {
  site: 'https://hhebb.github.io',
  base: '/',
  devToolbar: { enabled: false },
  server: { host: process.env.npm_lifecycle_event === 'dev' ? developmentHost() : 'localhost' },
};
