import { forwardRef, useContext } from 'react';
import { FaDownload, FaTimes } from 'react-icons/fa';
import { LanguageContext } from '../context/LanguageContext';

const labels = {
  en: { title: 'Choose your CV language', close: 'Close' },
  tr: { title: 'CV dilini seçin', close: 'Kapat' },
  de: { title: 'Sprache des Lebenslaufs auswählen', close: 'Schließen' },
};

const resumes = [
  { language: 'tr', label: 'Türkçe CV', file: 'Bora_Aydin_CV_TR.pdf' },
  { language: 'en', label: 'English CV', file: 'Bora_Aydin_CV_EN.pdf' },
];

const ResumeDialog = forwardRef(function ResumeDialog(_, ref) {
  const { language } = useContext(LanguageContext);
  const t = labels[language] || labels.en;

  return (
    <dialog
      id="resume-dialog"
      ref={ref}
      aria-labelledby="resume-dialog-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      className="m-auto w-[calc(100%_-_2rem)] max-w-sm rounded-2xl border border-gray-200 bg-white p-0 text-gray-950 shadow-2xl backdrop:bg-gray-950/60 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
    >
      <div className="p-6 sm:p-8">
        <div className="mb-6 flex items-center justify-between gap-4">
          <h2 id="resume-dialog-title" className="text-xl font-bold tracking-tight">{t.title}</h2>
          <button
            type="button"
            aria-label={t.close}
            onClick={() => ref.current.close()}
            className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            <FaTimes aria-hidden="true" />
          </button>
        </div>
        <div className="grid gap-3">
          {resumes.map((resume) => (
            <a
              key={resume.language}
              lang={resume.language}
              href={`/${resume.file}`}
              download={resume.file}
              onClick={() => ref.current.close()}
              className="flex items-center justify-between rounded-xl border border-gray-200 px-4 py-4 font-semibold text-gray-900 transition-colors hover:border-blue-500 hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 dark:border-gray-700 dark:text-white dark:hover:border-blue-500 dark:hover:bg-blue-950/50"
            >
              {resume.label}
              <FaDownload aria-hidden="true" className="text-blue-700 dark:text-blue-300" />
            </a>
          ))}
        </div>
      </div>
    </dialog>
  );
});

export default ResumeDialog;
