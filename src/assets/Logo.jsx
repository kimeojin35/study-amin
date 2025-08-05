import React from "react";

export const Logo = ({ size = 24, className, onClick }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size * 3}
      height={size}
      fill="none"
      viewBox="0 0 120 40"
      className={className}
      onClick={onClick}
    >
      <path
        fill="currentColor"
        d="M5.52 29.96v-3.4H2v-5.48h5.08v3.44h9.04v-4.84H5.52v-3.4H2V7.44h3.52V4h12.16v3.44h3.56v5.44h-5.12v-3.4H7.08v4.8h10.6v3.36h3.56v8.92h-3.56v3.4H5.52Zm26.02 0v-3.4h-3.52V16.28H24.5v-5.44h3.52V4h5.08v6.84h10.64v5.44H33.1v8.24h9.08v-3.44h5.12v5.48h-3.56v3.4h-12.2Zm23.394 0v-3.4h-3.52V10.84h5.08v13.68h9.04V10.84h5.12v15.72h-3.56v3.4h-12.16Zm23.32 0v-3.4h-3.52V14.28h3.52v-3.44h10.64V4h5.12v22.56h-3.6v3.4h-12.16Zm1.56-5.44h9.04v-8.24h-9.04v8.24Zm21.761 12.28v-3.4h-3.52v-5.44h5.08v3.4h9.08v-4.8h-10.64v-3.44h-3.52V10.84h5.08v10.24h9.08V10.84h5.08V33.4h-3.52v3.4h-12.2Z"
      />
    </svg>
  );
};
