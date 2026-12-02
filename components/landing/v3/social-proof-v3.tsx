import Image from "next/image"

const clients = [
  { name: "Summit Roofing", logo: "/client-logos/summit.svg" },
  { name: "BluePeak Exteriors", logo: "/client-logos/bluepeak.svg" },
  { name: "Cedar & Stone", logo: "/client-logos/cedar-stone.svg" },
  { name: "Northline Roof Co.", logo: "/client-logos/northline.svg" },
  { name: "Everguard", logo: "/client-logos/everguard.svg" },
]

export function SocialProofV3() {
  return (
    <section aria-label="Customer proof" className="border-y border-navy-900/8 bg-white/75 py-10 sm:py-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="text-center text-xs font-bold tracking-[0.16em] text-navy-900/45 uppercase">
          Roofing teams move work forward with RoofX
        </p>

        <ul aria-label="Sample customer logos" className="mt-7 flex flex-wrap items-center justify-center gap-x-8 gap-y-5 sm:gap-x-12">
          {clients.map((client) => (
            <li key={client.name} aria-label={`${client.name} sample logo`} className="flex items-center gap-2.5 text-navy-900/70">
              <Image src={client.logo} alt="" aria-hidden width={36} height={36} className="size-9" />
              <span className="text-sm font-extrabold tracking-tight sm:text-base">{client.name}</span>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 border-t border-navy-900/8 pt-6 text-center sm:flex-row sm:gap-8">
          <div className="flex items-center gap-2" aria-label="Sample rating: 4.9 out of 5 on G2 and Capterra">
            <span className="text-sm font-extrabold text-navy-950">4.9/5</span>
            <span aria-hidden className="tracking-[0.1em] text-[#E99A24]">★★★★★</span>
            <span className="text-xs font-semibold text-navy-900/55">G2 &amp; Capterra</span>
          </div>
          <span aria-hidden className="hidden h-5 border-l border-navy-900/15 sm:block" />
          <p className="text-sm text-navy-900/60"><span className="font-extrabold text-navy-950">2,000+</span> roofing pros on the platform</p>
        </div>
        <p className="mt-3 text-center text-[10px] text-navy-900/35">Sample customer names and metrics for preview</p>
      </div>
    </section>
  )
}
