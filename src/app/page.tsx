import Hero from "@/components/Hero";
import Services from "@/components/Services";
import BookingForm from "@/components/BookingForm";
import LocationMap from "@/components/LocationMap";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050510] text-white overflow-hidden">
      <Hero />
      <Services />
      <BookingForm />
      <LocationMap />

      <footer className="py-8 text-center border-t border-gray-800 text-gray-500 text-sm">
        <p>&copy; 2026 Agami GenX. All rights reserved.</p>
        <p className="mt-2 text-xs">Transforming the present, driving the future.</p>
      </footer>
    </main>
  );
}
