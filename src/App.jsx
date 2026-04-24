import React, { useState } from 'react';
import {
  MapPin, Home, DollarSign, ExternalLink,
  CheckCircle2, AlertTriangle, Building2, Bed, Bath, Square,
  TrendingUp, Info, ChevronDown, Menu, X,
  Wallet, FileText, Clock, Key, Banknote
} from 'lucide-react';
import { projects } from './data.js';

// ============================================================
// COMPONENTES DE UI
// ============================================================

const Badge = ({ variant, children }) => {
  const styles = {
    active: 'bg-emerald-100 text-emerald-900 border-emerald-300',
    warning: 'bg-amber-100 text-amber-900 border-amber-300',
    neutral: 'bg-stone-100 text-stone-800 border-stone-300',
  };
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] sm:text-xs font-semibold uppercase tracking-wider border ${styles[variant] || styles.neutral}`}>
      {children}
    </span>
  );
};

const STRLight = ({ shortTerm }) => (
  <div className="flex items-center gap-2">
    <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0" />
    <span className="text-sm font-semibold text-amber-900">
      {shortTerm.allowed === 'unverified' ? 'Alquiler vacacional: confirmar con la HOA' : 'Alquiler a corto plazo permitido'}
    </span>
  </div>
);

const InventoryRow = ({ home, inBudget }) => (
  <div className={`rounded-lg p-3 text-sm border ${inBudget ? 'bg-emerald-50 border-emerald-200' : 'bg-amber-50 border-amber-200'}`}>
    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
      <span className="font-semibold text-stone-900 text-sm break-words">{home.addr}</span>
      <span className="font-bold text-stone-900">{home.price}</span>
    </div>
    <div className="flex flex-wrap items-center gap-3 text-xs text-stone-600">
      <span className="flex items-center gap-1"><Bed className="w-3 h-3" />{home.beds} hab.</span>
      <span className="flex items-center gap-1"><Bath className="w-3 h-3" />{home.baths} baños</span>
      <span className="flex items-center gap-1"><Square className="w-3 h-3" />{home.sqft} sq ft</span>
      <span className="ml-auto italic text-right">{home.status}</span>
    </div>
  </div>
);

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

const ProjectCard = ({ project }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300">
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
          <div className="text-[10px] uppercase tracking-wider text-stone-500 mb-1">Estado de la fase</div>
          <div className="text-sm text-stone-800">{project.phase}</div>
        </div>

        <div className="mb-4">
          <STRLight shortTerm={project.shortTerm} />
        </div>

        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full py-2.5 bg-stone-900 hover:bg-stone-700 active:bg-stone-800 text-white text-sm font-semibold rounded-lg transition-colors mb-3"
        >
          <ExternalLink className="w-4 h-4" />
          Ver sitio del constructor
        </a>

        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center justify-center gap-2 w-full py-2 border border-stone-300 hover:bg-stone-50 active:bg-stone-100 text-stone-700 text-sm font-semibold rounded-lg transition-colors"
        >
          {expanded ? 'Ocultar detalles' : 'Ver detalles completos'}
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
                En presupuesto ($350K–$400K)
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
                Negociable al presupuesto
              </h4>
              <div className="space-y-2">
                {project.nearBudget.map((h, i) => <InventoryRow key={i} home={h} inBudget={false} />)}
              </div>
            </div>
          )}

          <DetailBlock icon={DollarSign} title="Forma de pago y depósitos">
            <div className="space-y-2">
              <div><span className="font-semibold text-stone-900">Depósito inicial (earnest money):</span> {project.payment.earnest}</div>
              <div><span className="font-semibold text-stone-900">Enganche (down payment):</span> {project.payment.downPayment}</div>
              <div><span className="font-semibold text-stone-900">Incentivos actuales:</span> {project.payment.incentives}</div>
              <div><span className="font-semibold text-stone-900">Prestamista preferido:</span> {project.payment.preferredLender}</div>
            </div>
          </DetailBlock>

          <DetailBlock icon={Home} title="Alquiler vacacional (Airbnb/VRBO)">
            {project.shortTerm.detail}
          </DetailBlock>

          <div>
            <h4 className="text-xs sm:text-sm font-bold text-stone-900 uppercase tracking-wider mb-2 flex items-center gap-2">
              <Info className="w-4 h-4 text-stone-600" />
              Lo que destaca de la comunidad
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

// ============================================================
// SECCIÓN: CÓMO FUNCIONA TU COMPRA
// ============================================================

const FinancingCard = ({ icon: Icon, title, subtitle, children }) => (
  <div className="bg-white border border-stone-200 rounded-xl p-5 h-full">
    <div className="flex items-center gap-3 mb-3">
      <div className="w-10 h-10 rounded-lg bg-stone-900 text-white flex items-center justify-center flex-shrink-0">
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <h4 className="font-bold text-stone-900 text-base leading-tight">{title}</h4>
        {subtitle && <div className="text-xs text-stone-500 mt-0.5">{subtitle}</div>}
      </div>
    </div>
    <div className="text-sm text-stone-700 leading-relaxed space-y-2">{children}</div>
  </div>
);

const StepRow = ({ num, title, children }) => (
  <div className="flex gap-4">
    <div className="flex-shrink-0 w-9 h-9 rounded-full bg-stone-900 text-white font-bold flex items-center justify-center text-sm">
      {num}
    </div>
    <div>
      <div className="font-bold text-stone-900 mb-1">{title}</div>
      <div className="text-sm text-stone-700 leading-relaxed">{children}</div>
    </div>
  </div>
);

const FinancingSection = () => (
  <section className="bg-white border-y border-stone-200">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <div className="mb-8 sm:mb-10">
        <div className="flex items-center gap-2 text-[10px] sm:text-xs uppercase tracking-[0.25em] sm:tracking-[0.3em] text-stone-500 mb-3">
          <div className="w-6 sm:w-8 h-px bg-stone-400"></div>
          Guía del comprador
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-stone-900 font-serif leading-tight mb-3">
          Cómo funciona tu compra
        </h2>
        <p className="text-stone-600 max-w-3xl text-sm sm:text-base">
          Guía completa para compradores internacionales. Revisa las opciones de financiamiento, los costos reales y los pasos del proceso antes de elegir una comunidad.
        </p>
      </div>

      {/* Opciones de financiamiento */}
      <div className="mb-10">
        <h3 className="text-lg sm:text-xl font-bold text-stone-900 mb-4 flex items-center gap-2">
          <Wallet className="w-5 h-5 text-stone-600" />
          Opciones de financiamiento
        </h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <FinancingCard icon={Banknote} title="Pago en efectivo" subtitle="La opción más rápida y simple">
            <p>Ideal si tienes los fondos disponibles. El constructor pedirá una carta bancaria como prueba de fondos antes de apartar la casa.</p>
            <p className="text-xs text-stone-500"><strong>Tiempo al cierre:</strong> 30–45 días después de que la casa esté lista.</p>
          </FinancingCard>

          <FinancingCard icon={FileText} title="Préstamo Foreign National" subtitle="Para compradores extranjeros">
            <p>No requiere número de seguro social ni historial crediticio en EE.UU.</p>
            <p><strong>Enganche típico:</strong> 30–40% del precio.</p>
            <p className="text-xs text-stone-500"><strong>Documentos:</strong> pasaporte, visa válida, prueba de ingresos internacional y estados de cuenta bancarios.</p>
          </FinancingCard>

          <FinancingCard icon={Home} title="Préstamo convencional" subtitle="Si tienes presencia en EE.UU.">
            <p>Disponible si tienes SSN o ITIN, historial crediticio en EE.UU. de al menos 2 años, y verificación de ingresos.</p>
            <p><strong>Enganche desde:</strong> 10–20% es lo habitual para compradores internacionales con estos perfiles.</p>
          </FinancingCard>
        </div>
        <div className="mt-4 bg-amber-50 border-l-4 border-amber-500 rounded-r-lg p-3 sm:p-4 flex items-start gap-2 sm:gap-3">
          <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-amber-900 leading-relaxed">
            <strong>Importante:</strong> Los préstamos FHA y VA son programas del gobierno de EE.UU. que requieren ciudadanía o residencia permanente (green card). No aplican para compradores internacionales.
          </div>
        </div>
      </div>

      {/* Costos que hay que considerar */}
      <div className="mb-10">
        <h3 className="text-lg sm:text-xl font-bold text-stone-900 mb-4 flex items-center gap-2">
          <DollarSign className="w-5 h-5 text-stone-600" />
          Costos que hay que considerar
        </h3>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="bg-stone-50 border border-stone-200 rounded-lg p-4">
            <div className="font-bold text-stone-900 mb-1">Depósito inicial (earnest money)</div>
            <div className="text-sm text-stone-700">$5,000 – $10,000 para casas listas (QMI). Para casas por construir, típicamente <strong>5%</strong> del precio. Este dinero va a una cuenta de escrow y se acredita al precio final en el cierre.</div>
          </div>
          <div className="bg-stone-50 border border-stone-200 rounded-lg p-4">
            <div className="font-bold text-stone-900 mb-1">Enganche (down payment)</div>
            <div className="text-sm text-stone-700">Depende del tipo de pago: <strong>efectivo 100%</strong>, <strong>Foreign National 30–40%</strong>, <strong>convencional 10–20%</strong>.</div>
          </div>
          <div className="bg-stone-50 border border-stone-200 rounded-lg p-4">
            <div className="font-bold text-stone-900 mb-1">Costos de cierre (closing costs)</div>
            <div className="text-sm text-stone-700">Generalmente <strong>2–3%</strong> del precio: título, impuestos de transferencia, registro, configuración de HOA, seguro de título. El constructor puede cubrir parte si usas su prestamista preferido.</div>
          </div>
          <div className="bg-stone-50 border border-stone-200 rounded-lg p-4">
            <div className="font-bold text-stone-900 mb-1">HOA mensual</div>
            <div className="text-sm text-stone-700"><strong>$80–$170/mes</strong> según la comunidad. Cubre el mantenimiento de áreas comunes y las amenidades (piscinas, gimnasios, parques, senderos).</div>
          </div>
          <div className="bg-stone-50 border border-stone-200 rounded-lg p-4">
            <div className="font-bold text-stone-900 mb-1">CDD (distrito de desarrollo)</div>
            <div className="text-sm text-stone-700"><strong>$900–$2,000 al año</strong>. Impuesto especial que financia la infraestructura de la comunidad (calles, drenaje, utilidades). Se cobra junto con el impuesto predial.</div>
          </div>
          <div className="bg-stone-50 border border-stone-200 rounded-lg p-4">
            <div className="font-bold text-stone-900 mb-1">Impuesto predial + seguro</div>
            <div className="text-sm text-stone-700">Tasa aproximada de <strong>1.1%–1.3% del valor</strong> al año (incluye CDD en algunas comunidades). Seguro de hogar típicamente $1,800–$3,000/año en Florida.</div>
          </div>
        </div>
      </div>

      {/* Los 5 pasos */}
      <div>
        <h3 className="text-lg sm:text-xl font-bold text-stone-900 mb-4 flex items-center gap-2">
          <Clock className="w-5 h-5 text-stone-600" />
          Los 5 pasos del proceso
        </h3>
        <div className="bg-stone-50 border border-stone-200 rounded-xl p-5 sm:p-6 space-y-5">
          <StepRow num={1} title="Reserva y contrato">
            Eliges la casa, firmamos el contrato y depositas el earnest money en escrow. Esto aparta oficialmente la casa a tu nombre.
          </StepRow>
          <StepRow num={2} title="Diseño (si es por construir)">
            Visita al design center para elegir acabados, colores, encimeras y upgrades. En casas QMI este paso se omite.
          </StepRow>
          <StepRow num={3} title="Construcción">
            Típicamente <strong>6–9 meses</strong>. El constructor hace inspecciones por fase (cimentación, estructura, pre-drywall, final). Te mantengo informado con fotos y actualizaciones.
          </StepRow>
          <StepRow num={4} title="Walkthrough (inspección final)">
            Recorrido completo de la casa antes del cierre para identificar detalles a corregir (<em>punch list</em>). El constructor los arregla antes de la entrega.
          </StepRow>
          <StepRow num={5} title="Cierre y entrega de llaves">
            Firmas la escritura, el constructor entrega las llaves, la casa es tuya. Si hay préstamo, los fondos se transfieren el mismo día.
          </StepRow>
        </div>
      </div>
    </div>
  </section>
);

// ============================================================
// APP PRINCIPAL
// ============================================================

export default function App() {
  const [filter, setFilter] = useState('all');
  const [filterMenuOpen, setFilterMenuOpen] = useState(false);

  const filters = [
    { id: 'all', label: 'Todas las 6' },
    { id: 'inbudget', label: 'Disponibles en presupuesto' },
    { id: 'disney', label: 'Cerca de Disney (≤20 min)' },
    { id: 'universal', label: 'Cerca de Universal (≤25 min)' },
  ];

  const filtered = projects.filter(p => {
    if (filter === 'all') return true;
    if (filter === 'disney') return parseInt(p.distanceDisney) <= 20;
    if (filter === 'universal') return parseInt(p.distanceUniversal) <= 25;
    if (filter === 'inbudget') return p.inBudget.length > 0;
    return true;
  });

  const activeFilterLabel = filters.find(f => f.id === filter)?.label;

  return (
    <div className="min-h-screen bg-stone-100 font-sans">
      {/* ============ ENCABEZADO ============ */}
      <header className="bg-stone-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
          <div className="flex items-center gap-2 text-[10px] sm:text-xs uppercase tracking-[0.25em] sm:tracking-[0.3em] text-stone-400 mb-3">
            <div className="w-6 sm:w-8 h-px bg-stone-500"></div>
            Reporte exclusivo · Abril 2026
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 font-serif leading-tight">
            Casas nuevas cerca de Disney
          </h1>
          <p className="text-stone-300 text-base sm:text-lg max-w-3xl">
            Casas unifamiliares de 3+ habitaciones, $350K–$400K, en construcción activa cerca de Walt Disney World y Universal Orlando. Seleccionadas personalmente para ti.
          </p>
          <div className="flex flex-wrap gap-2 sm:gap-4 mt-5 sm:mt-6 text-xs sm:text-sm">
            <div className="px-3 py-1.5 bg-stone-800 rounded-md border border-stone-700">
              <span className="text-stone-400">Verificadas:</span>{' '}
              <span className="font-bold text-white">6 comunidades</span>
            </div>
            <div className="px-3 py-1.5 bg-stone-800 rounded-md border border-stone-700">
              <span className="text-stone-400">Estado:</span>{' '}
              <span className="font-bold text-white">En construcción</span>
            </div>
            <div className="px-3 py-1.5 bg-stone-800 rounded-md border border-stone-700">
              <span className="text-stone-400">Ubicación:</span>{' '}
              <span className="font-bold text-emerald-400">Kissimmee, FL</span>
            </div>
          </div>
        </div>
      </header>

      {/* ============ SECCIÓN DE COMPRA ============ */}
      <FinancingSection />

      {/* ============ FILTROS ============ */}
      <div className="bg-white border-b border-stone-200 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
          <div className="sm:hidden">
            <button
              onClick={() => setFilterMenuOpen(!filterMenuOpen)}
              className="w-full flex items-center justify-between px-4 py-2.5 bg-stone-100 rounded-lg text-sm font-semibold text-stone-800"
            >
              <span className="flex items-center gap-2">
                {filterMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
                Filtrar: <span className="font-normal">{activeFilterLabel}</span>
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

          <div className="hidden sm:flex flex-wrap items-center gap-3 text-xs">
            <span className="font-semibold text-stone-700 uppercase tracking-wider">Filtrar:</span>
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

      {/* ============ NOTA SOBRE STR ============ */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-5 sm:pt-6">
        <div className="bg-amber-50 border-l-4 border-amber-500 rounded-r-lg p-3 sm:p-4 flex items-start gap-2 sm:gap-3">
          <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-amber-900 leading-relaxed">
            <span className="font-bold">¿Piensas usar la casa como alquiler vacacional?</span> El condado de Osceola permite Airbnb/VRBO en ciertas zonas con los permisos correctos, pero cada comunidad tiene sus propias reglas en la HOA. Antes de comprar con esa intención, confirmamos juntos el reglamento específico de la comunidad que te guste. Si necesitas una casa 100% lista para alquiler vacacional, las comunidades de resort (Reunion, Championsgate, Solara) comienzan desde ~$500K+.
          </div>
        </div>
      </div>

      {/* ============ LISTA DE PROYECTOS ============ */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="grid gap-5 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map(project => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-stone-500">No hay comunidades que coincidan con ese filtro.</div>
        )}
      </main>

      {/* ============ PIE DE PÁGINA ============ */}
      <footer className="bg-stone-900 text-stone-300 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-4 font-serif">Próximos pasos</h2>
          <div className="grid gap-5 sm:gap-6 sm:grid-cols-2 text-sm">
            <FooterBlock title="Coordina conmigo antes de contactar al constructor" icon={Key}>
              Para protegerte y asegurar que recibas todos los incentivos disponibles, coordinamos juntos cada visita y cada registro. No llames ni visites los constructores antes de hablar conmigo — algunos tienen reglas muy estrictas de registro.
            </FooterBlock>
            <FooterBlock title="Verificamos el inventario en 24–48 horas" icon={Clock}>
              El inventario de construcción nueva cambia a diario. Antes de mostrarte una casa específica, confirmo disponibilidad, precio con incentivos vigentes, fase y fecha estimada de cierre.
            </FooterBlock>
            <FooterBlock title="Entiende el costo total" icon={DollarSign}>
              Una casa de $390K típicamente suma $200–$400/mes adicionales entre HOA y CDD sobre el pago base. En la sección "Cómo funciona tu compra" están los detalles completos.
            </FooterBlock>
            <FooterBlock title="Fecha del reporte: 23 de abril, 2026" icon={FileText}>
              Fuentes: sitios oficiales de D.R. Horton, Lennar, Taylor Morrison y Pulte (inventario en vivo); ordenanzas del condado de Osceola; lineamientos de licencia DBPR de Florida. Volvemos a verificar antes de cada presentación formal.
            </FooterBlock>
          </div>
        </div>
      </footer>
    </div>
  );
}

const FooterBlock = ({ title, children, icon: Icon }) => (
  <div>
    <h3 className="font-bold text-white mb-2 flex items-center gap-2">
      {Icon && <Icon className="w-4 h-4" />}
      {title}
    </h3>
    <p className="leading-relaxed">{children}</p>
  </div>
);
