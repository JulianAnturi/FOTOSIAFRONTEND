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
  async headers() {
    return [
      {
        // Esto aplicará los siguientes encabezados a todas las rutas en su aplicación.
        source: '/:path*',
        headers: [
          {
            // Permitir el acceso desde cualquier origen.
            key: 'Access-Control-Allow-Credentials',
            value: 'true',
          },
          {
            // Permitir encabezados de origen específicos.
            key: 'Access-Control-Allow-Origin',
            value: '*',
          },
          {
            // Permitir los siguientes encabezados.
            key: 'Access-Control-Allow-Headers',
            value: 'Origin,X-Requested-With,Content-Type,Accept,Authorization',
          },
          {
            // Permitir los siguientes métodos HTTP.
            key: 'Access-Control-Allow-Methods',
            value: 'GET,OPTIONS,PATCH,DELETE,POST,PUT',
          },
          {
            // Permitir que el navegador obtenga credenciales de la respuesta.
            key: 'Access-Control-Allow-Credentials',
            value: 'true',
          },
        ],
      },
    ];
  },
}

module.exports = nextConfig;
