export const featureGroups = [
  {
    title: 'Organize',
    items: [
      'Nested folders with clickable breadcrumbs',
      'Smart views: Photos, Videos, Documents, Music, Archives, Others',
      'Rename, move, and view file details',
      'Trash with restore and Empty Trash',
      'Grid or list view, with 6 sort options (name, date, size)',
    ],
  },
  {
    title: 'Upload',
    items: [
      'Upload files, whole folders, or drag and drop anywhere in the window',
      'Large files are split automatically into parts, up to about 39 GiB per file',
      'Interrupted large uploads can resume after a restart (within 48 hours)',
      'Choose Skip, Replace, or Keep both when a name already exists',
    ],
  },
  {
    title: 'Download',
    items: [
      'Download single files, or multiple files and folders as a ZIP',
      'Choose your download folder from the sidebar',
      'Open a finished download or show it in its folder',
      'Live progress with cancel',
    ],
  },
  {
    title: 'Search',
    items: [
      'Instant search across file and folder names',
      'Search within the current view, folder, or Trash',
      'Sync keeps your library up to date with Saved Messages',
    ],
  },
  {
    title: 'Preview',
    items: [
      'Stream videos and audio with seeking, without downloading first',
      'Photo viewer with zoom (up to 500%), pinch, and pan',
      'Built-in PDF viewer with search, zoom, and print',
      'Move between items with arrow keys; full-screen with F',
    ],
  },
  {
    title: 'Work in bulk',
    items: [
      'Select many items with checkboxes or by dragging a box',
      'Select all matching items, even across pages',
      'Move, delete, restore, or download as ZIP in one go, with progress and cancel',
    ],
  },
  {
    title: 'Optional backup (off by default)',
    items: [
      'Link a second Telegram account and mirror your files to its Saved Messages',
      'Pause, resume, and retry failed items',
      'Files deleted from your main account are held in the backup until you restore or delete them',
    ],
  },
  {
    title: 'Desktop app',
    items: [
      'Sign in with phone number and code (plus 2-step password if enabled) or a QR code',
      'System tray icon with quick access to Show, logs, and data folder; opening it again focuses the existing window (closing the window quits the app)',
      'Cache & storage manager to clear thumbnails, temp files, and logs',
      'Built-in logs viewer for troubleshooting',
      'Light and dark themes',
    ],
  },
];

export const howToSteps = [
  {
    number: '1',
    text: 'Install OneGram and open it.',
  },
  {
    number: '2',
    text: 'Sign in with your Telegram account (phone and code, or QR code).',
  },
  {
    number: '3',
    text: 'Upload files or folders — they’re saved to your Telegram Saved Messages.',
  },
  {
    number: '4',
    text: 'Organize, search, preview, and download them from the app.',
  },
];

export const goodToKnowItems = [
  'Supported for preview: common photo formats, MP4/WebM/MOV/MKV video, MP3/M4A/AAC/OGG/Opus/FLAC/WAV audio, and PDF. Some formats or codecs (e.g., AVI, WMV, HEVC without a system extension) can’t be played in the app but can still be downloaded.',
  'Photo and PDF previews are limited to 100 MiB per file.',
  'Files are stored in your Telegram account and remain subject to Telegram’s limits and terms.',
  'Uninstalling doesn’t delete your files from Telegram.',
];

export const requirements = [
  {
    label: 'Operating system',
    value: '64-bit Windows PC (x64)',
  },
  {
    label: 'Runtime',
    value: 'Microsoft Edge WebView2',
  },
  {
    label: 'Account',
    value: 'Telegram account required',
  },
];
