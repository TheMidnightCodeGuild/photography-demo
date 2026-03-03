const defaultTheme = require("tailwindcss/defaultTheme");

module.exports = {
  content: [
    "./views/*.ejs",
    "./views/**/*.ejs",
    "./views/**/**/*.ejs",
    "./views/components/*.ejs",
    // "./node_modules/tw-elements/js/**/*.js",
    'node_modules/preline/dist/*.js',
    './views/services/*.ejs',
  ],
  theme: {
    screens: {
      sm: "480px",
      md: "768px",
      lg: "1024px",
      xl: "1400px",
    },
    extend: {
      fontFamily: {
       'cormorant-garamond': ['Cormorant Garamond', 'sans-serif'],
       'mulish': ["Mulish", "serif"]
      },
      colors: {
        theme1: "#015858",
        theme2: "#ffc000",
        theme3: "#545454",
        theme4: "#f4f0ed",
        theme5: "#b9a590",
      },
    },
  },
  plugins: [
    //  require("tw-elements/plugin.cjs"),
     require('preline/plugin'),
  ],
};