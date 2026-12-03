import type { Metadata } from "next";
import { HeaderV3 } from "@/components/landing/v3/header-v3";
import { Features } from "@/components/landing/v3/features-v3";
import { FooterV3 } from "@/components/landing/v3/footer-v3";

export const metadata: Metadata = { title: "Roofing CRM Features — RoofX" };

export default function CapabilitiesPage() {
  return (
    <>
      <HeaderV3 />
      <main className="flex-1 bg-[#FCEFE4] pt-20">
        <Features />
      </main>
      <FooterV3 />
    </>
  );
}
