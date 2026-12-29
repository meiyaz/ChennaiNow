export const metadata = { title: 'Our vision' };

export default function OurVisionPage() {
  return (
    <div className="wrap max-w-3xl py-12">
      <h1>Our vision</h1>
      <p className="mt-4 text-lg">Useful facts about Chennai should be quick to find, honest about where they come from, and free to read.</p>
      <ul className="mt-8 space-y-6">
        {[
          ['Say what a number is', 'An estimate is called an estimate. A shop rate has the shop’s name and date on it.'],
          ['Send people to the source', 'For jobs, licences and exams, the official site comes first. No agent links.'],
          ['Work on any phone', 'Pages should open fast on a slow connection and be easy to read outdoors.'],
          ['More Tamil', 'The aim is for every page to be available in Tamil as well as English.'],
        ].map(([title, text]) => (
          <li key={title} className="border-l-4 border-plate pl-4"><h2 className="text-xl sm:text-2xl">{title}</h2><p className="mt-1">{text}</p></li>
        ))}
      </ul>
    </div>
  );
}
