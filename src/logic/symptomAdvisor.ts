/**
 * AI semptom məsləhətçisi — açar sözlərə əsaslanan simulyasiya (backend yoxdur).
 */

export type DoctorHint = {
  specialty: string;
  icon: string;
  reason: string;
  urgency: "low" | "medium" | "high";
};

const RULES: { keys: string[]; result: DoctorHint }[] = [
  {
    keys: ["ürək", "sinə", "təzyiq", "nəfəs", "qalp", "aritmi"],
    result: {
      specialty: "Kardiologiya",
      icon: "HeartPulse",
      reason: "Sinə ağrısı və ürək-damar əlamətləri kardioloq qiymətləndirməsi tələb edir.",
      urgency: "high",
    },
  },
  {
    keys: ["baş", "miqren", "başağrısı", "baş ağrısı", "vertiqo", "başgicəllənmə"],
    result: {
      specialty: "Nevrologiya",
      icon: "Brain",
      reason: "Baş-beyin və sinir sistemi şikayətləri nevroloji müayinə üçün uyğundur.",
      urgency: "medium",
    },
  },
  {
    keys: ["qarın", "mədə", "qastrit", "həzm", "qida", "isal"],
    result: {
      specialty: "Qastroenterologiya",
      icon: "Stethoscope",
      reason: "Həzm traktı simptomları qastroenteroloq tərəfindən qiymətləndirilməlidir.",
      urgency: "medium",
    },
  },
  {
    keys: ["öskürək", "nəfəs darlığı", "soyuqdəymə", "qrip", "bronxit", "pnevmoni"],
    result: {
      specialty: "Pulmonologiya / Terapiya",
      icon: "Wind",
      reason: "Tənəffüs yolu şikayətləri terapevt və ya pulmonoloq baxışına uyğundur.",
      urgency: "medium",
    },
  },
  {
    keys: ["uşaq", "körpə", "pediatr", "temperatur uşaq"],
    result: {
      specialty: "Pediatriya",
      icon: "Baby",
      reason: "Uşaq yaş qrupu üçün pediatr müayinəsi tövsiyə olunur.",
      urgency: "medium",
    },
  },
  {
    keys: ["sınıq", "zədə", "travma", "düşmə", "əməliyyat"],
    result: {
      specialty: "Travmatologiya / Cərrahiyyə",
      icon: "Bone",
      reason: "Travma və hərəkət aparatı zədələri cərrah-travmatoloq sahəsinə aiddir.",
      urgency: "high",
    },
  },
  {
    keys: ["dəri", "qaşınma", "səpgi", "allerji"],
    result: {
      specialty: "Dermatologiya",
      icon: "Sparkles",
      reason: "Dəri və allergik əlamətlər dermatoloq tərəfindən qiymətləndirilməlidir.",
      urgency: "low",
    },
  },
];

const DEFAULT_HINT: DoctorHint = {
  specialty: "Ümumi Terapiya",
  icon: "Activity",
  reason:
    "Ümumi simptomlar üçün ilk mərhələdə terapevt müayinəsi və lazım olduqda ixtisas istiqamətləndirməsi tövsiyə olunur.",
  urgency: "low",
};

function normalize(text: string): string {
  return text.trim().toLowerCase();
}

export function adviseFromComplaint(complaint: string): DoctorHint {
  const t = normalize(complaint);
  if (!t) return DEFAULT_HINT;

  for (const rule of RULES) {
    if (rule.keys.some((k) => t.includes(k))) {
      return rule.result;
    }
  }
  return DEFAULT_HINT;
}

export function urgencyNote(u: DoctorHint["urgency"]): string {
  switch (u) {
    case "high":
      return "Yüksək prioritet: təcili hallar üçün birbaşa qəbul və ya təcili yardım xəttini yoxlayın.";
    case "medium":
      return "Orta prioritet: ən qısa zamanda həkim qəbulu planlaşdırın.";
    default:
      return "Rutin müayinə: uyğun vaxtda növbə götürə bilərsiniz.";
  }
}
