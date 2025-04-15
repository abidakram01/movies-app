// Trailerhub

export default {
  target: "static",
  ssr: false,
  generate: {
    fallback: true,
  },
  head: {
    title: "Browse Movies, TV Shows and People",
    meta: [
      { charset: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      {
        hid: "description",
        name: "description",
        content: "Browse Movies, TV Shows and People",
      },
      { hid: "author", name: "author", content: "Abid Akram" },
      { hid: "og:locale", property: "og:locale", content: "en_US" },
      { hid: "og:title", property: "og:title", content: "Movies App" },
      {
        hid: "og:description",
        property: "og:description",
        content: "Browse Movies, TV Shows and People",
      },
      { hid: "og:type", property: "og:type", content: "website" },
      {
        hid: "og:url",
        property: "og:url",
        content: "https://trailerhubpro.netlify.app",
      },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "Movies" },
      {
        name: "twitter:description",
        content: "Browse Movies, TV Shows and People",
      },
      { name: "twitter:site", content: "@abidakramk" },
      { name: "twitter:creator", content: "@abidakramk" },
      {
        name: "twitter:image",
        content: "https://trailerhubpro.netlify.app",
      },
    ],
    link: [
      { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
      {
        rel: "stylesheet",
        href: "//fonts.googleapis.com/css?family=Roboto:300,400,500",
      },
    ],
    script: [
      {
        src: "https://www.googletagmanager.com/gtag/js?id=G-HWEEK7BMJX",
        async: true,
      },
      {
        hid: 'gtag-init',
        innerHTML: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${process.env.GA}');
        `,
        type: 'text/javascript',
        charset: 'utf-8'
      },
      // Add Statcounter script
      {
        hid: 'statcounter-script',
        innerHTML: `
          var sc_project=13026768; 
          var sc_invisible=1; 
          var sc_security="c0322ce9"; 
        `,
        type: 'text/javascript',
        charset: 'utf-8',
      },
      {
        src: "https://www.statcounter.com/counter/counter.js",
        async: true,
      },
    ],
    noscript: [
      {
        innerHTML: `
          <div class="statcounter">
            <a title="Web Analytics Made Easy - Statcounter" href="https://statcounter.com/" target="_blank">
              <img class="statcounter" src="https://c.statcounter.com/13026768/0/c0322ce9/1/" alt="Web Analytics Made Easy - Statcounter" referrerPolicy="no-referrer-when-downgrade">
            </a>
          </div>
        `,
        body: true,
      },
    ],
    __dangerouslyDisableSanitizersByTagID: {
      'gtag-init': ['innerHTML'],
      'statcounter-script': ['innerHTML']
    }
  },
  css: ["@/assets/css/global.scss"],
  plugins: [
    "~/plugins/lazyload.js",
    "~/plugins/filters.js",
    { src: "~/plugins/ga.js", ssr: false },
    { src: '~/plugins/redirect.js', mode: 'client' }
  ],
  components: true,
  buildModules: [
    "@nuxtjs/eslint-module",
  ],
  modules: ["@nuxtjs/dotenv", "@nuxtjs/axios", "@nuxtjs/pwa"],
  axios: {
    baseURL: "/",
  },
  pwa: {
    manifest: {
      lang: "en",
      name: "Movies",
      short_name: "Movies",
      description: "Browse Movies, TV Shows and People",
      theme_color: "#a6db38",
      background_color: "#0f0415",
    },
  },
  loaders: {
    cssModules: {
      camelCase: true,
      localIdentName: "[local]_[hash:base64:5]",
    },
  },
  vue: {
    config: {
      productionTip: false,
      devtools: false,
    },
  },
  env: {
    FRONTEND_URL: process.env.FRONTEND_URL || "",
    API_KEY: process.env.API_KEY || "",
    API_LANG: process.env.API_LANG || "en-US",
    API_COUNTRY: process.env.API_COUNTRY || "US",
    API_YOUTUBE_KEY: process.env.API_YOUTUBE_KEY || "",
    GTM_ID: process.env.GTM_ID || "",
    GA: process.env.GA || "G-HWEEK7BMJX",
  },
  loading: {
    color: "#D52B3B",
  },
};
