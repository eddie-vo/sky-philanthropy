import { Ticket, ExternalLink } from 'lucide-react';

export function CardToCulture() {
  return (
    <section className="py-12 bg-parchment/70 border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-sm flex flex-col md:flex-row items-start gap-5">
          <div className="w-12 h-12 rounded-xl bg-navy-900 text-gold-400 flex items-center justify-center shrink-0">
            <Ticket className="w-6 h-6" />
          </div>

          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-navy-800">
                Cultural Accessibility Program
              </span>
              <span className="text-slate-300">·</span>
              <span className="text-xs font-medium text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                Free Festival Tickets for Cardholders
              </span>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed">
              We are proud to participate in the{' '}
              <a
                href="https://massculturalcouncil.org/organizations/card-to-culture/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-navy-800 underline decoration-gold-500 underline-offset-2 hover:text-navy-950"
              >
                Card to Culture
              </a>{' '}
              program, a collaboration between{' '}
              <a
                href="https://massculturalcouncil.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-navy-800 underline decoration-gold-500 underline-offset-2 hover:text-navy-950"
              >
                Mass Cultural Council
              </a>{' '}
              and the{' '}
              <a
                href="https://www.mass.gov/orgs/department-of-transitional-assistance"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-navy-800 underline decoration-gold-500 underline-offset-2 hover:text-navy-950"
              >
                Department of Transitional Assistance
              </a>
              , the{' '}
              <a
                href="https://www.mass.gov/wic-information-for-participants"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-navy-800 underline decoration-gold-500 underline-offset-2 hover:text-navy-950"
              >
                Women, Infants &amp; Children (WIC) Nutrition Program
              </a>
              , and the{' '}
              <a
                href="https://www.mahealthconnector.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-navy-800 underline decoration-gold-500 underline-offset-2 hover:text-navy-950"
              >
                Massachusetts Health Connector
              </a>
              , by breaking down the financial barriers to cultural programming.{' '}
              <strong className="font-semibold text-navy-950">
                EBT, WIC, and ConnectorCare cardholders receive free tickets to the annual
                Boston Ukrainian Festival.
              </strong>{' '}
              See the complete list of participating organizations offering{' '}
              <a
                href="https://www.mass.gov/info-details/ebt-card-to-culture-organizations"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 font-semibold text-navy-800 underline decoration-gold-500 underline-offset-2 hover:text-navy-950"
              >
                EBT
                <ExternalLink className="w-3 h-3" />
              </a>
              ,{' '}
              <a
                href="https://www.mass.gov/info-details/get-discounts-with-your-wic-card#cultural-organizations-"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 font-semibold text-navy-800 underline decoration-gold-500 underline-offset-2 hover:text-navy-950"
              >
                WIC
                <ExternalLink className="w-3 h-3" />
              </a>
              , and{' '}
              <a
                href="https://www.mahealthconnector.org/learn/plan-information/connectorcare-plans/connectorcare-card-to-culture"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 font-semibold text-navy-800 underline decoration-gold-500 underline-offset-2 hover:text-navy-950"
              >
                ConnectorCare
                <ExternalLink className="w-3 h-3" />
              </a>{' '}
              discounts.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
