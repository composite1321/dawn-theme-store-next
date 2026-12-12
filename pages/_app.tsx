import "@/styles/fonts.css";
import "@/styles/colors.css";
import "@/styles/animations.css";
import "@/styles/globals.css";
import "@/styles/styles.css";
import type { AppProps } from "next/app";
import { Provider } from 'react-redux'
import store from "@/controller/store";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import gsap from "gsap";
import { useEffect } from "react";

export default function App({ Component, pageProps }: AppProps) {


  useEffect(()=>{
    gsap.registerPlugin(ScrollTrigger)
  },[])

  return <Provider store={store}>
            <Component {...pageProps} />
          </Provider>
  
}
