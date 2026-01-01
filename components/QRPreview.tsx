
import React, { useEffect, useRef } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { QRConfig } from '../types';

interface Props {
  config: QRConfig;
}

const QRPreview: React.FC<Props> = ({ config }) => {
  const downloadQR = () => {
    const svg = document.getElementById("qr-code-svg");
    if (!svg) return;
    
    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const img = new Image();
    
    img.onload = () => {
      canvas.width = config.size;
      canvas.height = config.size;
      ctx?.drawImage(img, 0, 0);
      const pngFile = canvas.toDataURL("image/png");
      const downloadLink = document.createElement("a");
      downloadLink.download = `QR_Code_${Date.now()}.png`;
      downloadLink.href = `${pngFile}`;
      downloadLink.click();
    };
    
    img.src = "data:image/svg+xml;base64," + btoa(svgData);
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="p-8 bg-white rounded-3xl shadow-xl border border-gray-100 transition-all duration-500 hover:scale-105">
        <QRCodeSVG
          id="qr-code-svg"
          value={config.value || "https://example.com"}
          size={config.size}
          fgColor={config.fgColor}
          bgColor={config.bgColor}
          level={config.level}
          includeMargin={config.includeMargin}
        />
      </div>
      
      <button
        onClick={downloadQR}
        disabled={!config.value}
        className="group relative inline-flex items-center justify-center px-8 py-3 font-bold text-white transition-all duration-200 bg-gray-900 font-pj rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-black active:scale-95"
      >
        <span className="flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          이미지로 저장하기
        </span>
      </button>
    </div>
  );
};

export default QRPreview;
