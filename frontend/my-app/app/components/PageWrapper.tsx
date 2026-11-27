// Reużywalny kontener strony (SRP - spójny layout na każdej podstronie)
interface PageWrapperProps {
  children: React.ReactNode;
}

export default function PageWrapper({ children }: PageWrapperProps) {
  return (
    <div className="flex flex-col flex-1 font-sans min-h-screen bg-[var(--background)]">
      <main className="flex flex-1 w-full max-w-5xl mx-auto flex-col gap-16 py-20 px-8">
        {children}
      </main>
    </div>
  );
}
