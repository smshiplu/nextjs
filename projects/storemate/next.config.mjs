/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.britannica.com', // Replace with your external image domain
        port: '',
        pathname: '/**', // Use wildcards to match all paths
      },
      {
        protocol: 'https',
        hostname: 'cdn.mos.cms.futurecdn.net', // Replace with your external image domain
        port: '',
        pathname: '/**', // Use wildcards to match all paths
      },
      {
        protocol: 'https',
        hostname: '5.imimg.com', // Replace with your external image domain
        port: '',
        pathname: '/**', // Use wildcards to match all paths
      },
      {
        protocol: 'https',
        hostname: 'encrypted-tbn0.gstatic.com', // Replace with your external image domain
        port: '',
        pathname: '/**', // Use wildcards to match all paths
      },
      {
        protocol: 'https',
        hostname: 'www.renature.co', // Replace with your external image domain
        port: '',
        pathname: '/**', // Use wildcards to match all paths
      },
      {
        protocol: 'https',
        hostname: 'nutritionsource.hsph.harvard.edu', // Replace with your external image domain
        port: '',
        pathname: '/**', // Use wildcards to match all paths
      },
      {
        protocol: 'https',
        hostname: 'thumbs.dreamstime.com', // Replace with your external image domain
        port: '',
        pathname: '/**', // Use wildcards to match all paths
      },
      {
        protocol: 'https',
        hostname: 'im.pluckk.in', // Replace with your external image domain
        port: '',
        pathname: '/**', // Use wildcards to match all paths
      },
      {
        protocol: 'https',
        hostname: 'i.imgur.com', // Replace with your external image domain
        port: '',
        pathname: '/**', // Use wildcards to match all paths
      },
      {
        protocol: 'https',
        hostname: 'placehold.co', // Replace with your external image domain
        port: '',
        pathname: '/**', // Use wildcards to match all paths
      },
      {
        protocol: 'https',
        hostname: 'imgur.com', // Replace with your external image domain
        port: '',
        pathname: '/**', // Use wildcards to match all paths
      }
    ],
  },
};

export default nextConfig;
