export type DoctorStatus = "available" | "busy";

export type Doctor = {
  id: string;
  name: string;
  specialty: string;
  status: DoctorStatus;
  image: string;
};

export const doctors: Doctor[] = [
  {
    id: "1",
    name: "Dr. Ləman Həsənova",
    specialty: "Kardiologiya",
    status: "available",
    image:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=640&q=80",
  },
  {
    id: "2",
    name: "Dr. Rəşad Məmmədov",
    specialty: "Neurocərrahiyyə",
    status: "busy",
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=640&q=80",
  },
  {
    id: "3",
    name: "Dr. Nərgiz Əliyeva",
    specialty: "Pediatriya",
    status: "available",
    image:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=640&q=80",
  },
  {
    id: "4",
    name: "Dr. Elçin Quliyev",
    specialty: "Ortopediya & Travmatologiya",
    status: "available",
    image:
      "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=640&q=80",
  },
];
