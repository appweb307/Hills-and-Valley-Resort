import React from 'react';
import { Link } from 'react-router-dom';
import { Info } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { POLICY_DOCUMENTS } from '../config/policiesConfig';

export function PolicyPage({ slug }: { slug: string }) {
  const doc =
    POLICY_DOCUMENTS.find((p) => p.slug === slug) || POLICY_DOCUMENTS[0];

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: doc.title, path: doc.path },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 md:py-12">
      <SeoHead
        title={doc.seoTitle}
        description={doc.seoDescription}
        path={doc.path}
        breadcrumbs={breadcrumbs}
      />
      <Breadcrumbs items={breadcrumbs} />

      <div className="flex flex-wrap gap-2 mb-6">
        {POLICY_DOCUMENTS.map((p) => (
          <Link
            key={p.slug}
            to={p.path}
            className={`px-3.5 py-2 rounded-xl text-xs font-medium border transition-colors ${
              p.slug === doc.slug
                ? 'bg-[#173A2B] text-white border-[#173A2B]'
                : 'bg-white text-[#3B4B42] border-[#E2DFD5] hover:bg-[#EFECE3]'
            }`}
          >
            {p.title}
          </Link>
        ))}
      </div>

      <h1 className="text-3xl sm:text-4xl font-serif text-[#18221D]">{doc.title}</h1>

      <div className="mt-5 rounded-2xl border border-[#C6D6CC] bg-[#F2F6F3] p-4 flex items-start gap-3">
        <Info className="w-5 h-5 text-[#1B4D3E] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-xs sm:text-sm text-[#2D3E34] leading-relaxed">
          {doc.confirmationNotice}
        </p>
      </div>

      <div className="mt-8 space-y-6 rounded-2xl bg-white border border-[#E2DFD5] p-6 md:p-8">
        {doc.sections.map((sec) => (
          <section key={sec.heading} className="space-y-2.5">
            <h2 className="text-lg font-serif text-[#18221D]">{sec.heading}</h2>
            {sec.body.map((para, i) => (
              <p key={i} className="text-sm text-[#3B4B42] leading-relaxed">
                {para}
              </p>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}
