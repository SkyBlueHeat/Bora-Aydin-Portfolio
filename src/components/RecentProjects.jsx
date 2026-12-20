import { useContext } from 'react';
import { FaExternalLinkAlt } from 'react-icons/fa';
import { LanguageContext } from '../context/LanguageContext';
import { recentProjects } from '../data/recentProjects';

const labels = {
  en: { title: 'Recent engineering work', details: 'Engineering case study', architecture: 'Engineering decisions', validation: 'Testing & validation', limitation: 'Current scope', live: 'Visit live platform', quality: 'Software quality & test automation', risks: ['Case transition rules and external-service isolation', 'Idempotency and evidence-chain integrity', 'Shared content ingestion and native Android integration'] },
  tr: { title: 'Güncel mühendislik çalışmaları', details: 'Teknik vaka analizi', architecture: 'Mühendislik kararları', validation: 'Test ve doğrulama', limitation: 'Mevcut kapsam', live: 'Canlı platforma git', quality: 'Yazılım kalitesi ve test otomasyonu', risks: ['Vaka geçiş kuralları ve harici servis izolasyonu', 'Idempotency ve kanıt zinciri bütünlüğü', 'Paylaşılan içeriklerin alınması ve native Android entegrasyonu'] },
  de: { title: 'Aktuelle Engineering-Projekte', details: 'Technische Fallstudie', architecture: 'Technische Entscheidungen', validation: 'Tests und Validierung', limitation: 'Aktueller Umfang', live: 'Live-Plattform besuchen', quality: 'Softwarequalität und Testautomatisierung', risks: ['Zustandsregeln und Isolation externer Dienste', 'Idempotenz und Integrität der Beweiskette', 'Inhaltserfassung und native Android-Integration'] },
};

const qualityExamples = [
  { id: 'recallreach', name: 'RecallReach', tools: 'Vitest · Mock services' },
  { id: 'agent-evidence', name: 'Agent Evidence', tools: 'pytest · PostgreSQL · SHA-256' },
  { id: 'mioria', name: 'MIORIA', tools: 'Android SDK · Emulator' },
];

export default function RecentProjects() {
  const { language } = useContext(LanguageContext);
  const t = labels[language] || labels.en;

  return (
    <div id="recent-projects" className="mb-16 scroll-mt-28 lg:mb-24">
      <h3 className="mb-6 text-2xl font-black tracking-tight text-gray-950 dark:text-white sm:text-3xl">{t.title}</h3>
      <div className="grid items-start gap-5 md:grid-cols-2">
        {recentProjects.map((project) => {
          const content = project[language] || project.en;

          return (
            <article key={project.id} id={project.id} className="scroll-mt-28 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-gray-900 sm:p-8">
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-300">{content.status}</p>
              <h4 className="text-2xl font-black tracking-tight text-gray-950 dark:text-white">{project.name}</h4>
              <p className="mt-3 leading-relaxed text-gray-700 dark:text-gray-300">{content.summary}</p>
              <p className="mt-4 text-sm font-semibold text-gray-600 dark:text-gray-400">{project.stack.join(' · ')}</p>
              <details className="mt-5 border-t border-gray-200 pt-4 dark:border-white/10">
                <summary className="cursor-pointer rounded font-bold text-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 dark:text-blue-300">{t.details}</summary>
                <dl className="mt-4 space-y-4 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                  {[['architecture', content.architecture], ['validation', content.validation], ['limitation', content.limitation]].map(([key, value]) => (
                    <div key={key}>
                      <dt className="mb-1 font-bold text-gray-950 dark:text-white">{t[key]}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </details>
              {project.live && (
                <a href={project.live} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 font-semibold text-blue-800 hover:underline dark:text-blue-300">
                  {t.live} <FaExternalLinkAlt size={13} aria-hidden="true" />
                </a>
              )}
            </article>
          );
        })}
      </div>
      <section id="quality" className="mt-8 scroll-mt-28 rounded-2xl border border-blue-100 bg-blue-50/70 p-6 dark:border-blue-500/15 dark:bg-blue-950/30 sm:p-8">
        <h4 className="text-xl font-bold tracking-tight text-gray-950 dark:text-white">{t.quality}</h4>
        <div className="mt-4 grid gap-5 md:grid-cols-3">
          {qualityExamples.map((example, index) => (
            <div key={example.id}>
              <a href={`#${example.id}`} className="font-bold text-blue-800 underline-offset-4 hover:underline dark:text-blue-300">{example.name}</a>
              <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">{t.risks[index]}</p>
              <p className="mt-2 text-xs font-semibold text-gray-600 dark:text-gray-400">{example.tools}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
