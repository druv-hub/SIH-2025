import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const NotFoundPage = () => {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-50 text-center">
      <h1 className="text-6xl font-bold text-green-600">{t("not_found.title")}</h1>
      <p className="text-2xl font-semibold text-gray-800 mt-4">{t("not_found.heading")}</p>
      <p className="text-gray-600 mt-2">{t("not_found.message")}</p>
      <Link to="/">
        <button className="mt-8 px-6 py-2 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700">
          {t("not_found.go_home")}
        </button>
      </Link>
    </div>
  );
};

export default NotFoundPage;
