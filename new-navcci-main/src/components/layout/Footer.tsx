import { motion } from 'framer-motion';

export function Footer() {
  const footerLinks = [
    { label: 'SHOP', href: '#bestsellers' },
    { label: 'MY ACCOUNT', href: '#' },
    { label: 'FAQ', href: '#' },
    { label: 'CONTACT US', href: '#' },
  ];

  return (
    <footer
      style={{
        backgroundColor: '#171713',
        height: 'min-content',
        overflow: 'clip',
        flex: 'none',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 16,
        width: '100%',
        padding: 32,
        display: 'flex',
        position: 'relative',
      }}
    >
      {/* Top section: links + logo row */}
      <div
        style={{
          borderBottom: '1px solid #4a4a4a',
          height: 'min-content',
          overflow: 'clip',
          flexFlow: 'row',
          flex: 'none',
          justifyContent: 'space-between',
          alignItems: 'center',
          width: '100%',
          padding: 0,
          display: 'flex',
          position: 'relative',
        }}
      >
        {/* Left: Navigation links */}
        <div
          style={{
            height: 'min-content',
            overflow: 'clip',
            flexDirection: 'column',
            flex: 'none',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 0,
            width: 'min-content',
            padding: 0,
            display: 'flex',
            position: 'relative',
          }}
        >
          <div
            style={{
              height: 194,
              overflow: 'clip',
              flexFlow: 'row',
              flex: 'none',
              justifyContent: 'center',
              alignItems: 'center',
              gap: 0,
              width: 'min-content',
              padding: 0,
              display: 'flex',
              position: 'relative',
            }}
          >
            <div
              style={{
                height: 'min-content',
                overflow: 'clip',
                flexDirection: 'column',
                flex: 'none',
                justifyContent: 'flex-start',
                alignItems: 'flex-start',
                gap: 16,
                width: 'min-content',
                padding: 0,
                display: 'flex',
                position: 'relative',
              }}
            >
              {footerLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  style={{
                    fontFamily: '"Instrument Sans", sans-serif',
                    fontSize: 16,
                    lineHeight: '1em',
                    color: 'rgb(244, 241, 234)',
                    textDecoration: 'none',
                    whiteSpace: 'pre',
                    flex: 'none',
                    width: 'auto',
                    height: 'auto',
                    position: 'relative',
                  }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Spinning logo + brand name */}
        <div
          style={{
            height: 'min-content',
            overflow: 'clip',
            flexDirection: 'column',
            flex: 'none',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 8,
            width: 'min-content',
            padding: 0,
            display: 'flex',
            position: 'relative',
          }}
        >
          {/* Spinning logo */}
          <motion.div
            initial={{ rotateY: 0 }}
            animate={{ rotateY: 360 }}
            transition={{ duration: 2, ease: 'easeInOut' }}
            style={{
              willChange: 'transform',
              opacity: 1,
              transform: 'perspective(1200px) rotateY(360deg)',
              height: 'min-content',
              transformStyle: 'preserve-3d' as const,
              flexFlow: 'column',
              flex: 'none',
              justifyContent: 'center',
              alignItems: 'center',
              gap: 6,
              width: 'min-content',
              padding: 4,
              display: 'flex',
              position: 'relative',
              overflow: 'visible',
            }}
          >
            <div
              style={{
                width: 97,
                height: 109,
                position: 'relative',
                imageRendering: 'pixelated',
                flexShrink: 0,
              }}
            >
              <svg
                viewBox="0 0 96.98 108.591"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{ width: '100%', height: '100%' }}
              >
                <path
                  d="M 47.648 97.402 C 47.998 96.927 48.326 96.534 48.378 96.528 C 48.43 96.523 48.93 97.034 49.489 97.665 C 50.956 99.319 53.088 100.028 56.461 99.985 C 59.601 99.946 59.47 99.792 59.028 102.989 L 58.813 104.543 L 39.179 104.366 L 39.081 102.161 L 38.982 99.956 L 41.497 99.767 C 44.383 99.551 46.73 98.648 47.648 97.401 Z M 67.446 57.069 C 73.314 51.397 75.311 49.65 75.466 50.056 C 75.578 50.353 75.953 51.989 76.298 53.691 L 76.924 56.787 L 72.887 60.872 C 70.667 63.119 67.582 66.254 66.033 67.839 L 63.216 70.722 L 64.601 80.553 C 65.364 85.96 65.987 90.839 65.987 91.395 C 65.987 92.53 65.424 93.131 63.458 94.095 C 59.617 95.977 55.541 96.483 53.561 95.325 C 52.026 94.427 50.813 91.865 50.813 89.523 L 50.813 87.669 L 55.621 83.112 L 60.429 78.554 L 60.031 71.589 L 59.633 64.623 L 67.446 57.07 Z M 21.278 53.008 C 21.634 51.028 22.042 49.45 22.186 49.501 C 22.33 49.553 25.816 53.022 29.934 57.211 L 37.42 64.828 L 37.177 71.88 L 36.933 78.933 L 41.689 83.467 L 46.444 88.001 L 46.435 89.671 C 46.414 93.269 45.007 95.582 42.563 96.036 C 39.823 96.545 32.152 94.17 31.271 92.54 C 30.982 92.006 31.207 89.629 32.259 82.076 C 33.009 76.702 33.698 71.971 33.791 71.563 C 33.93 70.955 32.757 69.606 27.297 64.092 C 23.632 60.391 20.633 57.193 20.633 56.985 C 20.633 56.778 20.923 54.988 21.279 53.009 Z M 71.469 36.817 C 74.763 33.651 77.592 31.06 77.757 31.06 C 78.742 31.06 82.468 38.651 83.76 43.293 C 84.572 46.21 84.679 47.185 84.69 51.766 C 84.699 55.772 84.558 57.509 84.064 59.447 C 83.138 63.08 81.21 67.315 78.955 70.672 C 76.916 73.707 70.188 80.928 69.584 80.729 C 69.397 80.666 68.821 78.485 68.304 75.881 L 67.365 71.147 L 69.121 69.522 C 70.087 68.628 73.153 65.83 75.935 63.303 C 78.717 60.776 81.044 58.49 81.106 58.221 C 81.168 57.953 80.424 54.129 79.453 49.724 L 77.687 41.713 L 73.27 45.984 C 70.841 48.333 66.729 52.322 64.133 54.847 C 61.536 57.373 59.37 59.253 59.319 59.026 C 59.269 58.798 59.034 56.544 58.798 54.017 L 58.369 49.423 L 61.925 45.998 C 63.881 44.115 68.176 39.984 71.47 36.817 Z M 18.394 31.961 C 18.993 31.098 19.61 30.391 19.763 30.391 C 19.917 30.391 24.234 34.632 29.357 39.815 L 38.673 49.238 L 38.648 52.756 C 38.634 54.691 38.52 56.893 38.395 57.649 L 38.167 59.025 L 29.074 50.402 C 24.073 45.66 19.946 41.814 19.902 41.857 C 19.859 41.9 19.041 45.516 18.083 49.892 L 16.342 57.849 L 18.319 59.899 C 19.406 61.027 22.434 64.129 25.047 66.793 L 29.799 71.637 L 29.378 76.254 C 29.146 78.793 28.87 80.957 28.764 81.062 C 28.101 81.718 22.591 76.814 19.739 73.028 C 12.912 63.967 10.844 54.035 13.572 43.417 C 14.584 39.478 16.755 34.321 18.395 31.962 Z M 10.903 28.315 C 12.122 26.518 13.262 25.048 13.437 25.048 C 13.797 25.048 16.076 27.421 16.078 27.799 C 16.08 27.935 15.32 29.358 14.391 30.963 C 9.6 39.239 7.837 48.164 9.055 57.98 L 9.448 61.15 L 7.633 62.97 C 6.635 63.971 5.716 64.79 5.591 64.79 C 5.466 64.79 5.015 63.55 4.589 62.035 C 3.986 59.891 3.783 58.159 3.674 54.228 C 3.389 43.977 5.564 36.183 10.903 28.316 Z M 82.532 25.862 L 84.015 24.366 L 84.617 25.124 C 85.752 26.556 88.155 30.606 89.341 33.086 C 90.793 36.125 92.055 40.028 92.857 43.959 C 93.746 48.314 93.669 57.117 92.705 61.57 C 92.313 63.382 91.912 64.942 91.816 65.037 C 91.719 65.133 90.753 64.451 89.67 63.521 L 87.699 61.83 L 88.122 59.052 C 88.703 55.229 88.68 47.882 88.076 44.194 C 87.17 38.658 85.183 33.526 82.257 29.162 L 81.048 27.359 L 82.532 25.863 Z M 18.273 19.41 C 19.2 18.668 20.1 18.054 20.271 18.048 C 20.443 18.041 26.437 23.816 33.591 30.882 L 46.599 43.728 L 46.652 56.394 C 46.708 69.716 46.791 70.473 48.212 70.463 C 50.405 70.448 50.475 70.002 50.491 56.046 L 50.506 43.584 L 63.692 30.893 C 70.945 23.913 77.047 18.161 77.253 18.11 C 77.459 18.059 78.433 18.825 79.418 19.813 L 81.208 21.608 L 67.832 34.631 L 54.456 47.654 L 55.327 62.112 L 56.198 76.571 L 53.538 79.447 C 52.075 81.029 50.414 82.76 49.847 83.292 L 48.817 84.26 L 47.708 83.385 C 47.098 82.904 45.314 81.324 43.745 79.874 L 40.891 77.237 L 41.856 62.632 L 42.82 48.027 L 29.375 34.708 C 20.808 26.222 16.05 21.276 16.258 21.075 C 16.439 20.902 17.345 20.153 18.273 19.409 Z M 44.282 16.535 C 47.972 15.94 52.683 16.14 56.575 17.055 C 59.714 17.793 64.199 19.838 66.001 21.354 L 67.169 22.335 L 48.518 40.846 L 38.875 31.39 C 33.572 26.189 29.232 21.844 29.232 21.734 C 29.232 21.387 35.456 18.779 38.433 17.88 C 40.004 17.406 42.636 16.801 44.281 16.535 Z M 46.092 7.669 C 54.566 6.799 63.777 9.05 71.662 13.917 L 74.141 15.447 L 72.557 17.039 L 70.975 18.631 L 66.88 16.679 C 59.557 13.189 54.679 12.023 47.392 12.023 C 40.326 12.023 34.204 13.692 28.458 17.183 L 26.029 18.658 L 24.68 17.332 L 23.331 16.005 L 24.174 15.346 C 25.691 14.161 33.039 10.775 36.314 9.753 C 40.128 8.562 42.677 8.019 46.093 7.668 Z M 13.568 6.36 C 10.033 2.862 7.054 0 6.95 0 C 6.676 0 5.051 5.072 4.382 8.015 C 3.947 9.927 3.815 12.102 3.825 17.199 C 3.832 20.873 3.983 24.316 4.16 24.85 L 4.481 25.822 L 5.814 24.024 L 7.146 22.226 L 7.181 17.709 C 7.214 13.457 8.052 7.221 8.638 6.862 C 8.77 6.781 10.751 8.574 13.041 10.847 L 17.203 14.979 L 15.281 16.719 C 12.794 18.97 8.66 24.077 6.242 27.886 C -0.695 38.812 -1.941 54.45 2.961 69.048 C 3.531 70.746 4.084 72.137 4.19 72.137 C 4.296 72.137 5.711 70.934 7.335 69.465 C 8.958 67.996 10.365 66.793 10.461 66.793 C 10.557 66.793 11.608 68.259 12.795 70.049 C 15.616 74.302 18.522 77.846 21.373 80.508 C 23.752 82.73 26.679 84.828 27.4 84.828 C 28.117 84.828 28.136 85.572 27.506 89.169 C 26.496 94.942 26.962 95.882 31.818 97.885 L 34.571 99.021 L 35.319 103.806 L 36.068 108.591 L 48.583 108.355 C 55.467 108.226 61.142 108.084 61.193 108.041 C 61.245 107.998 61.88 105.818 62.605 103.196 C 63.33 100.575 64.046 98.324 64.197 98.194 C 64.348 98.063 65.685 97.542 67.169 97.034 C 68.653 96.526 70.077 95.942 70.333 95.735 C 70.798 95.36 70.753 92.73 70.192 87.499 L 69.995 85.663 L 71.617 84.571 C 76.329 81.399 82.021 74.434 84.927 68.285 L 85.976 66.065 L 88.543 68.526 C 89.955 69.88 91.504 71.326 91.986 71.739 L 92.861 72.491 L 93.923 69.725 C 96.799 62.238 97.597 54.459 96.521 44.413 C 95.97 39.279 94.945 35.966 92.25 30.619 C 89.518 25.197 86.565 21.191 82.476 17.361 L 80.152 15.185 L 88.844 6.596 L 89.251 8.391 C 89.475 9.379 89.741 13.011 89.842 16.463 L 90.025 22.739 L 93.133 25.37 L 93.446 24.458 C 93.618 23.956 93.766 20.615 93.775 17.033 C 93.791 11.246 93.706 10.204 93.015 7.682 C 92.188 4.658 90.717 0.714 90.218 0.177 C 90.031 -0.024 87.433 2.31 83.383 6.318 L 76.849 12.782 L 74.875 11.605 C 70.251 8.848 66.054 7.156 60.21 5.694 C 47.019 2.395 34.181 4.152 23.25 10.753 L 19.994 12.719 L 13.566 6.36 Z"
                  fill="rgb(206, 195, 180)"
                />
              </svg>
            </div>
          </motion.div>

          {/* Brand name */}
          <p
            style={{
              fontFamily: '"Instrument Serif", serif',
              fontSize: 32,
              letterSpacing: '0.11em',
              lineHeight: '1em',
              color: 'rgb(206, 195, 180)',
              textTransform: 'uppercase',
              textAlign: 'center',
              margin: 0,
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
              wordWrap: 'break-word',
              flex: 'none',
              alignSelf: 'stretch',
              width: 'auto',
              height: 'auto',
              position: 'relative',
            }}
          >
            navcci
          </p>
        </div>
      </div>

      {/* Bottom section: copyright + policy links */}
      <div
        style={{
          height: 'min-content',
          overflow: 'clip',
          flexDirection: 'column',
          flex: 'none',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 16,
          width: '100%',
          padding: 0,
          display: 'flex',
          position: 'relative',
        }}
      >
        {/* Copyright */}
        <p
          style={{
            fontFamily: '"Instrument Sans", sans-serif',
            fontSize: 11,
            color: 'rgb(206, 195, 180)',
            whiteSpace: 'pre-wrap',
            wordBreak: 'break-word',
            wordWrap: 'break-word',
            flex: 'none',
            width: '100%',
            height: 'auto',
            position: 'relative',
            margin: 0,
          }}
        >
          Ac 2026 NAVCCI. All rights reserved.
        </p>

        {/* Policy links row */}
        <div
          style={{
            height: 'min-content',
            overflow: 'clip',
            flexFlow: 'row',
            flex: 'none',
            justifyContent: 'flex-start',
            alignItems: 'flex-start',
            gap: 16,
            width: 'min-content',
            padding: 0,
            display: 'flex',
            position: 'relative',
          }}
        >
          <a
            href="#"
            style={{
              fontFamily: '"Manrope", sans-serif',
              fontSize: 12,
              fontWeight: 500,
              color: '#696969',
              textDecoration: 'none',
              whiteSpace: 'pre',
              flex: 'none',
              width: 'auto',
              height: 'auto',
              position: 'relative',
            }}
          >
            PRIVACY POLICY
          </a>
          <a
            href="#"
            style={{
              fontFamily: '"Manrope", sans-serif',
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: '0.03em',
              lineHeight: '1em',
              color: '#696969',
              textTransform: 'uppercase',
              textDecoration: 'none',
              whiteSpace: 'pre',
              flex: 'none',
              width: 'auto',
              height: 'auto',
              position: 'relative',
            }}
          >
            REFUND POLICY
          </a>
          <a
            href="#"
            style={{
              fontFamily: '"Manrope", sans-serif',
              fontSize: 12,
              fontWeight: 500,
              color: '#696969',
              textDecoration: 'none',
              whiteSpace: 'pre',
              flex: 'none',
              width: 'auto',
              height: 'auto',
              position: 'relative',
            }}
          >
            MY ACCOUNT/REGISTER
          </a>
        </div>
      </div>
    </footer>
  );
}
