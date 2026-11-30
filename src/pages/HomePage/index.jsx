import { Main_page } from '../../components/Main_page/Main_page.jsx';
import { AboutUs } from '../../components/AboutUs/AboutUs.jsx';
import { Works } from '../../components/Works/Works.jsx';
import { Video } from '../../components/Video/Video.jsx';
import { Galerie } from '../../components/Galerie/Galerie.jsx';
import { Kontakt } from '../../components/Kontakt/Kontakt.jsx';
import { usePageMeta } from '../../hooks/usePageMeta.js';
import { useI18n } from '../../i18n/index.js';

export const HomePage = () => {
  usePageMeta('home');
  const { t } = useI18n();
  return (
    <>
      <Main_page />
      <AboutUs />
      <Works />
      <Video title={t.videos.title} channelLink />
      <Galerie />
      <Kontakt />
    </>
  );
};
