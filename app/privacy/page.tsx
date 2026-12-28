export const metadata = { title: "Privacy | Assam Travel Agency" };

export default function Page() {
  return (
    <main className="mx-auto min-h-screen max-w-xl space-y-4 px-4 py-10">
      <h1 className="text-3xl font-bold">Privacy</h1>
      <p>We store your email address for login, the profile details you type, and the trips you request a seat on.</p>
      <p>This is kept in our database provider, Supabase. Other users cannot see your profile or requests. The agency’s administrators can, to arrange trips.</p>
      <p>The site uses cookies to keep you logged in. WhatsApp buttons open WhatsApp, which has its own privacy terms.</p>
      <p>To have your account and data deleted, contact the agency.</p>
    </main>
  );
}
