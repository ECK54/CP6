// Required to allow loading Pokémon TCG images
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.pokemontcg.io',
        pathname: '/**'
      }
    ]
  }
};

export default nextConfig;


