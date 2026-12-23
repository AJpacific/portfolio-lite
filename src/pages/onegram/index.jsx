import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import usePageMetadata from './usePageMetadata';
import OneGramFooter from './OneGramFooter';
import { featureGroups, howToSteps, goodToKnowItems, requirements } from './features';

const STORE_URL = '';
const SUPPORT_EMAIL = '';
const IS_FREE = false;

const hasValidStoreUrl =
  typeof STORE_URL === 'string' &&
  /^https:\/\/apps\.microsoft\.com\//.test(STORE_URL.trim());

const hasSupportEmail =
  typeof SUPPORT_EMAIL === 'string' && SUPPORT_EMAIL.trim().length > 0;

const visibleGoodToKnowItems = goodToKnowItems.filter(
  (item) => !item.includes('subject to Telegram')
);

const heroHighlights = [
  {
    icon: 'Cloud',
    title: 'Free, unlimited storage from Telegram',
    description:
      "Telegram offers unlimited cloud storage at no cost, so you aren't limited by your PC's disk space. Each file can be up to about 39 GiB.",
  },
  {
    icon: 'UserCheck',
    title: 'Saved in your own Telegram account',
    description:
      "Everything you upload is saved in your Telegram Saved Messages. OneGram X has no servers of its own and doesn't send your files anywhere else.",
  },
  {
    icon: 'FolderOpen',
    title: 'Easy to find and use',
    description:
      'Put files in folders, search by name, and open photos, videos, music, and PDFs right in the app.',
  },
];

const OneGramPage = () => {
  usePageMetadata({
    title: 'OneGram X — Windows file manager for Telegram Saved Messages',
    description:
      'OneGram X is a Windows file manager for Telegram Saved Messages. Organize folders, search locally, and preview media.',
    path: '/onegram',
  });

  return (
    <div className="min-h-screen bg-apple-white text-apple-gray-800 flex flex-col">
      <main className="flex-1 pt-24 pb-20 md:pt-32 md:pb-24">
        <div className="max-w-apple mx-auto px-6">
          {/* 1. Hero */}
          <section
            aria-labelledby="onegram-heading"
            className="pb-14 md:pb-16 border-b border-apple-gray-100"
          >
            <p className="text-caption font-semibold uppercase tracking-wider text-apple-blue mb-3">
              {IS_FREE ? 'Free · Windows desktop app' : 'Windows desktop app'}
            </p>
            <h1
              id="onegram-heading"
              className="text-section-sm md:text-section font-bold text-apple-gray-800 mb-5"
            >
              OneGram X
            </h1>
            <p className="text-body-xl md:text-subtitle-sm font-semibold text-apple-gray-800 max-w-2xl mb-4">
              Unlimited cloud storage for your files, using your own Telegram account.
            </p>
            <p className="text-body-lg text-apple-gray-600 max-w-2xl leading-relaxed mb-8">
              OneGram X turns Telegram into a simple cloud drive on your Windows PC. Sign in with your Telegram account, then upload, organize, preview, and download your files, just like a regular file manager.
            </p>
            <ul className="list-none pl-0 bg-apple-gray-50 border border-apple-gray-100 rounded-apple p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
              {heroHighlights.map((item) => (
                <li key={item.title} className="flex flex-col gap-2 min-w-0">
                  <div className="flex items-center gap-2.5">
                    <Icon name={item.icon} size={20} className="text-apple-blue shrink-0" />
                    <span className="text-body font-semibold text-apple-gray-800">
                      {item.title}
                    </span>
                  </div>
                  <p className="text-body-sm text-apple-gray-600 leading-relaxed break-words">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center gap-4">
              {hasValidStoreUrl && (
                <a
                  href={STORE_URL.trim()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-apple btn-apple-primary text-body-sm px-6 py-3 gap-2"
                >
                  <Icon name="Download" size={16} />
                  <span>Get it from Microsoft Store</span>
                </a>
              )}
              <Link
                to="/onegram/privacy"
                className={
                  hasValidStoreUrl
                    ? 'inline-flex items-center gap-2 text-body-sm font-medium link-apple py-2'
                    : 'btn-apple btn-apple-primary text-body-sm px-6 py-3 gap-2'
                }
              >
                <Icon name="Shield" size={16} />
                <span>Privacy policy</span>
              </Link>
            </div>
            <p className="text-caption text-apple-gray-500 mt-5">
              Installed on Windows as OneGram.
            </p>
            <p className="text-caption text-apple-gray-500 mt-1">
              Built on the Telegram API.
            </p>
          </section>

          {/* 2. Features */}
          <section
            aria-labelledby="features-heading"
            className="py-14 md:py-16 border-b border-apple-gray-100"
          >
            <h2
              id="features-heading"
              className="text-subtitle-sm md:text-subtitle font-semibold text-apple-gray-800 mb-8"
            >
              Features
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {featureGroups.map((group) => (
                <section
                  key={group.title}
                  className="bg-apple-gray-50 border border-apple-gray-100 rounded-apple p-6"
                >
                  <h3 className="text-body font-semibold text-apple-gray-800 mb-3">
                    {group.title}
                  </h3>
                  <ul className="list-disc pl-5 space-y-2 text-body-sm text-apple-gray-600 leading-relaxed">
                    {group.items.map((item) => (
                      <li key={item} className="break-words">
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </section>

          {/* 4. How to use it */}
          <section
            aria-labelledby="how-to-use-heading"
            className="py-14 md:py-16 border-b border-apple-gray-100"
          >
            <h2
              id="how-to-use-heading"
              className="text-subtitle-sm md:text-subtitle font-semibold text-apple-gray-800 mb-8"
            >
              How to use it
            </h2>
            <ol className="list-none pl-0 space-y-4">
              {howToSteps.map((step) => (
                <li
                  key={step.number}
                  className="flex items-start gap-4 bg-apple-gray-50 border border-apple-gray-100 rounded-apple p-5"
                >
                  <span
                    aria-hidden="true"
                    className="w-7 h-7 shrink-0 rounded-full bg-white border border-apple-gray-200 text-body-sm font-semibold text-apple-gray-800 flex items-center justify-center"
                  >
                    {step.number}
                  </span>
                  <p className="text-body-sm text-apple-gray-700 leading-relaxed pt-0.5 break-words">
                    {step.text}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          {/* 5. Good to know */}
          <section
            aria-labelledby="good-to-know-heading"
            className="py-14 md:py-16 border-b border-apple-gray-100"
          >
            <h2
              id="good-to-know-heading"
              className="text-subtitle-sm md:text-subtitle font-semibold text-apple-gray-800 mb-6"
            >
              Good to know
            </h2>
            <ul className="list-disc pl-5 space-y-2.5 text-body-sm text-apple-gray-600 leading-relaxed max-w-2xl">
              {visibleGoodToKnowItems.map((item) => (
                <li key={item} className="break-words">
                  {item}
                </li>
              ))}
            </ul>
          </section>

          {/* 6. Requirements */}
          <section aria-labelledby="requirements-heading" className="pt-14 md:pt-16">
            <h2
              id="requirements-heading"
              className="text-subtitle-sm md:text-subtitle font-semibold text-apple-gray-800 mb-6"
            >
              Requirements
            </h2>
            <dl className="grid sm:grid-cols-3 gap-6 bg-apple-gray-50 border border-apple-gray-100 rounded-apple p-6 md:p-8">
              {requirements.map((item) => (
                <div key={item.label}>
                  <dt className="text-caption font-semibold uppercase tracking-wider text-apple-gray-500 mb-1.5">
                    {item.label}
                  </dt>
                  <dd className="text-body-sm font-medium text-apple-gray-800 leading-relaxed">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 space-y-3 text-body-sm text-apple-gray-600 leading-relaxed">
              <p>
                Your files are stored in your Telegram Saved Messages and remain subject to Telegram&apos;s own limits and terms.
              </p>
              {hasSupportEmail && (
                <p>
                  Support:{' '}
                  <a
                    href={`mailto:${SUPPORT_EMAIL.trim()}`}
                    className="font-medium link-apple"
                  >
                    Contact support
                  </a>
                </p>
              )}
            </div>
          </section>
        </div>
      </main>

      <OneGramFooter current="product" />
    </div>
  );
};

export default OneGramPage;
