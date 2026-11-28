import { useState } from 'react';
import { Calculator, Check, Info } from 'lucide-react';
import { EXECUTION_GRADES, type ExecutionGrade } from '../data/siteData';

interface PricingEstimatorSectionProps {
  onLockEstimate: (payload: { areaSqFt: number; grade: ExecutionGrade; estimatedTotal: number }) => void;
}

export function PricingEstimatorSection({ onLockEstimate }: PricingEstimatorSectionProps) {
  const [areaSqFt, setAreaSqFt] = useState<number>(1800);
  const [selectedGradeId, setSelectedGradeId] = useState<ExecutionGrade['id']>('essential');

  const activeGrade =
    EXECUTION_GRADES.find((g) => g.id === selectedGradeId) ?? EXECUTION_GRADES[0];
  const estimatedTotal = areaSqFt * activeGrade.rate;

  return (
    <section id="pricing-estimator" className="py-24 lg:py-32 bg-surface text-on-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Pricing Value Proposition */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="inline-flex items-center gap-2.5 mb-3">
              <span className="w-6 h-px bg-primary" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Clear &amp; Honest Investment
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-on-surface tracking-tight leading-tight mb-4">
              Your Dream Home Starts Here.
            </h2>

            <div className="my-6 p-7 sm:p-8 bg-surface-container border border-outline-variant/40 rounded-2xl">
              <span className="text-xs tracking-[0.16em] text-primary font-semibold uppercase block">
                Turnkey Construction Benchmark
              </span>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="font-display text-4xl sm:text-5xl text-primary font-bold tracking-tight tabular-nums">
                  ₹2,500
                </span>
                <span className="font-display text-lg text-on-surface-variant font-normal">
                  / sq. ft.
                </span>
              </div>
              <p className="text-sm sm:text-[15px] text-on-surface-variant mt-3 leading-relaxed">
                Includes comprehensive architectural planning, structural engineering, foundation,
                RCC frame, premium brickwork, and standard electrical and plumbing lines.
              </p>
            </div>

            {/* Mandatory Transparent Disclaimer */}
            <div className="p-4 sm:p-5 bg-surface-container-low border border-outline-variant/35 rounded-lg">
              <div className="flex items-start gap-3">
                <Info className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <p className="text-xs sm:text-[13px] text-on-surface-variant leading-relaxed">
                  <strong className="text-on-surface">Transparent Pricing Disclaimer:</strong>{' '}
                  Starting price of ₹2,500/sq.ft is indicative and applies to standard residential
                  build packages. Pricing may vary depending on architectural design complexity,
                  chosen structural materials, premium interior specifications, site soil
                  conditions, location logistics, and specialized fixtures. Final confirmed cost is
                  established via an itemized Bill of Quantities after our initial consultation and
                  site review.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Interactive Square Footage Estimator Tool */}
          <div className="lg:col-span-6">
            <div className="p-7 sm:p-10 bg-surface-container-highest border border-outline-variant/50 rounded-2xl shadow-lg">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-outline-variant/40">
                <div>
                  <span className="text-xs font-semibold text-primary uppercase tracking-wider block">
                    Interactive Estimator
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-on-surface mt-0.5">
                    Estimate Construction Budget
                  </h3>
                </div>
                <Calculator className="w-7 h-7 text-primary shrink-0" />
              </div>

              <div className="space-y-6">
                {/* Slider Input for Built-up Area */}
                <div>
                  <div className="flex justify-between items-baseline mb-2.5">
                    <label
                      htmlFor="area-slider"
                      className="text-xs sm:text-sm uppercase tracking-wider text-on-surface font-semibold"
                    >
                      Planned Built-Up Area
                    </label>
                    <span className="font-display text-xl text-primary font-bold tabular-nums">
                      {areaSqFt.toLocaleString('en-IN')} Sq. Ft.
                    </span>
                  </div>
                  <input
                    id="area-slider"
                    type="range"
                    min={800}
                    max={6000}
                    step={100}
                    value={areaSqFt}
                    onChange={(e) => setAreaSqFt(Number(e.target.value))}
                    className="w-full architectural-slider cursor-pointer"
                  />
                  <div className="flex justify-between text-xs text-on-surface-variant mt-1.5 tabular-nums">
                    <span>800 sq.ft</span>
                    <span>3,000 sq.ft</span>
                    <span>6,000+ sq.ft</span>
                  </div>
                </div>

                {/* Package Tier Selector */}
                <div>
                  <span className="text-xs sm:text-sm uppercase tracking-wider text-on-surface font-semibold block mb-2.5">
                    Execution Grade
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {EXECUTION_GRADES.map((grade) => {
                      const isSelected = grade.id === activeGrade.id;
                      return (
                        <button
                          key={grade.id}
                          type="button"
                          onClick={() => setSelectedGradeId(grade.id)}
                          className={`py-2.5 px-2 rounded-md text-center transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-primary ${
                            isSelected
                              ? 'bg-primary-container text-on-primary-container shadow-sm font-semibold'
                              : 'bg-surface-container hover:bg-surface text-on-surface-variant'
                          }`}
                        >
                          <span className="block text-xs uppercase tracking-wide whitespace-nowrap">
                            {grade.label}
                          </span>
                          <span className="block text-[11px] font-normal tabular-nums mt-0.5">
                            ₹{grade.rate.toLocaleString('en-IN')}/sq.ft
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Selected Grade Inclusions */}
                <ul className="space-y-1.5 text-xs text-on-surface-variant">
                  {activeGrade.specs.map((spec) => (
                    <li key={spec} className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-primary shrink-0" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>

                {/* Estimated Output Calculation */}
                <div className="p-6 bg-surface rounded-xl border border-outline-variant/40">
                  <span className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider block">
                    Estimated Turnkey Budget ({activeGrade.label})
                  </span>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="font-display text-3xl sm:text-4xl text-primary font-bold tracking-tight tabular-nums">
                      ₹ {estimatedTotal.toLocaleString('en-IN')}
                    </span>
                    <span className="text-xs text-on-surface-variant">approx.</span>
                  </div>
                  <p className="text-xs sm:text-[13px] text-on-surface-variant mt-2 leading-relaxed">
                    {activeGrade.summary}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onLockEstimate({
                      areaSqFt,
                      grade: activeGrade,
                      estimatedTotal,
                    })
                  }
                  className="w-full py-4 bg-primary-container hover:bg-primary text-on-primary-container hover:text-on-primary text-xs sm:text-sm font-semibold uppercase tracking-widest rounded text-center transition-colors shadow-md cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  Lock In Consultation &amp; Site Assessment
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
