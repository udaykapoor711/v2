import Image from "next/image"
import { Star, Users } from "lucide-react"

const clients = [
  { name: "Summit Roofing", logo: "/client-logos/summit.svg" },
  { name: "BluePeak Exteriors", logo: "/client-logos/bluepeak.svg" },
  { name: "Cedar & Stone", logo: "/client-logos/cedar-stone.svg" },
  { name: "Northline Roof Co.", logo: "/client-logos/northline.svg" },
  { name: "Everguard", logo: "/client-logos/everguard.svg" },
]

export function SocialProofV3() {
  return (
    <section aria-label="Customer proof" className="relative isolate overflow-hidden bg-[#F7F8FA] py-16 sm:py-24">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle,rgb(0_35_90/0.055)_1px,transparent_1.2px)] bg-size-[24px_24px]" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <ul aria-label="Sample customer logos" className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {clients.map((client) => (
            <li key={client.name} aria-label={`${client.name} sample logo`} className="group flex min-h-20 items-center gap-3 rounded-2xl border border-navy-900/8 bg-white/85 px-4 shadow-[0_10px_30px_-24px_rgb(0_19_56/0.45)] transition duration-300 hover:-translate-y-1 hover:border-brand/25 hover:bg-white hover:shadow-[0_18px_38px_-24px_rgb(0_19_56/0.28)] motion-reduce:transition-none">
              <Image src={client.logo} alt="" aria-hidden width={40} height={40} className="size-10 transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none" />
              <span className="text-sm font-extrabold tracking-tight text-navy-900/75 sm:text-[15px]">{client.name}</span>
            </li>
          ))}
        </ul>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div aria-label="Sample rating: 4.9 out of 5 on G2 and Capterra" className="relative flex min-h-28 items-center justify-between overflow-hidden rounded-2xl bg-navy-950 px-5 py-5 text-white sm:px-7">
            <div className="relative">
              <p className="text-xs font-bold tracking-[0.14em] text-white/55 uppercase">Rated by roofing pros</p>
              <div className="mt-2 flex items-center gap-2.5">
                <span className="text-3xl font-extrabold tracking-tight">4.9/5</span>
                <span aria-hidden className="inline-flex gap-0.5 text-[#FFC45C]">
                  {Array.from({ length: 5 }, (_, index) => <Star key={index} className="size-4 fill-current stroke-current" />)}
                </span>
              </div>
              <p className="mt-1 text-xs font-semibold text-white/55">G2 &amp; Capterra</p>
            </div>
            <span aria-hidden className="relative grid size-12 place-items-center rounded-2xl bg-white/10 text-[#FFC45C] ring-1 ring-white/10"><Star className="size-6 fill-current" /></span>
          </div>
          <div className="relative flex min-h-28 items-center justify-between overflow-hidden rounded-2xl border border-brand/15 bg-white px-5 py-5 sm:px-7">
            <div>
              <p className="text-xs font-bold tracking-[0.14em] text-navy-900/45 uppercase">Growing together</p>
              <p className="mt-1 text-3xl font-extrabold tracking-tight text-navy-950"><span className="text-brand">2,000+</span></p>
              <p className="mt-1 text-sm font-medium text-navy-900/60">roofing pros on the platform</p>
            </div>
            <span aria-hidden className="grid size-12 place-items-center rounded-2xl bg-[#FFF1E7] text-brand"><Users className="size-6" /></span>
            <div aria-hidden className="absolute -right-7 -bottom-12 size-32 rounded-full border-[18px] border-brand/5" />
          </div>
        </div>
      </div>
    </section>
  )
}

