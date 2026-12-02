"use client";

import TitleSection from "../common/TitleSection";
import Card from "../common/Card";
import { Mail } from "lucide-react";
import { GrGithub, GrLinkedin } from "react-icons/gr";
import HoverEffect from "../common/HoverEffect";
import { useTranslation } from "react-i18next";

const contactItems = [
  {
    id: 1,
    icon: <Mail size={30} />,
    title: "Email",
    link: "https://mail.google.com/mail/?view=cm&fs=1&to=m.miraei94@gmail.com",
  },
  {
    id: 2,
    icon: <GrGithub size={30} />,
    title: "GitHub",
    link: "https://github.com/MaryamMiraei",
  },
  {
    id: 3,
    icon: <GrLinkedin size={30} />,
    title: "LinkedIn",
    link: "/",
  },
];

const Contact = () => {
    const { t } = useTranslation();

  return (
    <div>
      <TitleSection title={t("contact.main-title")} description={t("contact.main-description")} />
      <div className="flex justify-center items-center">
        <div className="grid grid-cols-2 sm:grid-cols-3 w-80 sm:w-120  gap-4">
          {contactItems.map((item) => (
            <a
              href={item.link}
              key={item.id}
              rel="noopener noreferrer"
              target="_blank"
              className=""
            >
              <HoverEffect className="">
                <Card className="flex flex-col items-center justify-center p-5">
                  <div className="p-4 border border-border-second rounded-full mb-2">
                    {item.icon}
                  </div>
                  <div>{item.title}</div>
                </Card>
              </HoverEffect>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Contact;
