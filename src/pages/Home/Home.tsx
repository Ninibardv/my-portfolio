import Marquee from '../../components/home/Marquee';
import Header from '../../components/layout/Header';
import Footer from '../../components/layout/Footer';
import Hero from '../../components/home/Hero';
import FolderStack from '../../components/home/FolderStack';
import HowIWork from '../../components/home/HowIWork/HowIWork';
import RightNow from '../../components/home/RightNow/RightNow';
import ContactTeaser from '../../components/home/ContactTeaser';
import PageMeta from '../../components/layout/PageMeta';
import styles from './Home.module.css';

export default function Home() {
  return (
    <div className={styles.page}>
      <PageMeta />
      <Marquee />
      <div className="container">
        <Header variant="home" />
        <main>
          <Hero />
          <FolderStack />
          <HowIWork />
          <RightNow />
          <ContactTeaser />
        </main>
        <Footer />
      </div>
    </div>
  );
}
