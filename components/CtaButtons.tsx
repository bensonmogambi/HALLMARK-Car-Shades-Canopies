import Link from "next/link";
import { waLink } from "@/lib/contact";
import { WhatsAppIcon } from "./Icons";

type Props = {
  quoteHref?: string;
  quoteLabel?: string;
  waMessage: string;
  waLabel?: string;
  dark?: boolean;
};

export default function CtaButtons({ quoteHref = "/get-a-quote", quoteLabel = "Get a Free Site Visit / Quote", waMessage, waLabel = "Tuma Ujumbe WhatsApp", dark }: Props) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <Link href={quoteHref} className={dark ? "btn-gold" : "btn-primary"}>{quoteLabel}</Link>
      <a href={waLink(waMessage)} target="_blank" rel="noopener" data-track="whatsapp_click" className="btn-wa">
        <WhatsAppIcon /> {waLabel}
      </a>
    </div>
  );
}
