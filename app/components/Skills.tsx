"use client";

import { MonitorSmartphone } from "lucide-react";
import Card from "../common/Card";
import TitleSection from "../common/TitleSection";
import { icons } from "../data/Icons";
import { useTranslation } from "react-i18next";

const Skills = () => {
    const { t } = useTranslation();

  return (
    <div>
      <TitleSection
        title={t("skills.main-title")}
        description={t("skills.main-description")}
      />

      <div className="grid grid-cols-1 gap-5">
        <Card className="p-5">
          <div className="flex gap-2 items-center font-bold mb-6">
            <MonitorSmartphone />
            <p>Frontend</p>
          </div>

          <div className="flex flex-wrap gap-3">
            {icons.map((item) => {
              const Icon = item.Icon;

              return (
                <div
                  key={item.title}
                  className="flex items-center gap-2 rounded-full border-border-second shadow-custom-first dark:shadow-custom-second bg-white dark:bg-border-second px-3 py-2"
                >
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-[22px] h-[22px] object-contain"
                    />
                  ) : Icon ? (
                    <Icon size={22} color={item.color} />
                  ) : null}

                  <span>{item.title}</span>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Skills;
