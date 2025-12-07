import React from "react";
import { useTranslation } from "react-i18next";
import Card from "../components/Card";
import dhruvImage from '../assets/dhruv.jpg';
import rishabhImage from '../assets/rishabh roy.jpg';
import ankitImage from '../assets/ankit mishra.jpg';
import pushpitImage from '../assets/pushpit jain.jpg';
import ayushImage from '../assets/Ayush.jpg';
import shakshiImage from '../assets/Shakshi.jpg';

const team = [
  {
    name: "Dhruv Goel",
    role: "Team Lead · Backend API & Integrations",
    img: dhruvImage,
    linkedin: "https://www.linkedin.com/in/dhruv-goel-5081a6327/",
    github: "https://github.com/druv-hub",
    instagram: "https://www.instagram.com/_.goeldhruv/",
  },
  {
    name: "Rishabh Roy",
    role: "Frontend Developer",
    img: rishabhImage,
    linkedin: "https://www.linkedin.com/in/rishabh-roy-30b10a327/",
    github: "https://github.com/yorishabhroy",
    instagram: "https://www.instagram.com/rishabhroyy/",
  },
  {
    name: "Shakshi Gangwar",
    role: "UI/UX Designer",
    img: shakshiImage,
    linkedin: "https://www.linkedin.com/in/shakshi-gangwar-41676b376?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
    github: "https://github.com/shakshi591",
    instagram: "https://www.instagram.com/shakshi_.05?igsh=MXNuaHV2YnJtYWpmMA==",
  },
  {
    name: "Ankit Mishra",
    role: "Backend & AI",
    img: ankitImage,
    linkedin: "https://www.linkedin.com/in/ankitmishrx",
    github: "https://github.com/ankitmishrx",
    instagram: "https://www.instagram.com/isthamx?igsh=MWhlM25mamNqanhjeg==",
  },
  {
    name: "Pushpit Jain",
    role: "App Developer",
    img: pushpitImage,
    linkedin: "https://www.linkedin.com/in/pushpit-jain-147162309",
    github: "https://github.com/pushpit21jain",
    instagram: "https://www.instagram.com/pushpitjain21?igsh=MW5uamt5azNvZGIzcQ==",
  },
  {
    name: "Ayush Singh",
    role: "Quality Assurance",
    img: ayushImage,
    linkedin: "https://www.linkedin.com/in/ayush-singh-920196329?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    github: "https://github.com/ayush77uk",
    instagram: "https://www.instagram.com/attack_on_ayush?utm_source=qr&igsh=NGZ6cTV6ZDdsN3Bx",
  },
];

const ContactPage = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            {t("contact.title")}
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t("contact.subtitle")}
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {team.map((member, index) => (
            <Card
              key={index}
              className="flex flex-col items-center p-6 group relative overflow-hidden animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary)]/5 to-[var(--color-accent)]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              {/* Profile Image */}
              <div className="relative z-10 mb-4">
                <div className="w-32 h-32 rounded-full p-1 bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-accent)] group-hover:scale-110 transition-transform duration-300">
                  <img
                    src={member.img}
                    alt={member.name}
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>
              </div>

              {/* Name + Role */}
              <div className="relative z-10 text-center">
                <h3 className="text-xl font-semibold text-foreground mb-1">{member.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{member.role}</p>
              </div>

              {/* Social Links */}
              <div className="flex space-x-4 relative z-10">
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center text-blue-600 hover:bg-blue-600 hover:text-white transition-all duration-300 hover:scale-110"
                >
                  <i className="fa-brands fa-linkedin text-lg"></i>
                </a>
                <a
                  href={member.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center text-foreground hover:bg-foreground hover:text-background transition-all duration-300 hover:scale-110"
                >
                  <i className="fa-brands fa-github text-lg"></i>
                </a>
                <a
                  href={member.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center text-pink-600 hover:bg-pink-600 hover:text-white transition-all duration-300 hover:scale-110"
                >
                  <i className="fa-brands fa-instagram text-lg"></i>
                </a>
              </div>
            </Card>
          ))}
        </div>

        {/* Footer */}
        <p className="text-center text-muted-foreground mt-12 text-sm">
          {t("contact.footer", { year: new Date().getFullYear() })}
        </p>
      </div>
    </div>
  );
};

export default ContactPage;
