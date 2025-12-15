
/** @type {import('next').NextConfig} */
const nextConfig = {
	async rewrites() {
		const base = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001').replace(/\/$/, '');
		return [
			{
				source: '/api/:path*',
				destination: `${base}/api/:path*`
			}
		];
	}
};

module.exports = nextConfig;
