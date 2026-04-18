import contentData from '../data/content.json';

const simulateDelay = (ms = null) => {
  const delay = ms ?? Math.floor(Math.random() * 500) + 1000; // 1000–1500ms
  return new Promise((resolve) => setTimeout(resolve, delay));
};

const withDelay = async (dataFn) => {
  await simulateDelay();
  return dataFn();
};

export const fetchHeroContent = () =>
  withDelay(() => ({ ...contentData.hero }));

export const fetchFeaturesContent = () =>
  withDelay(() => ({ ...contentData.featuresSection }));

export const fetchNavigation = () =>
  withDelay(() => ({ ...contentData.navigation }));

export const fetchCarouselConfig = () =>
  withDelay(() => ({ ...contentData.carousel }));

export const fetchAllContent = () =>
  withDelay(() => ({ ...contentData }));
