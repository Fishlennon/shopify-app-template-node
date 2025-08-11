import React, { useState } from "react";
import { ChakraProvider } from "@chakra-ui/react";
import MoonPhaseBracelet from "./components/MoonPhaseBracelet";

const App = () => {
  // Estado para la fecha seleccionada
  const [selectedDate, setSelectedDate] = useState(() =>
  new Date().toISOString().slice(0, 10) // "2025-08-08"
);


  // Estado para la fase seleccionada (índice)
  const [selectedPhase, setSelectedPhase] = useState(0);

  // Simulación de 20 imágenes de fases lunares
  const phases = Array.from({ length: 20 }, (_, i) =>
    `https://via.placeholder.com/60?text=${i + 1}`
  );

  return (
    <ChakraProvider>
      <MoonPhaseBracelet
        phases={phases}
        selectedDate={selectedDate}
        onDateChange={setSelectedDate}
        onPhaseSelect={setSelectedPhase}
      />
    </ChakraProvider>
  );
};

export default App;
