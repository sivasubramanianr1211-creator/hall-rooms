import { business } from "@/content/business";
import { dict } from "@/lib/dictionary";
import type { Locale } from "@/lib/i18n";
import { telHref, whatsappHref } from "@/lib/site";
import { buttonPrimary, buttonSecondary, Missing } from "./ui";

// Tap-to-call button for each number (the first is highlighted), plus WhatsApp.
export default function ContactButtons({ lang, message }: { lang: Locale; message?: string }) {
  const t = dict(lang);
  const { phones, whatsapp } = business;
  return (
    <div className="flex flex-wrap items-center gap-3">
      {phones.length > 0 ? (
        phones.map((phone, i) => (
          <a key={phone} href={telHref(phone)} className={i === 0 ? buttonPrimary : buttonSecondary}>
            {t.common.call(phone)}
          </a>
        ))
      ) : (
        <Missing>phone number</Missing>
      )}
      {whatsapp ? (
        <a
          href={whatsappHref(whatsapp, message ?? t.whatsapp.general)}
          className={buttonSecondary}
          target="_blank"
          rel="noopener"
        >
          {t.common.whatsappUs}
        </a>
      ) : (
        <Missing>WhatsApp number</Missing>
      )}
    </div>
  );
}
