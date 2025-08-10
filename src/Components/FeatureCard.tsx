import type { FC, ReactNode } from "react";
import { Box, Heading, Text, HStack } from "@chakra-ui/react";
import { motion } from "framer-motion";

const MotionBox = motion(Box);

interface FeatureCardProps {
  title: string;
  desc: string;
  icon?: ReactNode;
}

const FeatureCard: FC<FeatureCardProps> = ({ title, desc, icon }) => (
  <MotionBox
    whileHover={{ y: -8 }}
    transition={{ type: "spring", stiffness: 300 }}
    bgColor="whiteAlpha.600"
    _dark={{ bgColor: "gray.800" }}
    backdropFilter="blur(12px)"
    borderRadius="2xl"
    p={6}
    boxShadow="md"
  >
    <HStack spacing={4} align="start">
      <Box fontSize="2xl">{icon ?? "✨"}</Box>
      <Box>
        <Heading size="md">{title}</Heading>
        <Text mt={2} fontSize="sm">
          {desc}
        </Text>
      </Box>
    </HStack>
  </MotionBox>
);

export default FeatureCard;
