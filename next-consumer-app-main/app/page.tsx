import Image from "next/image";
import HeaderHydrator from './components/HeaderHydrator';
import DummyButton from './components/DummyButton';

interface HeaderResponse {
  html: string;
  css: string;
  props: {
    xyz: string;
  };
  jsBundle: string;
}
async function getHeader(): Promise<HeaderResponse> {
  const response = await fetch(
    'http://localhost:4000/api/header',
    {
      cache: 'no-store',
    }
  );

  if (!response.ok) {
    throw new Error('Failed to fetch Header Service');
  }

  return response.json();
}

export default async function Home() {
  const header = await getHeader();
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
       
        {/* Header Service CSS */}
      <style
        dangerouslySetInnerHTML={{
          __html: header.css,
        }}
      />

      {/* Server-rendered Header HTML */}
      <div
        id="header-service-root"
        dangerouslySetInnerHTML={{
          __html: header.html,
        }}
      />

              {/* Browser hydration controller */}
      <HeaderHydrator
        jsBundle={header.jsBundle}
        xyz={header.props.xyz}
      />


     {/* Consumer application's own content */}
      <section className="body-content">
        <h1>Consumer Next.js Application</h1>

        <p>
          This is the body content rendered by Next.js.
        </p>

        <DummyButton />
      </section>
      </main>
    </div>
  );
}
