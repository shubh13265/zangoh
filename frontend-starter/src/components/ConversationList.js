// src/components/ConversationList.js
import React, { useState, useMemo } from 'react';
import {
  Box,
  Flex,
  Text,
  Badge,
  Icon,
  Input,
  InputGroup,
  InputLeftElement,
  Select,
  Stack,
  Divider,
  Button,
  useColorModeValue,
} from '@chakra-ui/react';
import { FiSearch, FiSliders, FiArrowUpRight } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { timeAgo } from '../utils/dateUtils';
import { 
  Table, 
  Thead, 
  Tbody, 
  Tr, 
  Th, 
  Td, 
  Avatar, 
  IconButton,
  HStack 
} from '@chakra-ui/react';

const ConversationList = ({ conversations, loading, error }) => {
  const navigate = useNavigate();
  const borderColor = useColorModeValue('gray.100', 'gray.700');

  if (loading) return <Box p={4}>Loading conversations...</Box>;
  if (error) return <Box p={4} color="red.500">Error: {error}</Box>;

  return (
    <Box bg="white" borderRadius="2xl" p={6} boxShadow="sm">
      <Flex justify="space-between" align="center" mb={6}>
        <HStack spacing={2}>
          <Button size="sm" borderRadius="full" px={6} bg="#4338CA" color="white" _hover={{ bg: '#3730A3' }}>All Conversations</Button>
          <Button size="sm" borderRadius="full" px={6} variant="ghost" color="gray.500" leftIcon={<Box w={2} h={2} bg="red.400" borderRadius="full" />}>Needs Attention</Button>
          <Button size="sm" borderRadius="full" px={6} variant="ghost" color="gray.500">Agent Performance</Button>
        </HStack>
        <HStack spacing={3}>
          <IconButton icon={<FiSliders />} size="sm" borderRadius="full" variant="gray" bg="gray.50" aria-label="Filter" />
          <IconButton icon={<FiArrowUpRight />} size="sm" borderRadius="full" variant="gray" bg="gray.50" aria-label="Export" />
        </HStack>
      </Flex>

      <Table variant="simple">
        <Thead>
          <Tr borderBottom="none">
            <Th color="gray.400" textTransform="none" fontWeight="normal" border="none">Name</Th>
            <Th color="gray.400" textTransform="none" fontWeight="normal" border="none">Message</Th>
            <Th color="gray.400" textTransform="none" fontWeight="normal" border="none">Status</Th>
            <Th color="gray.400" textTransform="none" fontWeight="normal" border="none">Time</Th>
          </Tr>
        </Thead>
        <Tbody>
          {conversations.map((conv) => (
            <Tr 
              key={conv.id || conv._id} 
              _hover={{ bg: 'gray.50', cursor: 'pointer' }} 
              onClick={() => navigate(`/conversation/${conv.id || conv._id}`)}
              borderBottom="1px solid"
              borderColor="gray.50"
            >
              <Td border="none" py={4}>
                <HStack spacing={3}>
                  <Avatar size="sm" name={conv.customer?.name} src={conv.customer?.avatar} />
                  <Text fontWeight="bold" fontSize="sm">{conv.customer?.name || 'Unknown'}</Text>
                </HStack>
              </Td>
              <Td border="none" py={4}>
                <Text color="gray.500" fontSize="xs" noOfLines={2} maxW="300px">
                  {conv.lastMessage?.text || (conv.messages && conv.messages[conv.messages.length - 1]?.text) || 'No messages yet...'}
                </Text>
              </Td>
              <Td border="none" py={4}>
                <Badge 
                  w="140px"
                  textAlign="center"
                  borderRadius="full"
                  py={1}
                  textTransform="capitalize"
                  fontWeight="normal"
                  bg={
                    conv.status === 'active' ? 'red.50' :
                    conv.status === 'waiting' ? 'orange.50' :
                    conv.status === 'resolved' ? 'green.50' : 'blue.50'
                  }
                  color={
                    conv.status === 'active' ? 'red.600' :
                    conv.status === 'waiting' ? 'orange.600' :
                    conv.status === 'resolved' ? 'green.600' : 'blue.600'
                  }
                  border="1px solid"
                  borderColor={
                    conv.status === 'active' ? 'red.200' :
                    conv.status === 'waiting' ? 'orange.200' :
                    conv.status === 'resolved' ? 'green.200' : 'blue.200'
                  }
                >
                  {conv.status}
                </Badge>
              </Td>
              <Td border="none" py={4}>
                <Text color="gray.600" fontSize="sm">
                  {new Date(conv.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </Text>
              </Td>
            </Tr>
          ))}
        </Tbody>
      </Table>
    </Box>
  );
};

export default ConversationList;