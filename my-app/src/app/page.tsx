import Image from 'next/image';
import StatusLabel, { Status } from './components/status-label';
import { headers } from 'next/headers';
import AddCompanyButton from './components/add-company-button';
import MagicButton from './components/magic-button';

export default function Home() {
  const headersList = headers();

  // Виводимо всі заголовки у вигляді пар [ключ, значення]
  for (const [key, value] of headersList.entries()) {
    console.log(`${key}: ${value}`);
  }
  return (
    <main>
      <h1 className="text-xl">Home page</h1>
      <AddCompanyButton />
      <MagicButton />
    </main>
  );
}
