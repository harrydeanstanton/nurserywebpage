import { FileText, Download } from 'lucide-react';

// Every PDF placed in src/assets/do-pobrania is listed here automatically.
// The file name (without .pdf) is the title shown on the page.
const pdfFiles = import.meta.glob<string>('../../assets/do-pobrania/*.{pdf,PDF}', {
  eager: true,
  query: '?url',
  import: 'default',
});

const documents = Object.entries(pdfFiles)
  .map(([path, url]) => {
    const fileName = path.split('/').pop()!;
    return { fileName, title: fileName.replace(/\.pdf$/i, ''), url };
  })
  .sort((a, b) => a.title.localeCompare(b.title, 'pl'));

export function Downloads() {
  return (
    <section id="do-pobrania" className="py-16 bg-gradient-to-b from-white to-blue-50">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl text-center mb-12 text-gray-800">
            Do pobrania
          </h2>
          {documents.length === 0 ? (
            <p className="text-center text-gray-600">Dokumenty pojawią się wkrótce.</p>
          ) : (
            <ul className="space-y-4">
              {documents.map((doc) => (
                <li key={doc.fileName}>
                  <a
                    href={doc.url}
                    download={doc.fileName}
                    className="flex items-center gap-4 bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
                  >
                    <FileText className="w-8 h-8 text-green-600 flex-shrink-0" />
                    <span className="flex-1 min-w-0 break-words text-gray-800">{doc.title}</span>
                    <Download className="w-5 h-5 text-gray-500 flex-shrink-0" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
