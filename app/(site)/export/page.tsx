import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/shared/PageHeader";
import { IconList } from "@/components/shared/IconList";
import { StepList } from "@/components/shared/StepList";
import { CtaBanner } from "@/components/home/CtaBanner";
import { RfqForm } from "@/components/rfq/RfqForm";

export const metadata: Metadata = {
  title: "Spare Parts Export from UAE | OEM & Aftermarket | Leos Trading",
  description:
    "Export genuine OEM or aftermarket truck, equipment, engine and industrial parts worldwide from Sharjah, UAE. Choose your preferred supply option and request an export quote.",
  alternates: { canonical: "/export" },
};

const CAPABILITIES = [
  "Commercial invoice and packing list preparation",
  "Certificate of origin support",
  "Freight coordination — air and sea",
  "Export crating for oversized components",
];

const BRAND_GROUPS = [
  { category: "Trucks & commercial vehicles", brands: ["IVECO", "Scania", "MAN", "Mercedes-Benz"] },
  {
    category: "Construction & material handling",
    brands: ["Caterpillar", "Komatsu", "Hitachi", "Kobelco", "Hyster", "Bobcat"],
  },
  {
    category: "Engines & filtration",
    brands: ["John Deere engine parts", "Kohler", "Perkins", "Yanmar", "Baldwin Filters", "Fleetguard", "Donaldson"],
  },
];

const EXPORT_REGIONS = [
  "GCC & Middle East",
  "East Africa",
  "West Africa",
  "Southern Africa",
  "Europe",
  "Asia",
  "USA & North America",
];

const SHIPPING_STEPS = [
  {
    number: "01",
    title: "Send your requirements",
    description: "Share the part number, brand, quantity, destination country and preferred supply type.",
  },
  {
    number: "02",
    title: "Review your quotation",
    description: "We confirm availability, brand, condition, pricing and suitable supply options before you commit.",
  },
  {
    number: "03",
    title: "Agree export terms",
    description: "Confirm payment terms, Incoterms and the applicable freight arrangement for your destination.",
  },
  {
    number: "04",
    title: "Prepare and dispatch",
    description: "We coordinate export documents and freight; shipment tracking is provided after dispatch.",
  },
];

export default function ExportPage() {
  return (
    <>
      <PageHeader
        eyebrow="Export"
        title="Spare Parts Export from the UAE, Worldwide"
        description="Leos Trading FZE supplies parts from Sharjah, UAE, to customers worldwide. Choose genuine OEM, quality aftermarket, or ask us to quote the suitable available options. We confirm supply details and export terms before you commit."
      />

      <div className="wrap flex flex-wrap gap-3 py-7">
        <Link href="#export-quote" className="btn btn-primary">
          Request an Export Quote
        </Link>
        <Link href="/brands" className="btn btn-ghost">
          Explore Brands
        </Link>
      </div>

      <section className="border-y border-line bg-bg-1 py-16">
        <div className="wrap grid grid-cols-1 gap-10 min-[901px]:grid-cols-2 min-[901px]:gap-16">
          <div>
            <div className="eyebrow">Your Supply Preference</div>
            <h2 className="mt-3.5">Genuine OEM or aftermarket — you choose</h2>
            <p className="mt-4 text-[15px] text-text-1">
              Tell us which option you prefer, or ask us to quote the suitable options available for your requirement.
              We confirm the offered brand, condition and availability with the quotation.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-px bg-line min-[601px]:grid-cols-2">
            <div className="bg-bg-0 p-7">
              <h3>Genuine OEM</h3>
              <p className="mt-2.5 text-sm text-text-1">
                Request a genuine OEM part, subject to verified availability.
              </p>
            </div>
            <div className="bg-bg-0 p-7">
              <h3>Aftermarket</h3>
              <p className="mt-2.5 text-sm text-text-1">
                Request an aftermarket alternative where suitable and available. We identify the offered brand in the
                quotation.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line py-16">
        <div className="wrap">
          <div className="mb-10 max-w-[680px]">
            <div className="eyebrow">Multi-brand Supply</div>
            <h2 className="mt-3.5">Parts for trucks, equipment, engines and industry</h2>
            <p className="mt-4 text-[15px] text-text-1">
              We handle enquiries across multiple manufacturers. These are examples of brands we can supply or source;
              specific part availability is confirmed against each request.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-px bg-line min-[701px]:grid-cols-3">
            {BRAND_GROUPS.map((group) => (
              <div key={group.category} className="bg-bg-0 p-7">
                <h3 className="text-[18px]">{group.category}</h3>
                <p className="mt-3 text-[14px] text-text-1">{group.brands.join(" · ")}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 text-[12px] text-text-2">
            Brand names are the property of their respective owners. Leos Trading FZE is an independent supplier; no
            manufacturer authorization is implied.
          </p>
        </div>
      </section>

      <section className="border-b border-line bg-bg-0 py-14">
        <div className="wrap">
          <div className="eyebrow">Worldwide Destinations</div>
          <h2 className="mt-3.5">Supplied from the UAE to your region</h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {EXPORT_REGIONS.map((region) => (
              <li
                key={region}
                className="rounded-full border border-line-strong px-4 py-2 font-mono text-[11px] uppercase tracking-[.06em] text-text-1"
              >
                {region}
              </li>
            ))}
          </ul>
          <p className="mt-5 max-w-[72ch] text-[14px] text-text-2">
            Tell us your destination country when you request a quote. Freight options, documentation and export terms
            depend on the shipment and destination and are confirmed with your quotation.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="wrap grid grid-cols-1 items-center gap-10 min-[901px]:grid-cols-2 min-[901px]:gap-16">
          <div>
            <div className="eyebrow">Export Support</div>
            <h2 className="mt-3.5">Documentation and freight coordination</h2>
            <p className="mt-4 text-[15px] text-text-1">
              Our team coordinates export paperwork and freight arrangements for confirmed orders, with support for
              customs documentation.
            </p>
            <div className="mt-6">
              <IconList items={CAPABILITIES} />
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-m border border-line-strong bg-bg-2">
            <Image
              src="/images/marketing/warehouse-export.webp"
              alt="Export packing and logistics operations"
              fill
              sizes="(min-width: 901px) 50vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,12,14,.1)_0%,rgba(11,12,14,.6)_100%)]" />
          </div>
        </div>
      </section>

      <section className="border-t border-line py-16">
        <div className="wrap">
          <div className="mb-10">
            <div className="eyebrow">Process</div>
            <h2 className="mt-3.5">From your parts enquiry to UAE dispatch</h2>
          </div>
          <StepList steps={SHIPPING_STEPS} />
        </div>
      </section>

      <section id="export-quote" className="border-t border-line bg-bg-1 py-16">
        <div className="wrap grid grid-cols-1 gap-10 min-[901px]:grid-cols-[0.8fr_1.2fr] min-[901px]:gap-16">
          <div>
            <div className="eyebrow">Worldwide Export Enquiry</div>
            <h2 className="mt-3.5">Request an export quote</h2>
            <p className="mt-4 text-[15px] text-text-1">
              Include your destination country, part number, brand and quantity. Select genuine OEM, aftermarket, or
              ask us to quote the suitable options. We will confirm availability and export arrangements with our
              quotation.
            </p>
          </div>
          <div className="rounded-m border border-line p-7 min-[601px]:p-8">
            <RfqForm variant="export" submitLabel="Request Export Quote" />
          </div>
        </div>
      </section>

      <CtaBanner
        heading={
          <>
            Need parts shipped
            <br />
            from the UAE?
          </>
        }
        primaryHref="#export-quote"
        primaryLabel="Request Export Quote"
        waMessage="I need spare parts exported from the UAE. Destination country: ____. Preferred supply: genuine OEM / aftermarket / please quote available options."
      />
    </>
  );
}
