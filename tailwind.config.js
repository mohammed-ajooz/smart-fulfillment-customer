/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // تأكد أن Tailwind يقرأ كل ملفات الواجهة
  ],
  darkMode: "class", // ✅ لتفعيل الوضع الليلي
  theme: {
    extend: {
      keyframes: {
        fadeSoft: {
          '0%': { opacity: '0', transform: 'scale(0.97)' },
          '50%': { opacity: '0.8', transform: 'scale(1.01)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        iconPulse: {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.2)', opacity: '0.9' },
        },
      },
      animation: {
        fadeSoft: 'fadeSoft 0.8s ease-in-out',
        iconPulse: 'iconPulse 1s ease-in-out',
      },
      
      keyframes: {
        fadeSoft: {
          '0%': { opacity: '0', transform: 'scale(0.97)' },
          '50%': { opacity: '0.8', transform: 'scale(1.01)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        fadeSoft: 'fadeSoft 0.8s ease-in-out',
      },
    },
  },
  plugins: [],
};
