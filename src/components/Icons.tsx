import React from 'react';

export const AppleIcon: React.FC<{ className?: string; fill?: string }> = ({ className, fill = "#0F0506" }) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className || "block shrink-0"}
  >
    <g clipPath="url(#clip0_apple)">
      <path
        d="M14.1517 12.259C13.9211 12.7917 13.6482 13.2821 13.3319 13.7329C12.9009 14.3475 12.5479 14.7729 12.2759 15.0091C11.8543 15.3969 11.4025 15.5955 10.9187 15.6068C10.5715 15.6068 10.1526 15.508 9.6651 15.3075C9.17663 15.108 8.72675 15.0091 8.31545 15.0091C7.8844 15.0091 7.42228 15.108 6.92722 15.3075C6.43216 15.508 6.0331 15.6124 5.72816 15.6228C5.31875 15.635 4.86604 15.444 4.37098 15.0505C4.02369 14.7607 3.64628 14.2995 3.23969 13.667C2.65616 12.7578 2.21381 11.7658 1.91263 10.691C1.61051 9.61619 1.45898 8.60349 1.45898 7.6529C1.45898 6.32396 1.7884 5.21525 2.44722 4.32678C3.10604 3.43925 3.93616 2.98278 4.93851 2.95831C5.41098 2.95831 5.92675 3.08443 6.48581 3.33666C7.04487 3.5889 7.42134 3.72066 7.61616 3.73196C7.77616 3.72066 8.16769 3.58419 8.79169 3.32254C9.41569 3.0609 9.92298 2.94984 10.3155 2.98937C11.4402 3.07313 12.3286 3.48819 12.9809 4.23454C12.0002 4.82843 11.522 5.65384 11.5446 6.71078C11.5682 7.55219 11.8882 8.25619 12.5046 8.82372C13.122 9.39031 13.8524 9.72254 14.6966 9.81949C14.4444 10.5818 14.1526 11.3395 13.8204 12.0934L14.1517 12.259ZM11.2199 3.16631C11.2199 2.47078 11.4684 1.80631 11.9653 1.1729C12.4623 0.539485 13.0787 0.115955 13.8157 -0.0986328C13.9079 0.596897 13.7009 1.27737 13.1945 1.94184C12.6882 2.60631 12.0613 3.01478 11.314 3.16631C11.298 3.07407 11.251 2.9489 11.2199 2.8209V3.16631Z"
        fill={fill}
      />
    </g>
    <defs>
      <clipPath id="clip0_apple">
        <rect width="16" height="16" fill="white" />
      </clipPath>
    </defs>
  </svg>
);

export const GoogleIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className || "block shrink-0"}
  >
    <path
      d="M15.04 8.1665C15.04 7.6465 14.9933 7.1465 14.9067 6.6665H8V9.5065H11.9467C11.7733 10.4198 11.2533 11.1932 10.4733 11.7132V13.5598H12.8533C14.24 12.2798 15.04 10.3998 15.04 8.1665Z"
      fill="#4285F4"
    />
    <path
      d="M7.99979 15.3332C9.97979 15.3332 11.6398 14.6799 12.8531 13.5599L10.4731 11.7132C9.81979 12.1532 8.98646 12.4199 7.99979 12.4199C6.09312 12.4199 4.47313 11.1332 3.89313 9.3999H1.45312V11.2932C2.65979 13.6866 5.13312 15.3332 7.99979 15.3332Z"
      fill="#34A853"
    />
    <path
      d="M3.89268 9.39321C3.74602 8.95321 3.65935 8.48654 3.65935 7.99988C3.65935 7.51321 3.74602 7.04654 3.89268 6.60654V4.70654H1.45268C0.952682 5.69988 0.666016 6.81321 0.666016 7.99988C0.666016 9.18654 0.952682 10.2999 1.45268 11.2932L3.35268 9.81321L3.89268 9.39321Z"
      fill="#FBBC05"
    />
    <path
      d="M7.99979 3.5865C9.07979 3.5865 10.0398 3.95984 10.8065 4.67984L12.9065 2.57984C11.6331 1.39317 9.97979 0.666504 7.99979 0.666504C5.13312 0.666504 2.65979 2.31317 1.45312 4.7065L3.89313 6.59984C4.47313 4.8665 6.09312 3.5865 7.99979 3.5865Z"
      fill="#EA4335"
    />
  </svg>
);

export const BackArrowIcon: React.FC<{ className?: string; stroke?: string }> = ({ className, stroke = "#0F0506" }) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className || "block shrink-0"}
  >
    <path
      d="M15 18L9 12L15 6"
      stroke={stroke}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const CloseIcon: React.FC<{ className?: string; stroke?: string }> = ({ className, stroke = "#0F0506" }) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className || "block shrink-0"}
  >
    <path
      d="M18 6L6 18"
      stroke={stroke}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M6 6L18 18"
      stroke={stroke}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const EyeIcon: React.FC<{
  className?: string;
  showPassword?: boolean;
  stroke?: string;
}> = ({ className, showPassword = false, stroke = '#383030' }) => {
  if (showPassword) {
    return (
      <svg
        width="12"
        height="12"
        viewBox="0 0 12 12"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className || "block shrink-0"}
      >
        <g clipPath="url(#clip0_eye_slashed)">
          <path
            d="M5.36719 2.53824C6.53188 2.39944 7.70999 2.64565 8.72162 3.23926C9.73325 3.83288 10.5228 4.74128 10.9697 5.82574C11.0114 5.938 11.0114 6.06148 10.9697 6.17374C10.7859 6.61924 10.5431 7.03799 10.2477 7.41874"
            stroke={stroke}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M7.04207 7.07901C6.75916 7.35224 6.38026 7.50344 5.98697 7.50002C5.59367 7.4966 5.21745 7.33885 4.93934 7.06074C4.66123 6.78262 4.50347 6.4064 4.50006 6.01311C4.49664 5.61981 4.64783 5.24091 4.92107 4.95801"
            stroke={stroke}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8.73975 8.74939C8.07649 9.14228 7.33648 9.3879 6.56993 9.46959C5.80338 9.55128 5.02823 9.46713 4.29707 9.22284C3.56591 8.97855 2.89585 8.57984 2.33236 8.05377C1.76887 7.5277 1.32513 6.88657 1.03125 6.17389C0.989582 6.06164 0.989582 5.93815 1.03125 5.82589C1.47457 4.75082 2.25459 3.84852 3.25425 3.25439"
            stroke={stroke}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M1 1L11 11"
            stroke={stroke}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
        <defs>
          <clipPath id="clip0_eye_slashed">
            <rect width="12" height="12" fill="white" />
          </clipPath>
        </defs>
      </svg>
    );
  }

  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className || "block shrink-0"}
    >
      <g clipPath="url(#clip0_eye)">
        <path
          d="M1.03125 6.17418C0.989582 6.06192 0.989582 5.93844 1.03125 5.82618C1.4371 4.84211 2.12601 4.0007 3.01064 3.40863C3.89527 2.81656 4.93577 2.50049 6.00025 2.50049C7.06473 2.50049 8.10524 2.81656 8.98987 3.40863C9.87449 4.0007 10.5634 4.84211 10.9693 5.82574C11.0109 5.93844 11.0109 6.06148 10.9693 6.17374C10.5634 7.15825 9.87449 7.99966 8.98987 8.59173C8.10524 9.1838 7.06473 9.49987 6.00025 9.49987C4.93577 9.49987 3.89527 9.1838 3.01064 8.59173C2.12601 7.99966 1.4371 7.15825 1.03125 6.17418Z"
          stroke={stroke}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M7.5 6C7.5 6.82843 6.82843 7.5 6 7.5C5.17157 7.5 4.5 6.82843 4.5 6C4.5 5.17157 5.17157 4.5 6 4.5C6.82843 4.5 7.5 5.17157 7.5 6Z"
          stroke={stroke}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_eye">
          <rect width="12" height="12" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
};

export const ChevronUpIcon: React.FC<{ className?: string; stroke?: string }> = ({ className, stroke = "#0F0506" }) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className || "block shrink-0"}
  >
    <path
      d="M12.6673 10.3332L8.00065 5.6665L3.33398 10.3332"
      stroke={stroke}
      strokeWidth="1.33333"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const CameraIcon: React.FC<{ className?: string; stroke?: string }> = ({ className, stroke = "#69140E" }) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className || "block shrink-0"}
  >
    <path
      d="M13.997 4C14.3578 3.99999 14.7119 4.09759 15.0217 4.28244C15.3316 4.46729 15.5856 4.73251 15.757 5.05L16.243 5.95C16.4144 6.26749 16.6684 6.53271 16.9783 6.71756C17.2881 6.90241 17.6422 7 18.003 7H20C20.5304 7 21.0391 7.21071 21.4142 7.58579C21.7893 7.96086 22 8.46957 22 9V18C22 18.5304 21.7893 19.0391 21.4142 19.4142C21.0391 19.7893 20.5304 20 20 20H4C3.46957 20 2.96086 19.7893 2.58579 19.4142C2.21071 19.0391 2 18.5304 2 18V9C2 8.46957 2.21071 7.96086 2.58579 7.58579C2.96086 7.21071 3.46957 7 4 7H5.997C6.35742 7.00002 6.71115 6.90264 7.02078 6.71817C7.33041 6.53369 7.58444 6.26897 7.756 5.952L8.245 5.048C8.41656 4.73103 8.67059 4.46631 8.98022 4.28183C9.28985 4.09736 9.64358 3.99998 10.004 4H13.997Z"
      stroke={stroke}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M15 13C15 14.6569 13.6569 16 12 16C10.3431 16 9 14.6569 9 13C9 11.3431 10.3431 10 12 10C13.6569 10 15 11.3431 15 13Z"
      stroke={stroke}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const PinIcon: React.FC<{ className?: string; stroke?: string }> = ({ className, stroke = "#69140E" }) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className || "block shrink-0"}
  >
    <path
      d="M20 10C20 14.993 14.461 20.193 12.601 21.799C12.4277 21.9293 12.2168 21.9998 12 21.9998C11.7832 21.9998 11.5723 21.9293 11.399 21.799C9.539 20.193 4 14.993 4 10C4 7.87827 4.84285 5.84344 6.34315 4.34315C7.84344 2.84285 9.87827 2 12 2C14.1217 2 16.1566 2.84285 17.6569 4.34315C19.1571 5.84344 20 7.87827 20 10Z"
      stroke={stroke}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M15 10C15 11.6569 13.6569 13 12 13C10.3431 13 9 11.6569 9 10C9 8.34315 10.3431 7 12 7C13.6569 7 15 8.34315 15 10Z"
      stroke={stroke}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const FlameIcon: React.FC<{ className?: string; stroke?: string }> = ({ className, stroke = "#69140E" }) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className || "block shrink-0"}
  >
    <path
      d="M12 3C12.6667 5.66667 14 7.83333 16 9.5C18 11.1667 19 13 19 15C19 16.8565 18.2625 18.637 16.9497 19.9497C15.637 21.2625 13.8565 22 12 22C10.1435 22 8.36301 21.2625 7.05025 19.9497C5.7375 18.637 5 16.8565 5 15C5 13.9181 5.35089 12.8655 6 12C6 12.663 6.26339 13.2989 6.73223 13.7678C7.20107 14.2366 7.83696 14.5 8.5 14.5C9.16304 14.5 9.79893 14.2366 10.2678 13.7678C10.7366 13.2989 11 12.663 11 12C11 10 9.5 9 9.5 7C9.5 5.66667 10.3333 4.33333 12 3Z"
      stroke={stroke}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const ChevronDownIcon: React.FC<{ className?: string; stroke?: string }> = ({ className, stroke = "#0F0506" }) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className || "block shrink-0"}
  >
    <path
      d="M12.6673 5.66683L8.00065 10.3335L3.33398 5.66683"
      stroke={stroke}
      strokeWidth="1.33333"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

