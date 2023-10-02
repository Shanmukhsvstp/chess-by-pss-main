import 'tailwindcss/tailwind.css'
import { Provider } from "next-auth/client";
import NextNProgress from 'nextjs-progressbar';


function MyApp({ Component, pageProps }) {
  return (
    <>
    <head>
        <title>Chess By PSS</title>
        <meta name="google-site-verification" content="wAgjmHBpXD_0zsNju8Jldl9lW0AoiTlC3cGcbRp84Do" />
    <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9987706028320994"
     crossorigin="anonymous"></script>
     <link rel="icon" href="https://firebasestorage.googleapis.com/v0/b/chess-by-pss.appspot.com/o/icon.png?alt=media&token=31663a22-8ccb-4df4-9410-cd9e3d797054"/>
    </head>
    <div style={{backgroundImage: "url(/wallpaper.jpg)", color: 'white'}}>
<NextNProgress height={8} color="#209cee" /> 
    <div className="flex flex-row justify-center mt-4 mb-6">
        <div className="font-serif text-7xl text-white">Chess By PSS</div>
    </div>
    <Provider session={pageProps.session}>
      <Component {...pageProps} />
    </Provider>
    </div></>
  );
}

export default MyApp;
