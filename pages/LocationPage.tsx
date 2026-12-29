import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSEO } from '../seo';
import { pageMeta } from '../seoRoutes';
import { LOCATION_PAGES } from '../locations';
import { CONTACT_INFO, PORTFOLIO, SERVICES, WHATSAPP_LINK } from '../constants';

const LocationPage: React.FC = () => {
  const path = useLocation().pathname.replace(/\/$/, '');
  const page = LOCATION_PAGES.find((p) => p.path === path)!;
  useSEO(pageMeta(path));

  return (
    <div>
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-gold text-[10px] uppercase tracking-[0.5em] font-bold mb-4">{page.eyebrow}</p>
            <h1 className="font-serif text-4xl sm:text-5xl text-charcoal mb-6">{page.heading}</h1>
            <p className="text-warm-gray text-lg leading-relaxed mb-8">{page.intro}</p>
            <div className="flex flex-wrap gap-4">
              <Link to="/book" className="btn-press px-6 py-4 bg-gold text-noir text-xs uppercase tracking-widest font-bold">Book a consultation</Link>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-press px-6 py-4 border border-gold text-charcoal text-xs uppercase tracking-widest font-bold">WhatsApp us</a>
            </div>
          </div>
          <img src={page.image} alt={`Event styling by ODREG: ${page.heading}`} className="w-full aspect-[4/3] object-cover shadow-luxury" />
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto space-y-10">
          {page.sections.map((s) => (
            <div key={s.heading}>
              <h2 className="font-serif text-2xl text-charcoal mb-3">{s.heading}</h2>
              <p className="text-warm-gray leading-relaxed">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-beige">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-serif text-3xl text-charcoal mb-8">Services</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.filter((s) => page.serviceIds.includes(s.id)).map((s) => (
              <Link key={s.id} to={`/services/${s.id}`} className="block bg-ivory p-6 shadow-luxury-sm">
                <h3 className="font-serif text-xl text-charcoal mb-2">{s.title}</h3>
                <p className="text-warm-gray text-sm">{s.description}</p>
              </Link>
            ))}
          </div>
          <h2 className="font-serif text-3xl text-charcoal mt-14 mb-8">Recent work</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {PORTFOLIO.filter((p) => page.projectIds.includes(p.id)).map((p) => (
              <Link key={p.id} to={`/portfolio/${p.id}`} className="block bg-ivory shadow-luxury-sm">
                <img src={p.images[0]} alt={p.title} loading="lazy" className="w-full aspect-[4/3] object-cover" />
                <div className="p-6">
                  <h3 className="font-serif text-xl text-charcoal">{p.title}</h3>
                  <p className="text-warm-gray text-sm">{p.location}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-serif text-3xl text-charcoal mb-8">Common questions</h2>
          {page.faqs.map((f) => (
            <div key={f.q} className="mb-6">
              <h3 className="font-semibold text-charcoal mb-1">{f.q}</h3>
              <p className="text-warm-gray">{f.a}</p>
            </div>
          ))}
          <p className="text-charcoal mt-10">
            Call us:{' '}
            {CONTACT_INFO.phones.map((n, i) => (
              <React.Fragment key={n}>{i > 0 && ' or '}<a href={`tel:${n}`} className="text-gold font-semibold">{n}</a></React.Fragment>
            ))}
          </p>
        </div>
      </section>
    </div>
  );
};

export default LocationPage;
