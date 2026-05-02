// src/pages/Dashboard.js
import React, { useState, useEffect } from 'react';
import {
  Box,
  Flex,
  Grid,
  Heading,
  Text,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  useColorModeValue,
  SimpleGrid,
  Button,
  Badge,
  Icon,
} from '@chakra-ui/react';
import { FiMessageCircle, FiUsers, FiClock, FiThumbsUp, FiAlertCircle } from 'react-icons/fi';
import { useAppData } from '../context/AppDataContext';
import ConversationList from '../components/ConversationList';
import MetricsCard from '../components/MetricsCard';

const Dashboard = () => {
  const { conversations, agents, loading, error } = useAppData();
  const [timeRange, setTimeRange] = useState('today');

  const cardBg = useColorModeValue('white', 'gray.800');

  // Calculate metrics based on conversations data for fallback
  const fallbackActive = conversations.filter(conv => conv.status === 'active').length;
  const fallbackEscalated = conversations.filter(conv => conv.status === 'escalated').length;
  const highAlertConversations = conversations.filter(conv => conv.alertLevel === 'high').length;
  
  const avgSentiment = conversations.length > 0
    ? conversations.reduce((sum, conv) => sum + (conv.metrics?.sentiment || 0), 0) / conversations.length
    : 0;

  const [liveMetrics, setLiveMetrics] = useState({
    activeConversations: fallbackActive,
    escalatedConversations: fallbackEscalated,
    avgResponseTime: 12.4,
    customerSatisfaction: Math.round(avgSentiment * 100) || 80
  });

  useEffect(() => {
    const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:8080';
    const eventSource = new EventSource(`${apiUrl}/api/analytics/stream`);
    
    eventSource.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        setLiveMetrics(data);
      } catch (err) {
        console.error("Error parsing SSE data", err);
      }
    };

    return () => {
      eventSource.close();
    };
  }, []);

  return (
    <Box>
      <Flex justify="space-between" align={{ base: 'flex-start', md: 'center' }} direction={{ base: 'column', md: 'row' }} gap={{ base: 4, md: 0 }} mb={6}>
        <Box>
          <Heading size="lg">Agent Supervisor Dashboard</Heading>
          <Text color="gray.500">Monitor and manage AI agent interactions</Text>
        </Box>
        
        <Flex gap={2} wrap="wrap">
          <Button
            size="sm"
            variant={timeRange === 'today' ? 'solid' : 'outline'}
            onClick={() => setTimeRange('today')}
          >
            Today
          </Button>
          <Button
            size="sm"
            variant={timeRange === 'week' ? 'solid' : 'outline'}
            onClick={() => setTimeRange('week')}
          >
            This Week
          </Button>
          <Button
            size="sm"
            variant={timeRange === 'month' ? 'solid' : 'outline'}
            onClick={() => setTimeRange('month')}
          >
            This Month
          </Button>
        </Flex>
      </Flex>
      
      <Grid templateColumns={{ base: '1fr', lg: '2fr 1fr 1fr' }} gap={4} mb={6}>
        <Box bg="white" p={6} borderRadius="xl" boxShadow="sm">
          <Heading size="md" color="gray.600" mb={6}>Customer Satisfaction Score (CSAT)</Heading>
          <Flex align="flex-end" h="150px" gap={4} justify="space-around" pt={4} position="relative">
            <Box position="absolute" top="50%" left={0} right={0} borderTop="1px dashed" borderColor="gray.200" zIndex={0} />
            <Box position="absolute" top="20%" left={0} right={0} borderTop="1px dashed" borderColor="gray.200" zIndex={0} />
            <Box w="30px" h="40%" bg="purple.200" borderRadius="t-md" zIndex={1} />
            <Box w="30px" h="80%" bg="purple.300" borderRadius="t-md" zIndex={1} />
            <Box w="30px" h="60%" bg="purple.400" borderRadius="t-md" zIndex={1} />
            <Flex direction="column" align="center" justify="flex-end" h="100%" zIndex={1}>
              <Text fontSize="xs" color="gray.400" mb={1}>Today</Text>
              <Box w="30px" h="90%" bg="#4338CA" borderRadius="t-md" display="flex" alignItems="flex-end" justifyContent="center" pb={1}>
                <Text color="white" fontSize="xs" fontWeight="bold">7.9</Text>
              </Box>
            </Flex>
          </Flex>
        </Box>
        
        <Flex direction="column" gap={4}>
          <MetricsCard
            title="Avg. Response Time"
            value={`${liveMetrics.avgResponseTime}s`}
            change="30%"
            changeType="decrease"
          />
        </Flex>

        <Flex direction="column" gap={4}>
          <MetricsCard
            title="Active Conversations"
            value={liveMetrics.activeConversations}
            change="23%"
            changeType="increase"
          />
          <MetricsCard
            title="Escalation Rate"
            value={`${liveMetrics.escalatedConversations}%`}
            change="5%"
            changeType="decrease"
          />
        </Flex>
      </Grid>
      
      <Box mt={6}>
        <ConversationList 
          conversations={conversations}
          loading={loading.conversations}
          error={error.conversations}
        />
      </Box>
    </Box>
  );
};

export default Dashboard;