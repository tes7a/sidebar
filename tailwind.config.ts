import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx,js,jsx}", "./public/**/*.html"],
  theme: {
    extend: {
      colors: {
        black: "#000000",
        white: "#FFFFFF",
        button: {
          overlay: "#00000033",
          bg: "#000000",
        },
        modal: {
          overlay: "#000000B2",
          bg: "#FFFFFF",
        },
        "modal-overlay": "#000000B2",
        "modal-bg": "#FFFFFF",
        "progress-accent": "#3DE6B0",
        main: {
          black: "#000000",
        },
        gray: {
          mid: "#CAD4DD",
          500: "#404040",
        },
        svg: {
          accent: "#5BF0A5",
        },
      },
      screens: {
        xxs: "360px",
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        xls: "1400px",
        "2xl": "1536px",
        "3xl": "1920px",
      },
      spacing: {
        "3px": "3px",
        18: "4.5rem",
        22: "5.5rem",
        26: "6.5rem",
        30: "7.5rem",
        34: "8.5rem",
        38: "9.5rem",
        42: "10.5rem",
        46: "11.5rem",
        50: "12.5rem",
        54: "13.5rem",
        58: "14.5rem",
        62: "15.5rem",
        66: "16.5rem",
        70: "17.5rem",
        74: "18.5rem",
        78: "19.5rem",
        82: "20.5rem",
        86: "21.5rem",
        90: "22.5rem",
        94: "23.5rem",
      },
      maxWidth: {
        "mobile-xs": "20rem",
        "mobile-sm": "22.5rem",
        "mobile-md": "24.5rem",
        mobile: "27rem",
        400: "400px",
      },
      width: {
        18: "18px",
        34: "34px",
        50: "50px",
        65: "65px",
        105: "105px",
        112: "112px",
        153: "153px",
        202: "202px",
        281: "281px",
        360: "360px",
      },
      height: {
        17: "17px",
        18: "18px",
        19: "19px",
        26: "26px",
        34: "34px",
        63: "63px",
        65: "65px",
        116: "116px",
        195: "195px",
        198: "198px",
        500: "500px",
      },
      minHeight: {
        13: "3.25rem",
        17: "4.25rem",
      },
      minWidth: {
        13: "3.25rem",
        17: "4.25rem",
      },
      borderRadius: {
        5: "5px",
        10: "10px",
      },
      borderWidth: {
        3: "3px",
      },
      gridTemplateColumns: {
        13: "repeat(13, minmax(0, 1fr))",
        14: "repeat(14, minmax(0, 1fr))",
        16: "repeat(16, minmax(0, 1fr))",
      },
    },
  },
};

export default config;
