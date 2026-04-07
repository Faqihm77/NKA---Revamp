"use client";

import Image from "next/image";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { useLocale, content } from "@/lib/i18n";
import { fadeUp, scaleUp } from "@/lib/animations";
import { useCmsPage } from "@/lib/cms-context";
import { cmsImageUrl, isCmsImage } from "@/lib/cms";

export default function OperationAreaSection() {
  const { locale } = useLocale();
  const t = content[locale].businessPage;
  const cmsPage = useCmsPage();
  const opBlock = cmsPage?.layout?.find((b: { blockType: string }) => b.blockType === "operation-area");
  const mapImage = (opBlock?.mapImage && cmsImageUrl(opBlock.mapImage)) || "/images/operation-map.webp";
  const operationAreaTitle = opBlock?.title || t.operationAreaTitle;

  return (
    <section className="relative py-20 lg:py-28 bg-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-9">
        <ScrollReveal variants={fadeUp}>
          <h2 className="font-montserrat font-light text-[28px] md:text-[36px] lg:text-[40px] leading-[1.15] uppercase text-black whitespace-pre-line mb-10 lg:mb-14">
            {operationAreaTitle}
          </h2>
        </ScrollReveal>

        <ScrollReveal variants={scaleUp}>
          <div className="relative w-full aspect-[16/9] md:aspect-[2/1] rounded-lg overflow-hidden">
            <Image
              src={mapImage}
              alt="NKA Operation Area Map"
              fill
              className="object-contain"
              sizes="100vw"
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
