import '../styles/globals.css';
import Layout from '../components/Layout';
import Head from 'next/head';

function MyApp({ Component, pageProps }) {
    // Use a layout unless the page specifically says otherwise (like login might want a different one, but for now consistent)
    const getLayout = Component.getLayout || ((page) => <Layout>{page}</Layout>);

    return (
        <>
            <Head>
                <title>LegalHub - Expert Legal Services</title>
                <meta name="description" content="Connect with trusted legal experts." />
            </Head>
            {getLayout(<Component {...pageProps} />)}
        </>
    );
}

export default MyApp;
