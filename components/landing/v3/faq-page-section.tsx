"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { faqCategories as categories } from "@/components/landing/v3/faq-data";

export function FaqPageSection() {
  const [activeCategory, setActiveCategory] = useState(0);
  const [openQuestion, setOpenQuestion] = useState(0);
  const category = categories[activeCategory];

  function selectCategory(index: number) {
    setActiveCategory(index);
    setOpenQuestion(0);
  }

  return (
    <section className="bg-white px-5 pb-20 pt-12 sm:px-8 sm:pb-28 sm:pt-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-start gap-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-8">
          <aside className="rounded-[28px] bg-[#F8F7F4] p-5 sm:p-7">
            <h2 className="px-3 text-2xl font-bold text-brand">FAQs</h2>
            <nav aria-label="FAQ categories" className="mt-5 space-y-1">
              {categories.map((item, index) => {
                const isActive = activeCategory === index;
                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => selectCategory(index)}
                    aria-current={isActive ? "true" : undefined}
                    className={`block w-full border-l-[3px] px-4 py-3.5 text-left text-sm transition sm:text-base ${
                      isActive
                        ? "border-brand font-semibold text-navy-950 underline underline-offset-4"
                        : "border-transparent text-navy-900/60 hover:text-navy-950"
                    }`}
                  >
                    {item.title}
                  </button>
                );
              })}
            </nav>
          </aside>

          <div className="min-w-0">
            <h2 className="mb-5 text-3xl font-bold tracking-[-0.035em] text-navy-950 sm:mb-7 sm:text-4xl">
              {category.title}
            </h2>
            <div className="space-y-3">
              {category.questions.map(({ question, answer }, index) => {
                const isOpen = openQuestion === index;
                const answerId = `faq-answer-${activeCategory}-${index}`;
                return (
                  <article
                    key={question}
                    className={`overflow-hidden rounded-[22px] border transition-colors ${
                      isOpen ? "border-brand" : "border-brand/70"
                    }`}
                  >
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={answerId}
                        onClick={() =>
                          setOpenQuestion(isOpen ? -1 : index)
                        }
                        className={`flex min-h-[72px] w-full items-center justify-between gap-5 px-5 py-5 text-left text-base font-bold transition-colors sm:min-h-[88px] sm:px-7 sm:text-xl ${
                          isOpen
                            ? "bg-brand text-white"
                            : "bg-white text-navy-950 hover:bg-[#FFF9F5]"
                        }`}
                      >
                        <span>{question}</span>
                        {isOpen ? (
                          <Minus aria-hidden className="size-5 shrink-0" />
                        ) : (
                          <Plus
                            aria-hidden
                            className="size-5 shrink-0 text-brand"
                          />
                        )}
                      </button>
                    </h3>
                    <div
                      id={answerId}
                      aria-hidden={!isOpen}
                      className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="px-5 py-5 text-sm leading-relaxed text-navy-900/65 sm:px-7 sm:py-7 sm:text-lg">
                          {answer}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
