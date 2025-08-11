import React, { useState, useRef } from "react";
import { Box, Heading, Image, Input } from "@chakra-ui/react";
import { useDrag } from "@use-gesture/react";
import { motion } from "framer-motion";

const RADIUS = 150; // Radio del círculo en px

const MoonPhaseBracelet = ({ phases, selectedDate, onDateChange, onPhaseSelect }) => {
  const [rotation, setRotation] = useState(0);
  const containerRef = useRef(null);

  // Manejo de arrastre con el mouse/touch
  const bind = useDrag(({ movement: [mx, my] }) => {
    const delta = mx; // Solo eje X para rotar
    setRotation((prev) => prev + delta * 0.3);
  });

  // Calcular posición de cada fase en círculo
  const getPhasePosition = (index, total) => {
    const angle = ((360 / total) * index + rotation) * (Math.PI / 180);
    const x = Math.cos(angle) * RADIUS;
    const y = Math.sin(angle) * RADIUS;
    return { x, y };
  };

  // Determinar índice de fase más cercana a la parte superior
  const getSelectedPhaseIndex = () => {
    const total = phases.length;
    let closestIndex = 0;
    let minDiff = Infinity;
    phases.forEach((_, i) => {
      const angle = ((360 / total) * i + rotation) % 360;
      const diff = Math.abs(angle - 270); // 270° = arriba
      if (diff < minDiff) {
        minDiff = diff;
        closestIndex = i;
      }
    });
    return closestIndex;
  };

  const selectedPhaseIndex = getSelectedPhaseIndex();

  return (
    <Box {...bind()} ref={containerRef} userSelect="none" textAlign="center">
      <Heading size="md" mb={4}>
        Moon Phase Bracelet Calculator
      </Heading>

      <Box
        position="relative"
        width={`${RADIUS * 2 + 100}px`}
        height={`${RADIUS * 2 + 100}px`}
        margin="0 auto"
      >
        {phases.map((phase, index) => {
          const { x, y } = getPhasePosition(index, phases.length);
          const isSelected = index === selectedPhaseIndex;
          return (
            <motion.div
              key={index}
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                transform: `translate(${x}px, ${y}px)`,
                zIndex: isSelected ? 10 : 1,
              }}
              animate={{
                scale: isSelected ? 1.5 : 1,
              }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              onClick={() => onPhaseSelect && onPhaseSelect(index)}
            >
              <Image
                src={phase}
                boxSize={isSelected ? "60px" : "40px"}
                borderRadius="full"
                border={isSelected ? "2px solid gold" : "1px solid gray"}
                background="black"
              />
            </motion.div>
          );
        })}
      </Box>

      <Input
        type="date"
        mt={6}
        value={selectedDate}
        onChange={(e) => onDateChange && onDateChange(e.target.value)}
        maxW="200px"
        mx="auto"
        display="block"
      />
    </Box>
  );
};

export default MoonPhaseBracelet;
