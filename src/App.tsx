import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './Layout';
import { Home } from './pages/Home/Home';
import { useEffect } from 'react';
import { NotFound } from './pages/NotFound/NotFound';

function App() {
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const updateFavicon = () => {
      const favicon = document.querySelector("link[rel='icon']") as HTMLLinkElement;
      if (!favicon) return;

      if (mediaQuery.matches) {
        favicon.href = '/logo_light.svg';
      } else {
        favicon.href = '/logo_dark.svg';
      }
    };

    updateFavicon();

    mediaQuery.addEventListener('change', updateFavicon);

    return () => {
      mediaQuery.removeEventListener('change', updateFavicon);
    };
  }, []);

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
          </Route>
          <Route>
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App;