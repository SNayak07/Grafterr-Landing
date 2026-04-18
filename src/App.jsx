import { useCallback } from 'react';
import { createGlobalStyle } from 'styled-components';
import Navbar from './components/sections/Navbar';
import HeroSection from './components/sections/HeroSection';
import FeaturesSection from './components/sections/FeaturesSection';
import useContent from './hooks/useContent';
import { fetchNavigation, fetchHeroContent, fetchFeaturesContent } from './services/api';
import './styles/global.css';

const GlobalStyle = createGlobalStyle`
  body {
    font-family: var(--font-family);
  }
`;

function App() {
  const navFetch = useCallback(fetchNavigation, []);
  const heroFetch = useCallback(fetchHeroContent, []);
  const featuresFetch = useCallback(fetchFeaturesContent, []);

  const { data: navData } = useContent(navFetch);
  const { data: heroData, loading: heroLoading, error: heroError, retry: retryHero } = useContent(heroFetch);
  const { data: featuresData, loading: featuresLoading, error: featuresError, retry: retryFeatures } = useContent(featuresFetch);

  return (
    <>
      <GlobalStyle />
      <Navbar data={navData} />
      <main>
        <HeroSection
          data={heroData}
          loading={heroLoading}
          error={heroError}
          onRetry={retryHero}
        />
        <FeaturesSection
          data={featuresData}
          loading={featuresLoading}
          error={featuresError}
          onRetry={retryFeatures}
        />
      </main>
    </>
  );
}

export default App;
