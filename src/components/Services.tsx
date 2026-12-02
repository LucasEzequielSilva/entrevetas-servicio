import { motion } from "framer-motion";
import { useLanguage } from "@/i18n/LanguageContext";
import servicePergola from "@/assets/service-pergola-new.png";
import serviceDeck from "@/assets/service-deck.jpg";
import serviceCladding from "@/assets/gallery-porton.webp";
import serviceHomeCare from "@/assets/gallery-2.webp";

const Services = () => {
  const { t } = useLanguage();

  const services = [
    { image: servicePergola, titleKey: "services.1.title", descKey: "services.1.desc", altKey: "services.1.alt", objectPosition: "object-top" },
    { image: serviceDeck, titleKey: "services.2.title", descKey: "services.2.desc", altKey: "services.2.alt", objectPosition: "object-center" },
    { image: serviceCladding, titleKey: "services.3.title", descKey: "services.3.desc", altKey: "services.3.alt", objectPosition: "object-center" },
    { image: serviceHomeCare, titleKey: "services.4.title", descKey: "services.4.desc", altKey: "services.4.alt", objectPosition: "object-center" },
  ];

  return (
    <section id="services" className="py-[70px] md:py-[100px] lg:py-[120px] px-6 md:px-10">
      <div className="max-w-[1300px] mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-[28px] md:text-[clamp(32px,3vw,40px)] tracking-tight mb-3 md:mb-4 leading-tight"
        >
          {t("services.label")}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="text-muted-foreground font-light text-[16px] md:text-[18px] leading-relaxed max-w-[620px] mb-10 md:mb-14"
        >
          {t("services.intro")}
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-8 lg:gap-6 xl:gap-8">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-[20px] aspect-[4/5]">
                <img
                  src={service.image}
                  alt={t(service.altKey)}
                  loading="lazy"
                  className={`absolute inset-0 w-full h-full object-cover ${service.objectPosition} transition-transform duration-[1.2s] ease-out group-hover:scale-105`}
                />
              </div>
              <h3 className="mt-5 mb-2 text-[20px] md:text-[22px] leading-snug tracking-tight font-serif text-foreground">
                {t(service.titleKey)}
              </h3>
              <p className="text-muted-foreground leading-relaxed font-light text-[14px] md:text-[15px]">
                {t(service.descKey)}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
