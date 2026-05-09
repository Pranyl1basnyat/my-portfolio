import React from 'react';

interface IconProps {
  className?: string;
}

export const FlutterIcon: React.FC<IconProps> = ({ className = 'w-10 h-10' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M13.5 1.5L3 12l3.75 3.75L21 1.5H13.5z" fill="#54C5F8"/>
    <path d="M13.5 1.5L3 12l3.75 3.75L21 1.5H13.5z" fill="#54C5F8"/>
    <path d="M3 12l3.75 3.75L3 19.5l3.75 3.75 8.25-8.25L11.25 11.25 3 12z" fill="#01579B"/>
    <path d="M6.75 15.75L3 19.5l3.75 3.75L11.25 19.5l-4.5-3.75z" fill="#29B6F6"/>
    <path d="M6.75 15.75l4.5 3.75 4.5-4.5-4.5-3.75-4.5 4.5z" fill="#54C5F8"/>
  </svg>
);

export const DartIcon: React.FC<IconProps> = ({ className = 'w-10 h-10' }) => (
  <svg className={className} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M4.105 4.105S9.158 1.58 11.684.316a3.079 3.079 0 0 1 1.481-.315c.766.047 1.677.788 1.677.788L24 9.948v9.789h-4.263V24H9.789l-9-9C.303 14.5 0 13.795 0 13.105c0-.319.18-.818.316-1.105l3.789-7.895zM10.789 3.053L3.053 10.79l9.263 9.263h9.421V10.79L12.421 1.527a.737.737 0 0 0-.526-.053L10.789 3.053z" fill="#00B4AB"/>
    <path d="M10.789 3.053L3.053 10.79l9.263 9.263h9.421V10.79L12.421 1.527a.737.737 0 0 0-.526-.053L10.789 3.053z" fill="#26C6DA" opacity="0.7"/>
  </svg>
);

export const PythonIcon: React.FC<IconProps> = ({ className = 'w-10 h-10' }) => (
  <svg className={className} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M11.914 0C5.82 0 6.2 2.656 6.2 2.656l.007 2.752h5.814v.826H3.9S0 5.789 0 11.969c0 6.18 3.403 5.963 3.403 5.963h2.031v-2.867s-.109-3.402 3.35-3.402h5.769s3.24.052 3.24-3.131V3.19S18.28 0 11.914 0zm-3.21 1.85a1.046 1.046 0 0 1 1.048 1.046 1.046 1.046 0 0 1-1.047 1.046 1.046 1.046 0 0 1-1.047-1.046A1.046 1.046 0 0 1 8.704 1.85z" fill="#387EB8"/>
    <path d="M12.086 24c6.094 0 5.715-2.656 5.715-2.656l-.007-2.752h-5.814v-.826h8.12S24 18.211 24 12.031c0-6.18-3.403-5.963-3.403-5.963h-2.031v2.867s.109 3.402-3.35 3.402H9.447s-3.24-.052-3.24 3.131V20.81S5.72 24 12.086 24zm3.21-1.85a1.046 1.046 0 0 1-1.048-1.046 1.046 1.046 0 0 1 1.047-1.046 1.046 1.046 0 0 1 1.047 1.046 1.046 1.046 0 0 1-1.047 1.046z" fill="#FFD43B"/>
  </svg>
);

export const TensorFlowIcon: React.FC<IconProps> = ({ className = 'w-10 h-10' }) => (
  <svg className={className} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M0 0l12 6.93v3.84L4.62 6.93V24L0 21.46V0z" fill="#FF6F00"/>
    <path d="M12 6.93L24 0v21.46L19.38 24V6.93l-7.38 4.27V7.36L12 6.93z" fill="#FFA800"/>
    <path d="M12 11.2v3.84l-7.38 4.26V15.46L12 11.2z" fill="#FF6F00"/>
  </svg>
);

export const OpenCvIcon: React.FC<IconProps> = ({ className = 'w-10 h-10' }) => (
  <svg className={className} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <circle cx="6" cy="6" r="5" fill="#5C3EE8"/>
    <circle cx="18" cy="6" r="5" fill="#E4001B"/>
    <circle cx="12" cy="17" r="5" fill="#00AE4D"/>
    <circle cx="6" cy="6" r="2.5" fill="white" opacity="0.3"/>
    <circle cx="18" cy="6" r="2.5" fill="white" opacity="0.3"/>
    <circle cx="12" cy="17" r="2.5" fill="white" opacity="0.3"/>
  </svg>
);

export const ReactIcon: React.FC<IconProps> = ({ className = 'w-10 h-10' }) => (
  <svg className={className} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="2.139" fill="#61DAFB"/>
    <path d="M12 7.316c3.664 0 7.079.534 9.616 1.42C24.073 9.628 25 10.765 25 12c0 1.235-.927 2.372-3.384 3.264C19.08 16.15 15.664 16.684 12 16.684c-3.664 0-7.079-.534-9.616-1.42C-.073 14.372-1 13.235-1 12c0-1.235.927-2.372 3.384-3.264C4.921 7.85 8.336 7.316 12 7.316z" fill="none" stroke="#61DAFB" strokeWidth="1.2" transform="scale(0.96) translate(0.48 0.48)"/>
    <path d="M8.679 9.658c1.832-3.173 4.024-5.697 6.028-7.174C16.739.992 18.19.724 19.25 1.342c1.06.618 1.438 2.038.957 4.034-.479 1.977-1.841 4.369-3.673 6.542C14.702 14.09 12.51 16.614 10.506 18.09c-2.032 1.492-3.483 1.76-4.543 1.142-1.06-.618-1.438-2.038-.957-4.034.479-1.977 1.841-4.369 3.673-6.54z" fill="none" stroke="#61DAFB" strokeWidth="1.2" transform="scale(0.96) translate(0.48 0.48)"/>
    <path d="M8.679 14.342c-1.832-3.173-2.945-6.357-3.11-8.914-.167-2.576.618-3.894 1.678-4.512 1.06-.618 2.511-.35 4.149.926 1.62 1.262 3.184 3.404 4.461 6.024 1.277 2.62 2.39 5.804 2.556 8.361.166 2.576-.62 3.894-1.679 4.512-1.06.618-2.511.35-4.149-.926-1.62-1.262-3.184-3.404-4.461-6.024" fill="none" stroke="#61DAFB" strokeWidth="1.2" transform="scale(0.96) translate(0.48 0.48)"/>
  </svg>
);
