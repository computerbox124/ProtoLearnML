import { redirect } from 'next/navigation';

export default function Home() {
  // Redirect to first chapter and lesson
  redirect('/linear-algebra/vectors');
}
