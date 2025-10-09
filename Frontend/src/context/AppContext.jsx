import { createContext, useState } from "react";

export const AppContext = createContext();

const AppContextProvider = ({ children }) => {
  const [doctors] = useState([
    {
      _id: "1",
      name: "Dr. Ayesha Khan",
      speciality: "General physician",
      available: true,
      image: "https://via.placeholder.com/200x200.png?text=Dr+Ayesha"
    },
    {
      _id: "2",
      name: "Dr. Sara Malik",
      speciality: "Gynecologist",
      available: false,
      image: "https://via.placeholder.com/200x200.png?text=Dr+Sara"
    },
    {
      _id: "3",
      name: "Dr. Ahmed Raza",
      speciality: "Dermatologist",
      available: true,
      image: "https://via.placeholder.com/200x200.png?text=Dr+Ahmed"
    },
    {
      _id: "4",
      name: "Dr. Bilal Hussain",
      speciality: "Pediatricians",
      available: true,
      image: "https://via.placeholder.com/200x200.png?text=Dr+Bilal"
    },
    {
      _id: "5",
      name: "Dr. Fatima Sheikh",
      speciality: "Neurologist",
      available: false,
      image: "https://via.placeholder.com/200x200.png?text=Dr+Fatima"
    },
    {
      _id: "6",
      name: "Dr. Kamran Ali",
      speciality: "Gastroenterologist",
      available: true,
      image: "appoitment_img"
    }
  ]);

  return (
    <AppContext.Provider value={{ doctors }}>
      {children}
    </AppContext.Provider>
  );
};

export default AppContextProvider;
