import { About } from "@/components/About";
import { DoctorGrid } from "@/components/DoctorGrid";
import { EmergencyFAB } from "@/components/EmergencyFAB";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { HospitalMap } from "@/components/HospitalMap";
import { Navbar } from "@/components/Navbar";
import { QueueBoard } from "@/components/QueueBoard";
import { SymptomChecker } from "@/components/SymptomChecker";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <QueueBoard />
        <DoctorGrid />
        <SymptomChecker />
        <HospitalMap />
      </main>
      <Footer />
      <EmergencyFAB />
    </div>
  );
}
