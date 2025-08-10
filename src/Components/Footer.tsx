import type { FC } from "react";
import { Box, Container, Flex, Heading, Text, HStack, Link } from "@chakra-ui/react";

const Footer: FC = () => (
  <Box
    py={8}
    borderTop="1px"
    borderColor="gray.200"
    _dark={{ borderColor: "gray.700" }}
    mt={12}
  >
    <Container maxW="7xl" px={6}>
      <Flex direction={{ base: "column", md: "row" }} justify="space-between" gap={6}>
        <Box>
          <Heading size="sm">Aurora</Heading>
          <Text fontSize="sm" mt={2} color="gray.600" _dark={{ color: "gray.300" }}>
            Design-first platform for teams.
          </Text>
        </Box>
        <HStack spacing={6}>
          <Link>Terms</Link>
          <Link>Privacy</Link>
          <Link>Contact</Link>
        </HStack>
      </Flex>
    </Container>
  </Box>
);

export default Footer;
