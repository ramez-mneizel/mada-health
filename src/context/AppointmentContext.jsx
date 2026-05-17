import { createContext, useContext, useState, useEffect } from "react";

const AppointmentContext = createContext(null);

const INITIAL_APPOINTMENTS = [
  {
    id: 1,
    userId: 2,
    userName: "محمد العتيبي",
    doctor: "د. سارة الأحمدي",
    specialty: "طب عام",
    date: "2025-06-10",
    time: "09:00 ص",
    status: "مؤكد",
    notes: "فحص دوري",
  },
  {
    id: 2,
    userId: 2,
    userName: "محمد العتيبي",
    doctor: "د. خالد المنصور",
    specialty: "قلب",
    date: "2025-06-15",
    time: "10:30 ص",
    status: "معلق",
    notes: "ألم في الصدر",
  },
  {
    id: 3,
    userId: 2,
    userName: "محمد العتيبي",
    doctor: "د. نورة العتيبي",
    specialty: "جلدية",
    date: "2025-05-20",
    time: "02:00 م",
    status: "مكتمل",
    notes: "",
  },
  {
    id: 4,
    userId: 1,
    userName: "أدمن النظام",
    doctor: "د. فيصل الزهراني",
    specialty: "عظام",
    date: "2025-06-18",
    time: "11:00 ص",
    status: "مؤكد",
    notes: "آلام الركبة",
  },
];

export function AppointmentProvider({ children }) {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("mada_appointments");
    setAppointments(saved ? JSON.parse(saved) : INITIAL_APPOINTMENTS);
  }, []);

  const save = (data) => {
    setAppointments(data);
    localStorage.setItem("mada_appointments", JSON.stringify(data));
  };

  const addAppointment = (appt) => {
    const updated = [...appointments, { ...appt, id: Date.now() }];
    save(updated);
  };

  const updateAppointment = (id, changes) => {
    const updated = appointments.map((a) =>
      a.id === id ? { ...a, ...changes } : a,
    );
    save(updated);
  };

  const deleteAppointment = (id) => {
    save(appointments.filter((a) => a.id !== id));
  };

  const getUserAppointments = (userId) =>
    appointments.filter((a) => a.userId === userId);

  return (
    <AppointmentContext.Provider
      value={{
        appointments,
        addAppointment,
        updateAppointment,
        deleteAppointment,
        getUserAppointments,
      }}
    >
      {children}
    </AppointmentContext.Provider>
  );
}

export const useAppointments = () => useContext(AppointmentContext);
