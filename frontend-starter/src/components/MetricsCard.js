// src/components/MetricsCard.js
import React from 'react';
import {
  Box,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
  StatArrow,
  Flex,
  Icon,
  useColorModeValue,
} from '@chakra-ui/react';

const MetricsCard = ({ title, value, icon, change, changeType, color = 'blue' }) => {
  const bg = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');
  
  return (
    <Box
      bg={bg}
      borderRadius="xl"
      boxShadow="sm"
      p={6}
    >
      <Flex direction="column" justify="space-between" height="100%">
        <Stat>
          <StatLabel color="gray.600" fontSize="md" fontWeight="medium" mb={4}>{title}</StatLabel>
          <Flex justify="space-between" align="flex-end">
            <StatNumber fontSize="4xl" fontWeight="bold">{value}</StatNumber>
            {change && (
              <Flex 
                align="center" 
                justify="center"
                bg={changeType === 'increase' ? 'green.100' : 'red.100'} 
                color={changeType === 'increase' ? 'green.500' : 'red.500'}
                borderRadius="full"
                w={6}
                h={6}
              >
                <StatArrow type={changeType} m={0} />
              </Flex>
            )}
          </Flex>
        </Stat>
      </Flex>
    </Box>
  );
};

export default MetricsCard;