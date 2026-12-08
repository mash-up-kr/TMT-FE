import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 사진 저장소를 S3에서 Oracle Object Storage로 옮기는 중이라 둘 다 허용한다. S3는 전환이 끝나면 지운다.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "objectstorage.ap-osaka-1.oraclecloud.com",
        // 호스트를 다른 버킷과 함께 쓰므로 우리 버킷 경로로 좁힌다.
        pathname: "/n/axrpyc6zylkj/b/tmt-media/o/**",
      },
      {
        protocol: "https",
        hostname: "ttalkkak-tmt-media.s3.ap-northeast-2.amazonaws.com",
      },
    ],
  },
  turbopack: {
    rules: {
      "*.svg": {
        loaders: [
          {
            loader: "@svgr/webpack",
            options: { dimensions: false },
          },
        ],
        as: "*.js",
        condition: { query: /react/ },
      },
    },
  },
};

export default nextConfig;
