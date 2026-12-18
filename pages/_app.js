import "@/styles/global.css";
import "@fontsource/noto-sans-kr/400.css";
import "@fontsource/noto-sans-kr/700.css";
import Header from "../components/Header";
import Container from "../components/Container";
import { ThemeProvider } from "../lib/ThemeContext";
import Head from "next/head";

export default function App({ Component, pageProps }) {
    return (
        <>
            <Head>
                <title>Codeitmall</title>
                <link rel="icon" href="/favicon.ico" />
            </Head>
            <ThemeProvider>
                <Header />
                <Container page>
                    <Component {...pageProps} />
                </Container>
            </ThemeProvider>
        </>
    );
}
