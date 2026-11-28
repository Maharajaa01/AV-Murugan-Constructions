import {
  ArrowLeftRight,
  ClipboardCheck,
  Compass,
  HardHat,
  KeyRound,
  MessageSquare,
} from 'lucide-react';
import { PROCESS_STEPS } from '../data/siteData';

function StepIcon({ icon }: { icon: string }) {
  const cls = 'w-5 h-5 text-on-surface-variant group-hover:text-primary transition-colors';
  switch (icon) {
    case 'message':
      return <MessageSquare className={cls} />;
    case 'compass':
      return <Compass className={cls} />;
    case 'hard-hat':
      return <HardHat className={cls} />;
    case 'camera':
      return <ArrowLeftRight className={cls} />;
    case 'clipboard':
      return <ClipboardCheck className={cls} />;
    default:
      return <KeyRound className={cls} />;
  }
}

export function ProcessSection() {
  return (
    <section
      id="process-timeline"
      className="py-24 bg-surface-container-low text-on-surface border-t border-outline-variant/30"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-[0.22em] text-primary uppercase">
            Meticulous Execution
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-on-surface tracking-tight leading-tight mt-2">
            Our Systematic 6-Step Process
          </h2>
          <p className="text-base sm:text-lg text-on-surface-variant mt-4 leading-relaxed">
            From initial soil consultation to the moment you unlock your front door, our
            methodology guarantees strict quality checkpoints and zero ambiguity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {PROCESS_STEPS.map((item) => (
            <div
              key={item.step}
              className="p-8 bg-surface border border-outline-variant/40 rounded-xl shadow-sm flex flex-col justify-between group hover:shadow-md transition-shadow duration-200"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="w-10 h-10 rounded-full bg-primary-container/20 text-primary font-bold flex items-center justify-center text-sm tabular-nums">
                    {item.step}
                  </span>
                  <StepIcon icon={item.icon} />
                </div>
                <h3 className="font-display text-xl font-semibold text-on-surface mb-2">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-[15px] text-on-surface-variant leading-relaxed">
                  {item.description}
                </p>
              </div>
              <div className="pt-5 mt-6 border-t border-outline-variant/35">
                <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                  Deliverable: {item.deliverable}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
