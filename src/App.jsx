import React, { useState } from 'react';
import {
  MapPin, Home, DollarSign, Percent, Calendar, ExternalLink,
  CheckCircle2, XCircle, AlertTriangle, Building2, Bed, Bath, Square,
  TrendingUp, Info, ChevronDown, Menu, X
} from 'lucide-react';
import { projects } from './data.js';

// ============================================================
// UI COMPONENTS
// ============================================================

const Badge = ({ variant, children }) => {
  const styles = {
    active: 'bg-emerald-100 text-emerald-900 border-emerald-300',
    warning: 'bg-amber-100 text-amber-900 border-amber-300',
    strict: 'bg-red-100 text-red-900 border-red-300',
    standard: 'bg-sky-100 text-sky-900 border-sky-300',
    neutral: 'bg-stone-100 text-stone-800 border-stone-300',
  };
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] sm:text-xs font-semibold uppercase tracking-wider border ${styles[variant] || styles.neutral}`}>
      {children}
    </span>
  );
};

const CommissionLight = ({ commission }) => {
  if (commission.pays === true) {
    return (
      <div className="flex items-center gap-2">
        <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 flex-shrink-0" />
        <span className="text-sm font-semibold text-emerald-900">Pays Commission — {commission.rate}</span>
      </div>
    );
  }
  if (commission.pays === 'conditional') {
    return (
      <div className="flex items-center gap-2">
        <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5 text-amber-600 flex-shrink-0" />
        <span className="text-sm font-semibold text-amber-900">Conditional — {commission.rate}</span>
      </div>
    );
  }
  return (
    <div className="flex items-center gap-2">
      <XCircle className="w-4 h-4 sm:w-5 sm:h-5 text-red-600 flex-shrink-0" />
      <span className="text-sm font-semibold text-red-900">Does Not Pay</span>
    </div>
  );
};

const STRLight = ({ shortTerm }) => {
  if (shortTerm.allowed === true) {
    return (
      <div className="flex items-center gap-2">
        <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
        <span className="text-sm font-semibold text-emerald-900">Airbnb/VRBO OK</span>
      </div>
    );
  }
  if (shortTerm.allowed === 'unverified') {
    return (
      <div className="flex items-center gap-2">
        <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0" />
        <span className="text-sm font-semibold text-amber-900">STR: Verify with HOA</span>
      </div>
    );
  }
  return (
    <div className="flex items-center gap-2">
      <XCircle className="w-4 h-4 text-red-600 flex-shrink-0" />
      <span className="text-sm font-semibold text-red-900">No Short-Term Rentals</span>
    </div>
  );
};

const InventoryRow = ({ home, inBudget }) => (
  <div className={`rounded-lg p-3 text-sm border ${inBudget ? 'bg-emerald-50 border-emerald-200' : 'bg-amber-50 border-amber-200'}`}>
    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
      <span className="font-semibold text-stone-900 text-sm break-words">{home.addr}</span>
      <span className="font-bold text-stone-900">{home.price}</span>
    </div>
    <div className="flex flex-wrap items-center gap-3 text-xs text-stone-600">
      <span className="flex items-center gap-1"><Bed className="w-3 h-3" />{home.beds} bed</span>
      <span className="flex items-center gap-1"><Bath className="w-3 h-3" />{home.baths} bath</span>
      <span className="flex items-center gap-1"><Square className="w-3 h-3" />{home.sqft} sq ft</span>
      <span className="ml-auto italic text-right">{home.status}</span>
    </div>
  </div>
);

const ProjectCard = ({ project }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300">
      {/* Image hero */}
      <div className="relative h-48 sm:h-56 bg-gradient-to-br from-stone-400 to-stone-600 overflow-hidden">
        <img
          src={project.image}
          alt={project.name}
          loading="lazy"
          className="w-full h-full object-cover"
          onError={(e) => { e.target.style.display = 'none'; }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-white shadow-lg flex items-center justify-center font-bold text-stone-900 text-base font-serif">
            {project.rank}
          </div>
          <Badge variant={project.phaseColor}>{project.phaseStatus}</Badge>
        </div>
        <div className="absolute bottom-3 left-4 right-4">
          <div className="text-white text-[10px] uppercase tracking-widest opacity-90 mb-1">{project.builder}</div>
          <h3 className="text-white text-2xl sm:text-3xl font-bold leading-tight font-serif">{project.name}</h3>
        </div>
      </div>

      <div className="p-4 sm:p-6">
        <p className="text-stone-600 text-sm italic mb-4">{project.tagline}</p>

        {/* Quick facts — 2 cols on mobile, 2 cols on desktop */}
        <div className="grid grid-cols-2 gap-3 mb-5">
          <div className="flex items-start gap-2">
            <MapPin className="w-4 h-4 text-stone-500 mt-0.5 flex-shrink-0" />
            <div className="text-xs text-stone-700">{project.zone}</div>
          </div>
          <div className="flex items-start gap-2">
            <DollarSign className="w-4 h-4 text-stone-500 mt-0.5 flex-shrink-0" />
            <div className="text-xs text-stone-700 font-semibold">{project.priceRange}</div>
          </div>
          <div className="flex items-start gap-2">
            <Building2 className="w-4 h-4 text-stone-500 mt-0.5 flex-shrink-0" />
            <div className="text-xs text-stone-700">Disney {project.distanceDisney}</div>
          </div>
          <div className="flex items-start gap-2">
            <Building2 className="w-4 h-4 text-stone-500 mt-0.5 flex-shrink-0" />
            <div className="text-xs text-stone-700">Universal {project.distanceUniversal}</div>
          </div>
        </div>

        <div className="bg-stone-50 border border-stone-200 rounded-lg p-3 mb-4">
          <div className="text-[10px] uppercase tracking-wider text-stone-500 mb-1">Phase Status</div>
          <div className="text-sm text-stone-800">{project.phase}</div>
        </div>

        <div className="flex flex-col gap-2 mb-4">
          <CommissionLight commission={project.commission} />
          <STRLight shortTerm={project.shortTerm} />
        </div>

        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full py-2.5 bg-stone-900 hover:bg-stone-700 active:bg-stone-800 text-white text-sm font-semibold rounded-lg transition-colors mb-3"
        >
          <ExternalLink className="w-4 h-4" />
          View Builder's Project Page
        </a>

        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center justify-center gap-2 w-full py-2 border border-stone-300 hover:bg-stone-50 active:bg-stone-100 text-stone-700 text-sm font-semibold rounded-lg transition-colors"
        >
          {expanded ? 'Hide Details' : 'Show Full Details'}
          <ChevronDown className={`w-4 h-4 transition-transform ${expanded ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {expanded && (
        <div className="px-4 sm:px-6 pb-6 border-t border-stone-200 pt-5 space-y-5">
          {project.warning && (
            <div className="bg-amber-50 border-l-4 border-amber-500 rounded-md p-3 text-sm text-amber-900">
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <div>{project.warning}</div>
              </div>
            </div>
          )}

          {project.inBudget.length > 0 && (
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-stone-900 uppercase tracking-wider mb-2 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                In Budget ($350K–$400K)
              </h4>
              <div className="space-y-2">
                {project.inBudget.map((h, i) => <InventoryRow key={i} home={h} inBudget />)}
              </div>
            </div>
          )}

          {project.nearBudget.length > 0 && (
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-stone-900 uppercase tracking-wider mb-2 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-amber-600" />
                Negotiable into Budget
              </h4>
              <div className="space-y-2">
                {project.nearBudget.map((h, i) => <InventoryRow key={i} home={h} inBudget={false} />)}
              </div>
            </div>
          )}

          <DetailBlock icon={Percent} title="Realtor Commission">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="font-semibold text-stone-900">Rate:</span>
              <span>{project.commission.rate}</span>
              {project.commission.rulesLevel === 'strict' && <Badge variant="strict">Strict Rules</Badge>}
            </div>
            <p>{project.commission.notes}</p>
          </DetailBlock>

          <DetailBlock icon={DollarSign} title="Payment Structure & Deposits">
            <div className="space-y-2">
              <div><span className="font-semibold text-stone-900">Earnest Money:</span> {project.payment.earnest}</div>
              <div><span className="font-semibold text-stone-900">Down Payment:</span> {project.payment.downPayment}</div>
              <div><span className="font-semibold text-stone-900">Incentives:</span> {project.payment.incentives}</div>
              <div><span className="font-semibold text-stone-900">Preferred Lender:</span> {project.payment.preferredLender}</div>
            </div>
          </DetailBlock>

          <DetailBlock icon={Home} title="Short-Term Rental (Airbnb/VRBO)">
            {project.shortTerm.detail}
          </DetailBlock>

          <div>
            <h4 className="text-xs sm:text-sm font-bold text-stone-900 uppercase tracking-wider mb-2 flex items-center gap-2">
              <Info className="w-4 h-4 text-stone-600" />
              Community Highlights
            </h4>
            <ul className="space-y-1.5">
              {project.highlights.map((h, i) => (
                <li key={i} className="text-sm text-stone-700 flex items-start gap-2">
                  <span className="text-stone-400 mt-1">▸</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

const DetailBlock = ({ icon: Icon, title, children }) => (
  <div>
    <h4 className="text-xs sm:text-sm font-bold text-stone-900 uppercase tracking-wider mb-2 flex items-center gap-2">
      <Icon className="w-4 h-4 text-stone-600" />
      {title}
    </h4>
    <div className="bg-stone-50 rounded-lg p-3 text-sm text-stone-700">
      {children}
    </div>
  </div>
);

// ============================================================
// MAIN APP
// ============================================================

export default function App() {
  const [filter, setFilter] = useState('all');
  const [filterMenuOpen, setFilterMenuOpen] = useState(false);

  const filters = [
    { id: 'all', label: 'All 6 Projects' },
    { id: 'inbudget', label: 'In-Budget Available' },
    { id: 'commission', label: 'Pays Commission' },
    { id: 'disney', label: 'Close to Disney (≤20 min)' },
    { id: 'universal', label: 'Close to Universal (≤25 min)' },
  ];

  const filtered = projects.filter(p => {
    if (filter === 'all') return true;
    if (filter === 'disney') return parseInt(p.distanceDisney) <= 20;
    if (filter === 'universal') return parseInt(p.distanceUniversal) <= 25;
    if (filter === 'inbudget') return p.inBudget.length > 0;
    if (filter === 'commission') return p.commission.pays === true;
    return true;
  });

  const activeFilterLabel = filters.find(f => f.id === filter)?.label;

  return (
    <div className="min-h-screen bg-stone-100 font-sans">
      {/* ============ HEADER ============ */}
      <header className="bg-stone-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
          <div className="flex items-center gap-2 text-[10px] sm:text-xs uppercase tracking-[0.25em] sm:tracking-[0.3em] text-stone-400 mb-3">
            <div className="w-6 sm:w-8 h-px bg-stone-500"></div>
            Realtor Briefing · April 2026
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 font-serif leading-tight">
            Kissimmee New Construction Report
          </h1>
          <p className="text-stone-300 text-base sm:text-lg max-w-3xl">
            Single-family homes, 3+ bedrooms, $350K–$400K, actively under construction near Walt Disney World & Universal Orlando.
          </p>
          <div className="flex flex-wrap gap-2 sm:gap-4 mt-5 sm:mt-6 text-xs sm:text-sm">
            <div className="px-3 py-1.5 bg-stone-800 rounded-md border border-stone-700">
              <span className="text-stone-400">Verified:</span>{' '}
              <span className="font-bold text-white">6 Projects</span>
            </div>
            <div className="px-3 py-1.5 bg-stone-800 rounded-md border border-stone-700">
              <span className="text-stone-400">Status:</span>{' '}
              <span className="font-bold text-white">Under Construction</span>
            </div>
            <div className="px-3 py-1.5 bg-stone-800 rounded-md border border-stone-700">
              <span className="text-stone-400">Commission:</span>{' '}
              <span className="font-bold text-emerald-400">4 Direct · 2 Conditional</span>
            </div>
          </div>
        </div>
      </header>

      {/* ============ FILTERS ============ */}
      {/* Mobile: dropdown. Desktop: horizontal pills */}
      <div className="bg-white border-b border-stone-200 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
          {/* Mobile filter button */}
          <div className="sm:hidden">
            <button
              onClick={() => setFilterMenuOpen(!filterMenuOpen)}
              className="w-full flex items-center justify-between px-4 py-2.5 bg-stone-100 rounded-lg text-sm font-semibold text-stone-800"
            >
              <span className="flex items-center gap-2">
                {filterMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
                Filter: <span className="font-normal">{activeFilterLabel}</span>
              </span>
              <ChevronDown className={`w-4 h-4 transition-transform ${filterMenuOpen ? 'rotate-180' : ''}`} />
            </button>
            {filterMenuOpen && (
              <div className="mt-2 space-y-1 bg-white border border-stone-200 rounded-lg overflow-hidden">
                {filters.map(f => (
                  <button
                    key={f.id}
                    onClick={() => { setFilter(f.id); setFilterMenuOpen(false); }}
                    className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${filter === f.id ? 'bg-stone-900 text-white' : 'hover:bg-stone-50 text-stone-700'}`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Desktop horizontal pills */}
          <div className="hidden sm:flex flex-wrap items-center gap-3 text-xs">
            <span className="font-semibold text-stone-700 uppercase tracking-wider">Filter:</span>
            {filters.map(f => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`px-3 py-1.5 rounded-md transition-colors ${filter === f.id ? 'bg-stone-900 text-white' : 'bg-stone-100 text-stone-700 hover:bg-stone-200'}`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ============ STR ALERT ============ */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-5 sm:pt-6">
        <div className="bg-amber-50 border-l-4 border-amber-500 rounded-r-lg p-3 sm:p-4 flex items-start gap-2 sm:gap-3">
          <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-amber-900 leading-relaxed">
            <span className="font-bold">STR Status — Verify per Community:</span> Osceola County zoning generally allows STR with the right permits, but each HOA's CCRs are the real gatekeeper. The six communities below are marketed as primary-residence master-planned — verify the specific HOA rental policy before advising the client. If STR income is required, purpose-built resort communities (Reunion, Championsgate, Solara) start ~$500K+ and exceed the budget window.
          </div>
        </div>
      </div>

      {/* ============ PROJECT GRID ============ */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="grid gap-5 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map(project => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-stone-500">No projects match that filter.</div>
        )}
      </main>

      {/* ============ FOOTER ============ */}
      <footer className="bg-stone-900 text-stone-300 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-4 font-serif">Before You Show</h2>
          <div className="grid gap-5 sm:gap-6 sm:grid-cols-2 text-sm">
            <FooterBlock title="Register your buyer FIRST">
              Every builder's commission depends on correct agent registration at the buyer's very first point of contact — call, web form, or site visit. Lennar (Knightsbridge, Storey Creek) is strictest: no written Cooperating Broker Agreement before contract = no commission.
            </FooterBlock>
            <FooterBlock title="Verify within 24–48 hours">
              New-construction inventory changes daily. Before presenting a specific lot, call the sales office to confirm: availability, current price with active incentives, phase, estimated close date, and that your commission agreement is active.
            </FooterBlock>
            <FooterBlock title="Understand the true cost">
              Kissimmee new builds typically carry HOA ($80–$170/mo) plus a CDD assessment ($900–$2,000/yr). A $390K sticker usually adds $200–$400/mo in carrying costs above the base mortgage payment.
            </FooterBlock>
            <FooterBlock title="Report date: April 23, 2026">
              Sources: D.R. Horton, Lennar, Taylor Morrison, and Pulte builder websites (live inventory feeds); Osceola County STR ordinances; Florida DBPR vacation-rental licensing guidelines. Re-verify before formal presentation.
            </FooterBlock>
          </div>
        </div>
      </footer>
    </div>
  );
}

const FooterBlock = ({ title, children }) => (
  <div>
    <h3 className="font-bold text-white mb-2">{title}</h3>
    <p className="leading-relaxed">{children}</p>
  </div>
);
