import { useTranslation } from 'react-i18next';

const Footer = () => {
  const { t } = useTranslation();
  return (
    <footer className="bg-blue-800 dark:bg-gray-900 text-white dark:text-gray-300 p-6 text-center">
      <p className="font-semibold">{t('footer.copyright')}</p>
      <p>{t('footer.designed')}</p>
    </footer>
  );
};

export default Footer;