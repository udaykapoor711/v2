import Image from "next/image"
import { BookOpenCheck, ClipboardList, GraduationCap } from "lucide-react"

const learningTools = [
  {
    icon: BookOpenCheck,
    label: "Course creation",
    title: "Build practical courses",
    body: "Organize training into courses and modules your team can work through at their own pace.",
    image: "/screens/lms-courses.png",
    alt: "RoofX learning workspace showing a list of available training courses",
  },
  {
    icon: ClipboardList,
    label: "Assessments",
    title: "Check understanding",
    body: "Add assessments to courses and give trainees a clear way to practice what they have learned.",
    image: "/screens/lms-assessments.png",
    alt: "RoofX learning workspace showing course assessments",
  },
  {
    icon: GraduationCap,
    label: "Trainee experience",
    title: "Give learners a place to progress",
    body: "Trainees can open course material, move through lessons, and complete assigned learning activities.",
    image: "/screens/lms-module-player.png",
    alt: "RoofX trainee view showing a course module and lesson content",
  },
]

export function LearningV3() {
  return (
    <section id="learning" data-bg="#FFFFFF" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.7fr)]">
          <div>
            <p className="text-sm font-medium text-navy-900/55">Built-in team learning</p>
            <h2 className="mt-3 max-w-3xl text-4xl leading-[1.05] font-extrabold tracking-[-0.035em] text-balance text-navy-950 sm:text-6xl">
              Help your team <span className="text-brand">keep learning.</span>
            </h2>
          </div>
          <p className="max-w-xl text-lg leading-relaxed text-pretty text-navy-900/70 lg:pb-1">
            Course management and trainee learning live alongside day-to-day operations, giving teams a dedicated place for training.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3 sm:mt-16">
          {learningTools.map(({ icon: Icon, label, title, body, image, alt }, index) => (
            <article key={label} className="group overflow-hidden rounded-[26px] bg-[#F7F8FA] ring-1 ring-navy-900/10">
              <div className="relative aspect-[1.45] overflow-hidden bg-[#E9F0F6]">
                <Image
                  src={image}
                  alt={alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.025] motion-reduce:transition-none"
                />
                <span className="absolute top-4 left-4 grid size-10 place-items-center rounded-xl bg-white text-brand shadow-md ring-1 ring-navy-900/10">
                  <Icon aria-hidden className="size-5" />
                </span>
              </div>
              <div className="p-6 sm:p-7">
                <p className="text-xs font-semibold tracking-wide text-navy-900/50 uppercase">0{index + 1} · {label}</p>
                <h3 className="mt-3 text-xl font-bold tracking-tight text-navy-950">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-navy-900/65">{body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
