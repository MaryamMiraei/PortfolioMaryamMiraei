"use client";
import TitleSection from "../common/TitleSection";
import Card from "../common/Card";
import Image from "next/image";
import { useTranslation } from "react-i18next";

const Certificate = () => {
  const { t } = useTranslation();
  return (
    <div>
      <TitleSection
        title={t("certificate.main-title")}
        description={t("certificate.main-description")}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2  lg:grid-cols-3 gap-5 mb-8">
        <Card className="overflow-hidden">
          <Image
            alt="Bamdad certificate"
            src={"/PortfolioMaryamMiraei/front-end certificate - Bamdad.jpg"}
            width={500}
            height={500}
          />
        </Card>
      </div>
    </div>
  );
};

export default Certificate;
