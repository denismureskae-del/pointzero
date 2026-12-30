import AnimatedSection from "@/components/AnimatedSection";

const AfterSection = () => {
  return (
    <section className="py-24 md:py-32">
      <div className="container max-w-3xl text-center">
        <AnimatedSection>
          <h2 className="heading-section text-foreground mb-8">
            Что происходит после
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <p className="text-body text-muted-foreground mb-10">
            После разговора может измениться взгляд на привычные схемы. Цель — заметить, где старая конструкция расходится с реальностью, и увидеть собственные варианты действий. Результаты индивидуальны.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="space-y-4 text-left max-w-md mx-auto mb-12">
            {[
              "Может стать меньше груза неработающих схем",
              "Может появиться более ясное понимание себя",
              "Становится легче увидеть реальные варианты выбора",
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                <span className="text-foreground/85 text-body-sm">{item}</span>
              </div>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.3}>
          <p className="text-2xl md:text-3xl font-bold text-foreground">
            Ты остаёшься с собой,{" "}
            <span className="text-primary">и можешь пересмотреть лишние формы.</span>
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default AfterSection;
