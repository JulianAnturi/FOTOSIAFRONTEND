/**
 * @type {import('next').NextConfig}
 * 
 */
// import { WEB } from './src/config/links';
const nextConfig = {
  reactStrictMode: true, // Activa el modo estricto para React
  swcMinify: true,       // Utiliza SWC para minificar el código
  // output: 'export',
  poweredByHeader: false, // Desactiva el encabezado 'X-Powered-By' para hacerlo menos identificable
  images: {
    // domains: [WEB], // Permite imágenes desde dominios específicos
  },
  env: {
    customKey: 'value', // Variables de entorno accesibles desde el código
  },
  async redirects() {
    return [
      {
        source: '/old-path',
        destination: '/new-path',
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: '/old-api/:path*',
        destination: '/new-api/:path*',
      },
    ];
  },
}

module.exports = nextConfig;
