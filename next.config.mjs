/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        formats: ['image/avif', 'image/webp'],
        minimumCacheTTL: 60,
        remotePatterns: [
            {
                protocol: 'http',
                hostname: 'localhost',
                port: '8000',
                pathname: '/**',
            },
            {
                protocol: 'http',
                hostname: 'localhost',
                pathname: '/**',
            },
            {
                protocol: 'http',
                hostname: '127.0.0.1',
                port: '8000',
                pathname: '/**',
            },
            {
                protocol: 'http',
                hostname: '127.0.0.1',
                pathname: '/**',
            },
            {
                protocol: 'https',
                hostname: 'api.ngwindsongk.com',
                pathname: '/**',
            },
            {
                protocol: 'http',
                hostname: 'api.ngwindsongk.com',
                pathname: '/**',
            },
            {
                protocol: 'https',
                hostname: 'www.ngwindsongk.com',
                pathname: '/**',
            },
            {
                protocol: 'https',
                hostname: 'ngwindsongk.com',
                pathname: '/**',
            },
            {
                protocol: 'https',
                hostname: 'encrypted-tbn0.gstatic.com',
            },
            {
                protocol: 'https',
                hostname: 'images.unsplash.com',
                pathname: '/**',
            },
        ],
    },
    experimental: {
        optimizeCss: true,
    },
    async headers() {
        return [
            {
                source: '/(.*)',
                headers: [
                    {
                        key: 'X-Frame-Options',
                        value: 'SAMEORIGIN',
                    },
                    {
                        key: 'X-Content-Type-Options',
                        value: 'nosniff',
                    },
                    {
                        key: 'Strict-Transport-Security',
                        value: 'max-age=63072000; includeSubDomains; preload',
                    },
                    {
                        key: 'Referrer-Policy',
                        value: 'strict-origin-when-cross-origin',
                    },
                    {
                        key: 'Content-Security-Policy',
                        value: "default-src 'self' 'unsafe-inline' 'unsafe-eval' http://localhost:8000 http://127.0.0.1:8000 https://api.ngwindsongk.com https://www.googletagmanager.com https://tagassistant.google.com; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://*.googletagmanager.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://tagassistant.google.com https://*.google.com https://connect.facebook.net; connect-src 'self' http://localhost:8000 http://127.0.0.1:8000 https://api.ngwindsongk.com https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://*.googletagmanager.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://*.doubleclick.net https://tagassistant.google.com https://*.google.com https://www.facebook.com https://connect.facebook.net; img-src 'self' data: blob: http://localhost:8000 http://127.0.0.1:8000 https://api.ngwindsongk.com https://encrypted-tbn0.gstatic.com https://images.unsplash.com https://www.google-analytics.com https://*.google-analytics.com https://*.googletagmanager.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://*.doubleclick.net https://tagassistant.google.com https://*.google.com https://www.facebook.com; font-src 'self' data:; frame-src 'self' https://www.youtube.com https://youtube.com https://www.youtube-nocookie.com https://tagassistant.google.com https://www.googletagmanager.com https://www.facebook.com; frame-ancestors 'self' https://tagassistant.google.com;",
                    }
                ],
            },
        ];
    },
    async redirects() {
        return [
            {
                source: '/returns',
                destination: '/return-policy',
                permanent: true,
            },
            {
                source: '/refund-policy',
                destination: '/return-policy',
                permanent: true,
            },
            {
                source: '/returns-policy',
                destination: '/return-policy',
                permanent: true,
            },
        ];
    },
};

export default nextConfig;
