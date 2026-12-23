import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import usePageMetadata from './usePageMetadata';
import OneGramFooter from './OneGramFooter';

const EFFECTIVE_DATE = 'December 23, 2026';
const PRIVACY_CONTACT = 'aj4ashutoshjha@gmail.com';

const hasEffectiveDate =
  typeof EFFECTIVE_DATE === 'string' && EFFECTIVE_DATE.trim().length > 0;

const hasPrivacyContact =
  typeof PRIVACY_CONTACT === 'string' && PRIVACY_CONTACT.trim().length > 0;

const isEmailContact =
  hasPrivacyContact && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(PRIVACY_CONTACT.trim());

const DATA_PATH = '%LOCALAPPDATA%\\com.ajpacific.onegram\\';

const dataCategories = [
  {
    title: 'Telegram sign-in and basic profile',
    items: [
      {
        label: 'What',
        text: 'Your phone number, verification code, and optional two-step verification password (or a QR code sign-in token), plus basic profile details returned by Telegram: your Telegram ID, first name, username, and phone number.',
      },
      {
        label: 'Why',
        text: 'To sign you into your Telegram account, show who is signed in, and keep each account’s local data separate.',
      },
      {
        label: 'Where stored',
        text: `Verification codes and two-step verification passwords are sent to Telegram and are not saved in the app’s database. Temporary sign-in state is kept while signing in, and your basic profile details are stored inside ${DATA_PATH}.`,
      },
      {
        label: 'Who receives it',
        text: 'Telegram receives your sign-in details directly from your PC. The developer does not receive them.',
      },
      {
        label: 'Protection',
        text: 'Sign-in requests go directly to Telegram over Telegram’s encrypted connection. On your PC, saved profile info is not encrypted by the app and is protected by your Windows account.',
      },
      {
        label: 'How to access or remove',
        text: 'View your profile inside the app. Select Sign out to end your Telegram session and clear saved browser sign-in data, or delete the data folder after quitting the app to remove every local record.',
      },
    ],
  },
  {
    title: 'Files and folder info sent to your Telegram Saved Messages',
    items: [
      {
        label: 'What',
        text: 'Files you upload (files larger than 2,000 MiB are split into sequential parts) and folder/file details such as names, folders, sizes, file types, and trash status.',
      },
      {
        label: 'Why',
        text: 'Your Telegram Saved Messages acts as the storage for your library so your files and folders stay available across sessions.',
      },
      {
        label: 'Where stored',
        text: `In your Telegram account’s Saved Messages on Telegram’s servers. Temporary transfer files may be placed in the app’s temp subfolder under ${DATA_PATH} while an upload or download is running.`,
      },
      {
        label: 'Who receives it',
        text: 'Telegram. If you turn on optional backup to a second Telegram account, copies are also sent to that second account’s Saved Messages.',
      },
      {
        label: 'Protection',
        text: 'Standard Telegram Saved Messages are cloud chats, not end-to-end encrypted Secret Chats. OneGram X does not add end-to-end encryption on top of Telegram.',
      },
      {
        label: 'How to access or remove',
        text: 'View or manage items in OneGram X or directly in Telegram Saved Messages. Moving a file to Trash only marks it trashed; permanently deleting it asks Telegram to delete the file and its folder details from Saved Messages.',
      },
    ],
  },
  {
    title: 'Local session and settings',
    items: [
      {
        label: 'What',
        text: 'Your active Telegram session files, app settings (such as light or dark theme and whether you confirmed a download folder), a random signing key generated for your local app session, and local connection settings. This release uses managed Telegram API credentials built into the app, so you do not need to enter an API ID or API hash.',
      },
      {
        label: 'Why',
        text: 'To keep you signed in between launches, remember your preferences, and protect communication between the app window and its local background helper on your PC.',
      },
      {
        label: 'Where stored',
        text: `On your PC under ${DATA_PATH}.`,
      },
      {
        label: 'Who receives it',
        text: 'Stays on your PC. Only the session messages needed to connect to your account go to Telegram.',
      },
      {
        label: 'Protection',
        text: 'Stored on your PC in unencrypted local files protected by your Windows account (and any full-disk encryption you enable, such as BitLocker). The app does not lock these files with a separate app password. The built-in Telegram API credentials are only lightly obfuscated in the app binary, not hidden from determined inspection.',
      },
      {
        label: 'How to access or remove',
        text: `Open the data folder from the system tray menu (“Open data folder”). Sign out to end your Telegram session, or quit the app and delete ${DATA_PATH} to remove all session and settings files.`,
      },
    ],
  },
  {
    title: 'Local file list and search index',
    items: [
      {
        label: 'What',
        text: 'A local copy of your file and folder list (names, sizes, types, folders, media durations, trash status, and Telegram references), a name-based search index, background task history, sync progress, and backup tracking if you use backup.',
      },
      {
        label: 'Why',
        text: 'So you can browse, sort, search, check duplicates, and manage your library quickly without fetching everything from Telegram every time.',
      },
      {
        label: 'Where stored',
        text: `On your PC in an unencrypted local database under ${DATA_PATH}.`,
      },
      {
        label: 'Who receives it',
        text: 'Stays on your PC. The app does not upload this database.',
      },
      {
        label: 'Protection',
        text: 'Not encrypted by the app. Access depends on your Windows account permissions and any disk encryption you use.',
      },
      {
        label: 'How to access or remove',
        text: `Browse your files inside the app or open the data folder from the system tray. Finished, failed, or cancelled task records are removed automatically after 30 days, expired temporary sign-in records are removed 1 day after expiring, and abandoned temporary sign-in folders are removed after 24 hours (checked on startup and every 6 hours). Everything else stays until you sign out (which clears your file list, folders, tasks, and sync state) or quit the app and delete ${DATA_PATH}.`,
      },
    ],
  },
  {
    title: 'Thumbnails',
    items: [
      {
        label: 'What',
        text: 'Small preview images for photos and videos, a short list noting items without previews, and a temporary in-memory cache while the app is open.',
      },
      {
        label: 'Why',
        text: 'To display previews smoothly without downloading them from Telegram repeatedly.',
      },
      {
        label: 'Where stored',
        text: `On your PC inside ${DATA_PATH} (in the app’s local database, preview cache, and Telegram cache subfolders).`,
      },
      {
        label: 'Who receives it',
        text: 'Stays on your PC.',
      },
      {
        label: 'Protection',
        text: 'Stored unencrypted on your PC and protected by your Windows account.',
      },
      {
        label: 'How to access or remove',
        text: 'While browsing in the file explorer, the app attempts to clear cached thumbnails older than 7 days. You can clear thumbnails anytime from Cache & storage in the sidebar. Signing out also attempts to clear the preview cache.',
      },
    ],
  },
  {
    title: 'Temporary cache',
    items: [
      {
        label: 'What',
        text: 'Temporary files created during uploads and ZIP downloads, Telegram media cache files, and browser-engine disk and graphics caches used by the desktop window.',
      },
      {
        label: 'Why',
        text: 'To handle large uploads, archive downloads, and smooth media previews and rendering.',
      },
      {
        label: 'Where stored',
        text: `On your PC under ${DATA_PATH}.`,
      },
      {
        label: 'Who receives it',
        text: 'Stays on your PC.',
      },
      {
        label: 'Protection',
        text: 'Stored on your PC and protected by your Windows account. Audio and video playback streams locally without asking the window to save those streams long term.',
      },
      {
        label: 'How to access or remove',
        text: 'Incomplete chunked-upload temp files are removed on startup, and leftover temp files older than 24 hours are cleaned up on startup and every hour. Use Cache & storage in the sidebar to clear cached items anytime (clearing Telegram’s media cache keeps files used within the last 1 hour so active transfers are not interrupted).',
      },
    ],
  },
  {
    title: 'Saved download folder preferences',
    items: [
      {
        label: 'What',
        text: 'The default download folder you chose, up to 10 previously chosen default folders, and up to 50 folders chosen for individual downloads.',
      },
      {
        label: 'Why',
        text: 'To remember where to save downloads and make sure “Open” and “Show in folder” only work for folders you explicitly selected.',
      },
      {
        label: 'Where stored',
        text: `Saved in a plain-text preferences file under ${DATA_PATH}. Files you download are saved to your chosen folder (or your Windows Downloads folder by default).`,
      },
      {
        label: 'Who receives it',
        text: 'Stays on your PC.',
      },
      {
        label: 'Protection',
        text: 'Protected by your Windows account. Each download destination is authorized by the desktop app from the folder you select in the Windows folder picker.',
      },
      {
        label: 'How to access or remove',
        text: `Change your download folder in the sidebar, delete the preferences file inside ${DATA_PATH} while the app is closed, or delete saved downloads directly from the folder where you saved them.`,
      },
    ],
  },
  {
    title: 'Diagnostic logs',
    items: [
      {
        label: 'What',
        text: 'Status messages, errors, transfer progress, and technical IDs (such as account IDs, file and folder IDs, and Telegram message IDs).',
      },
      {
        label: 'Why',
        text: 'To help troubleshoot problems using the in-app Logs window or the logs folder.',
      },
      {
        label: 'Where stored',
        text: `On your PC in log folders under ${DATA_PATH}.`,
      },
      {
        label: 'Who receives it',
        text: 'Stays on your PC. Logs are never uploaded automatically; they only leave your device if you choose to share them.',
      },
      {
        label: 'Protection',
        text: 'The app tries to hide sensitive values (such as passwords, verification codes, tokens, and phone numbers in error snippets) when displaying logs in the app. Raw log files on disk may still contain technical identifiers, so review any log file before sharing it.',
      },
      {
        label: 'How to access or remove',
        text: 'Background service logs are capped at 10 MiB per file and keep up to the 5 newest files (pruned on startup and every 6 hours); desktop window logs stay until you clear them. Open, view, or clear logs from the Logs window, clear them in Cache & storage, or delete the log folders after quitting the app.',
      },
    ],
  },
];

const removalOptions = [
  {
    title: 'Signing out',
    text: 'Select Sign out to end your active Telegram session, remove that account’s session files, clear cached browser sign-in data and thumbnails, and erase that account’s file list, folders, tasks, and sync state from the local database. Signing out does not delete files in Telegram Saved Messages, does not automatically unlink or erase a linked backup account, and leaves your basic profile record (used to keep old local sessions signed out), settings, download preferences, and existing logs on your PC.',
  },
  {
    title: 'Removing local data',
    text: `Clearing items in Cache & storage only removes temporary caches, thumbnails, and logs—it keeps your local database, Telegram session, and app profile. To remove all local OneGram X data, quit the app completely from the system tray and delete ${DATA_PATH}. Files you downloaded to your Downloads folder or another chosen folder stay there until you delete them.`,
  },
  {
    title: 'Uninstalling the app',
    text: `The Windows installer in this release uses default uninstall behavior and has no custom step to wipe ${DATA_PATH} or sign you out of Telegram. Uninstalling may leave local data behind and never removes files from Telegram. To clean up completely, sign out (and unlink any backup account if used), quit OneGram, uninstall it from Windows, and then delete ${DATA_PATH}.`,
  },
  {
    title: 'Deleting content in Telegram',
    text: 'Moving an item to Trash in OneGram X only marks it trashed. Permanently deleting it asks Telegram to delete the file and its folder details from your primary Saved Messages (and triggers removal handling if backup is enabled). Deleting messages directly in Telegram removes them from Telegram, though copies already saved to a linked backup account stay there until deleted from that backup account.',
  },
];

const OneGramPrivacyPage = () => {
  usePageMetadata({
    title: 'OneGram X Privacy Policy',
    description:
      'Plain-language privacy policy explaining how the OneGram X Windows desktop app and this portfolio website handle your data.',
    path: '/onegram/privacy',
  });

  return (
    <div className="min-h-screen bg-apple-white text-apple-gray-800 flex flex-col">
      <main className="flex-1 pt-24 pb-20 md:pt-32 md:pb-24">
        <article className="max-w-3xl mx-auto px-6">
          <Link
            to="/onegram"
            className="inline-flex items-center gap-1.5 text-body-sm font-medium link-apple mb-8"
          >
            <Icon name="ArrowLeft" size={16} />
            <span>Back to OneGram X</span>
          </Link>

          <header className="pb-10 border-b border-apple-gray-100">
            <p className="text-caption font-semibold uppercase tracking-wider text-apple-blue mb-3">
              Privacy Policy
            </p>
            <h1 className="text-section-sm md:text-section font-bold text-apple-gray-800 mb-4">
              OneGram X Privacy Policy
            </h1>
            {hasEffectiveDate && (
              <p className="text-body-sm font-medium text-apple-gray-600 mb-4">
                Effective date: {EFFECTIVE_DATE.trim()}
              </p>
            )}
            <p className="text-body-lg text-apple-gray-600 leading-relaxed">
              This policy explains in plain language what data the OneGram X Windows desktop app (installed under the short label{' '}
              <span className="font-medium text-apple-gray-800">OneGram</span>) handles on your PC and with Telegram, and how this website works separately.
            </p>
          </header>

          {/* Summary */}
          <section
            aria-labelledby="summary-heading"
            className="py-10 border-b border-apple-gray-100"
          >
            <h2
              id="summary-heading"
              className="text-subtitle-sm md:text-subtitle font-semibold text-apple-gray-800 mb-4"
            >
              Summary
            </h2>
            <ul className="list-disc pl-5 space-y-2.5 text-body text-apple-gray-600 leading-relaxed">
              <li>
                OneGram X is a Windows file manager that connects your PC directly to Telegram Saved Messages.
              </li>
              <li>
                There is no developer-operated cloud server storing your account, files, or file list.
              </li>
              <li>
                This release build contains no analytics, advertising trackers, or crash-reporting service.
              </li>
              <li>
                Your data lives in two places: on your PC inside{' '}
                <code className="text-body-sm bg-apple-gray-50 border border-apple-gray-100 px-1.5 py-0.5 rounded break-all">
                  {DATA_PATH}
                </code>{' '}
                and in your Telegram account.
              </li>
              <li>
                Optional backup to a second Telegram account is included in the app but stays off until you link an account and start it.
              </li>
              <li>
                You can clear caches inside the app, sign out, delete files in Telegram, and remove remaining local data by deleting the app’s data folder after quitting.
              </li>
            </ul>
          </section>

          {/* Information the app handles */}
          <section
            aria-labelledby="data-heading"
            className="py-10 border-b border-apple-gray-100"
          >
            <h2
              id="data-heading"
              className="text-subtitle-sm md:text-subtitle font-semibold text-apple-gray-800 mb-3"
            >
              Information the app handles
            </h2>
            <p className="text-body text-apple-gray-600 leading-relaxed mb-8">
              Local files created by OneGram X are stored inside{' '}
              <code className="text-body-sm bg-apple-gray-50 border border-apple-gray-100 px-1.5 py-0.5 rounded break-all">
                {DATA_PATH}
              </code>
              . Data without a stated automatic cleanup period stays until you remove it.
            </p>
            <div className="space-y-6">
              {dataCategories.map((category) => (
                <section
                  key={category.title}
                  className="bg-apple-gray-50 border border-apple-gray-100 rounded-apple p-5 sm:p-6"
                >
                  <h3 className="text-body-lg font-semibold text-apple-gray-800 mb-4">
                    {category.title}
                  </h3>
                  <dl className="space-y-3">
                    {category.items.map((item) => (
                      <div
                        key={item.label}
                        className="grid sm:grid-cols-[170px_1fr] gap-1 sm:gap-4"
                      >
                        <dt className="text-body-sm font-semibold text-apple-gray-700">
                          {item.label}
                        </dt>
                        <dd className="text-body-sm text-apple-gray-600 leading-relaxed break-words">
                          {item.text}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </section>
              ))}
            </div>
          </section>

          {/* Optional backup */}
          <section
            aria-labelledby="backup-heading"
            className="py-10 border-b border-apple-gray-100 space-y-4"
          >
            <h2
              id="backup-heading"
              className="text-subtitle-sm md:text-subtitle font-semibold text-apple-gray-800"
            >
              Optional backup to a second Telegram account
            </h2>
            <p className="text-body text-apple-gray-600 leading-relaxed">
              This release includes an optional <span className="font-medium text-apple-gray-800">Backup</span> feature in the sidebar. It is off by default. Nothing is sent to another account unless you open <span className="font-medium text-apple-gray-800">Backup</span>, sign into a second Telegram account, and select <span className="font-medium text-apple-gray-800">Start backup</span>. A newly linked backup account starts paused.
            </p>
            <p className="text-body text-apple-gray-600 leading-relaxed">
              Once started, OneGram X copies your files and folder details from your main account’s Saved Messages to the backup account’s Saved Messages by sending them through a Telegram chat between your two accounts, then deletes those temporary relay messages from the chat. The backup account’s sign-in session, basic profile details, and backup progress stay locally inside{' '}
              <code className="text-body-sm bg-apple-gray-50 border border-apple-gray-100 px-1.5 py-0.5 rounded break-all">
                {DATA_PATH}
              </code>
              .
            </p>
            <ul className="list-disc pl-5 space-y-2 text-body-sm text-apple-gray-600 leading-relaxed">
              <li>
                <span className="font-medium text-apple-gray-800">Pause / Resume:</span> Stops or resumes copying files to the backup account.
              </li>
              <li>
                <span className="font-medium text-apple-gray-800">Rebuild backup index:</span> Scans the backup account’s Saved Messages to refresh local backup tracking.
              </li>
              <li>
                <span className="font-medium text-apple-gray-800">Unlink:</span> Stops backing up and signs out the backup account from the app, while leaving any already-copied files in the backup account’s Saved Messages.
              </li>
              <li>
                <span className="font-medium text-apple-gray-800">Delete backup files:</span> After you type <code className="text-caption bg-apple-gray-50 border border-apple-gray-100 px-1.5 py-0.5 rounded">delete backup</code> to confirm, permanently deletes OneGram file copies from the backup account’s Saved Messages without affecting your main account.
              </li>
            </ul>
          </section>

          {/* File sharing */}
          <section
            aria-labelledby="sharing-heading"
            className="py-10 border-b border-apple-gray-100 space-y-3"
          >
            <h2
              id="sharing-heading"
              className="text-subtitle-sm md:text-subtitle font-semibold text-apple-gray-800"
            >
              File sharing
            </h2>
            <p className="text-body text-apple-gray-600 leading-relaxed">
              This release does not include public links, invite links, or file sharing with other users.
            </p>
          </section>

          {/* Signing out, local data, uninstalling, Telegram deletion */}
          <section
            aria-labelledby="removal-heading"
            className="py-10 border-b border-apple-gray-100"
          >
            <h2
              id="removal-heading"
              className="text-subtitle-sm md:text-subtitle font-semibold text-apple-gray-800 mb-6"
            >
              Signing out, removing local data, uninstalling, and deleting in Telegram
            </h2>
            <div className="space-y-4">
              {removalOptions.map((item) => (
                <section
                  key={item.title}
                  className="bg-white border border-apple-gray-100 rounded-apple p-5"
                >
                  <h3 className="text-body font-semibold text-apple-gray-800 mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-body-sm text-apple-gray-600 leading-relaxed break-words">
                    {item.text}
                  </p>
                </section>
              ))}
            </div>
          </section>

          {/* Telegram third party */}
          <section
            aria-labelledby="telegram-heading"
            className="py-10 border-b border-apple-gray-100 space-y-3"
          >
            <h2
              id="telegram-heading"
              className="text-subtitle-sm md:text-subtitle font-semibold text-apple-gray-800"
            >
              Telegram as a third party
            </h2>
            <p className="text-body text-apple-gray-600 leading-relaxed">
              Because OneGram X sends sign-in details, files, folder details, and optional backup copies directly to Telegram, Telegram handles that data under its own policies. You can read{' '}
              <a
                href="https://telegram.org/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium link-apple inline-flex items-center gap-1"
              >
                <span>Telegram’s Privacy Policy</span>
                <Icon name="ExternalLink" size={14} />
              </a>{' '}
              as a third-party reference. It does not replace this OneGram X Privacy Policy.
            </p>
          </section>

          {/* This website */}
          <section
            aria-labelledby="website-heading"
            className="py-10 border-b border-apple-gray-100 space-y-4"
          >
            <h2
              id="website-heading"
              className="text-subtitle-sm md:text-subtitle font-semibold text-apple-gray-800"
            >
              This website
            </h2>
            <p className="text-body text-apple-gray-600 leading-relaxed">
              This section applies only to this portfolio website, not the Windows desktop app. Visiting these pages does not run OneGram X or connect to Telegram.
            </p>
            <ul className="list-disc pl-5 space-y-2 text-body-sm text-apple-gray-600 leading-relaxed">
              <li>
                <span className="font-medium text-apple-gray-800">No tracking or forms:</span> This site includes no analytics scripts, ads, embedded frames, or web forms, and its code does not set cookies.
              </li>
              <li>
                <span className="font-medium text-apple-gray-800">Google Fonts:</span> The site’s bundled stylesheet imports <span className="font-medium text-apple-gray-800">Inter</span> and <span className="font-medium text-apple-gray-800">Noto Serif Devanagari</span> from Google Fonts, so these font stylesheets load on OneGram X pages as well. When your browser requests fonts from Google, Google receives standard request information (such as your IP address and browser details) under its own privacy policy.
              </li>
              <li>
                <span className="font-medium text-apple-gray-800">Hosting logs:</span> Vercel hosting may keep standard request logs (such as IP address, timestamp, requested path, and browser details) for security and operations.
              </li>
              <li>
                <span className="font-medium text-apple-gray-800">External and email links:</span> Selecting external links (such as Telegram’s privacy policy) or email links opens other websites or your email app under their own privacy policies.
              </li>
            </ul>
          </section>

          {/* Changes */}
          <section
            aria-labelledby="changes-heading"
            className={
              hasPrivacyContact
                ? 'py-10 border-b border-apple-gray-100 space-y-3'
                : 'pt-10 space-y-6'
            }
          >
            <div className="space-y-3">
              <h2
                id="changes-heading"
                className="text-subtitle-sm font-semibold text-apple-gray-800"
              >
                Changes to this policy
              </h2>
              <p className="text-body text-apple-gray-600 leading-relaxed">
                If a future release of OneGram X changes how it handles data, this policy will be updated on this page to match that release.
              </p>
            </div>
            {!hasPrivacyContact && (
              <div className="pt-2">
                <Link
                  to="/onegram"
                  className="inline-flex items-center gap-1.5 text-body-sm font-medium link-apple"
                >
                  <Icon name="ArrowLeft" size={16} />
                  <span>Back to OneGram X</span>
                </Link>
              </div>
            )}
          </section>

          {/* Contact (rendered only when PRIVACY_CONTACT is set) */}
          {hasPrivacyContact && (
            <section aria-labelledby="contact-heading" className="pt-10 space-y-6">
              <div className="space-y-3">
                <h2
                  id="contact-heading"
                  className="text-subtitle-sm font-semibold text-apple-gray-800"
                >
                  Contact
                </h2>
                <p className="text-body text-apple-gray-600 leading-relaxed">
                  For privacy questions about OneGram X, contact{' '}
                  {isEmailContact ? (
                    <a
                      href={`mailto:${PRIVACY_CONTACT.trim()}`}
                      className="font-medium link-apple break-all"
                    >
                      {PRIVACY_CONTACT.trim()}
                    </a>
                  ) : (
                    <span className="font-medium text-apple-gray-800 break-words">
                      {PRIVACY_CONTACT.trim()}
                    </span>
                  )}
                  .
                </p>
              </div>
              <div className="pt-2">
                <Link
                  to="/onegram"
                  className="inline-flex items-center gap-1.5 text-body-sm font-medium link-apple"
                >
                  <Icon name="ArrowLeft" size={16} />
                  <span>Back to OneGram X</span>
                </Link>
              </div>
            </section>
          )}
        </article>
      </main>

      <OneGramFooter current="privacy" />
    </div>
  );
};

export default OneGramPrivacyPage;
