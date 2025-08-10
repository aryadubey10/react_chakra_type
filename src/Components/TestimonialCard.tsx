import type { FC } from "react";
import { Box, Text, VStack, HStack, Avatar } from "@chakra-ui/react";
import { motion } from "framer-motion";

const MotionBox = motion(Box);

interface TestimonialCardProps {
  name: string;
  role: string;
  quote: string;
}

const TestimonialCard: FC<TestimonialCardProps> = ({ name, role, quote }) => (
  <MotionBox
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    p={6}
    borderRadius="xl"
    bgColor="whiteAlpha.600"
    _dark={{ bgColor: "gray.800" }}
    boxShadow="md"
  >
    <VStack align="start" spacing={4}>
      <Text fontStyle="italic">“{quote}”</Text>
      <HStack spacing={3}>
        <Avatar name={name} size="sm" />
        <Box>
          <Text fontWeight={600}>{name}</Text>
          <Text fontSize="sm" color="gray.500">
            {role}
          </Text>
        </Box>
      </HStack>
    </VStack>
  </MotionBox>
);

export default TestimonialCard;
