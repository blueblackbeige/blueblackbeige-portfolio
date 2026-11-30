const questions = [
  {
    question: "What services does Blue Black Beige offer in Patna?",
    answer:
      "Blue Black Beige offers website development, app development, SEO, digital marketing and performance marketing support for businesses in Patna and across Bihar.",
  },
  {
    question: "How much does digital marketing cost in Patna?",
    answer:
      "Costs depend on the goals, channels, creative work, campaign management and reporting your business needs. We scope the work around your priorities before providing a tailored quote.",
  },
  {
    question: "Do you provide website and app development services in Bihar?",
    answer:
      "Yes. Blue Black Beige is based in Patna and works with businesses across Bihar on websites, mobile app experiences and related digital products.",
  },
  {
    question: "How long does SEO take to show results?",
    answer:
      "There is no fixed timetable. Search engines need time to crawl and assess changes, while results also depend on competition, site history and the quality of the available content.",
  },
  {
    question: "Do you provide performance marketing services in Patna?",
    answer:
      "Yes. We help businesses connect campaign strategy, creative, landing pages and conversion tracking to practical performance goals.",
  },
  {
    question: "Do you work with businesses across Bihar?",
    answer:
      "Yes. We work with businesses in Patna and across Bihar, with the scope shaped around their audience, goals and the services they need.",
  },
];

export default function HomeLocalSeoSection() {
  return (
    <section className="relative border-t border-border-subtle py-20 lg:py-36">
      <div className="mx-auto max-w-[1440px] section-padding">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent-blue">
            Patna &amp; Bihar
          </p>
          <h2 className="mt-5 font-serif text-4xl font-medium leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
            Helping Businesses Grow Across Patna &amp; Bihar
            <span className="text-accent-blue">.</span>
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-text-secondary">
            Looking for a digital marketing agency in Bihar? Blue Black Beige provides web development, app development, SEO and performance marketing solutions to businesses in Patna and across Bihar.
          </p>
        </div>

        <div className="mt-16 border-t border-white/10 pt-12 lg:mt-20 lg:pt-16">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent-blue">
            FAQs
          </p>
          <h2 className="mt-5 font-serif text-4xl font-medium leading-[1.1] tracking-tight sm:text-5xl">
            Frequently Asked Questions
            <span className="text-accent-blue">.</span>
          </h2>

          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            {questions.map(({ question, answer }) => (
              <article
                key={question}
                className="rounded-2xl border border-border-subtle bg-bg-secondary/20 p-6 sm:p-7"
              >
                <h3 className="font-serif text-xl font-medium leading-snug text-white">
                  {question}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-text-secondary">
                  {answer}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
