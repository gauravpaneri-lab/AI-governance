import React, { useState } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { AlertCircle, CheckCircle, Clock, TrendingUp, FileText, Shield, Users, Activity, Bell, Search, Filter, Plus, ChevronRight, Download, Settings, DollarSign, Zap, Code, Globe, Cpu, ExternalLink, Link as LinkIcon } from 'lucide-react';

const AIGovernancePlatform = () => {
  const [activeRole, setActiveRole] = useState('executive');
  const [selectedModel, setSelectedModel] = useState(null);
  const [selectedTool, setSelectedTool] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [showApprovalModal, setShowApprovalModal] = useState(false);
  const [showJiraModal, setShowJiraModal] = useState(false);

  // Mock Data - AI Tools
  const aiTools = [
    {
      id: 'TOOL-001',
      name: 'ChatGPT Enterprise',
      vendor: 'OpenAI',
      category: 'LLM',
      type: 'SaaS',
      status: 'Approved',
      riskLevel: 'Medium',
      monthlyCost: 450000,
      users: 287,
      licenses: 350,
      utilization: 82,
      apiCalls: 1.2e6,
      tokensConsumed: 450e6,
      dataResidency: 'US',
      ssoEnabled: true,
      complianceStatus: 'Compliant',
      contractEnd: '2026-12-31',
      topUseCases: ['Customer support', 'Content generation', 'Code assistance']
    },
    {
      id: 'TOOL-002',
      name: 'GitHub Copilot',
      vendor: 'GitHub/Microsoft',
      category: 'Code Assistant',
      type: 'IDE Plugin',
      status: 'Approved',
      riskLevel: 'Low',
      monthlyCost: 180000,
      users: 156,
      licenses: 200,
      utilization: 78,
      apiCalls: 890000,
      tokensConsumed: 120e6,
      dataResidency: 'US',
      ssoEnabled: true,
      complianceStatus: 'Compliant',
      contractEnd: '2026-08-15',
      topUseCases: ['Code completion', 'Documentation', 'Bug fixes']
    },
    {
      id: 'TOOL-003',
      name: 'Claude API',
      vendor: 'Anthropic',
      category: 'LLM',
      type: 'API',
      status: 'Approved',
      riskLevel: 'Medium',
      monthlyCost: 320000,
      users: 45,
      licenses: null,
      utilization: 100,
      apiCalls: 650000,
      tokensConsumed: 280e6,
      dataResidency: 'US',
      ssoEnabled: false,
      complianceStatus: 'Compliant',
      contractEnd: null,
      topUseCases: ['Data analysis', 'Report generation', 'Complex reasoning']
    },
    {
      id: 'TOOL-004',
      name: 'Notion AI',
      vendor: 'Notion Labs',
      category: 'Productivity',
      type: 'SaaS',
      status: 'Shadow AI',
      riskLevel: 'Medium',
      monthlyCost: 0,
      users: 23,
      licenses: 0,
      utilization: 0,
      apiCalls: 45000,
      tokensConsumed: 12e6,
      dataResidency: 'US',
      ssoEnabled: false,
      complianceStatus: 'Review Needed',
      contractEnd: null,
      topUseCases: ['Note-taking', 'Documentation', 'Summarization']
    },
    {
      id: 'TOOL-005',
      name: 'Internal Data Analyst Agent',
      vendor: 'Angel One (Internal)',
      category: 'Analytics',
      type: 'Custom Application',
      status: 'Approved',
      riskLevel: 'Low',
      monthlyCost: 85000,
      users: 67,
      licenses: null,
      utilization: 100,
      apiCalls: 234000,
      tokensConsumed: 95e6,
      dataResidency: 'India',
      ssoEnabled: true,
      complianceStatus: 'Compliant',
      contractEnd: null,
      topUseCases: ['SQL generation', 'Data insights', 'Report automation']
    }
  ];

  const aiCostTrend = [
    { month: 'Aug', totalCost: 820, llm: 450, code: 180, productivity: 120, analytics: 70 },
    { month: 'Sep', totalCost: 920, llm: 510, code: 180, productivity: 140, analytics: 90 },
    { month: 'Oct', totalCost: 1050, llm: 580, code: 200, productivity: 160, analytics: 110 },
    { month: 'Nov', totalCost: 980, llm: 520, code: 190, productivity: 155, analytics: 115 },
    { month: 'Dec', totalCost: 1100, llm: 620, code: 200, productivity: 165, analytics: 115 },
    { month: 'Jan', totalCost: 1035, llm: 580, code: 180, productivity: 160, analytics: 115 }
  ];

  const toolUsageByDept = [
    { dept: 'Engineering', users: 89, cost: 340 },
    { dept: 'Data & Analytics', users: 67, cost: 285 },
    { dept: 'Product', users: 45, cost: 180 },
    { dept: 'Marketing', users: 34, cost: 120 },
    { dept: 'Customer Support', users: 52, cost: 110 }
  ];

  const shadowAIData = [
    { name: 'Approved', value: 78, color: '#10b981' },
    { name: 'Shadow AI', value: 15, color: '#f59e0b' },
    { name: 'Under Review', value: 7, color: '#3b82f6' }
  ];

  // Jira Integration Data
  const jiraEpics = [
    {
      key: 'AIML-123',
      modelId: 'MDL-004',
      modelName: 'Investment Recommendation System',
      status: 'In Progress',
      progress: 65,
      stories: 8,
      storiesCompleted: 5,
      assignee: 'Vikram Patel',
      sprint: 'Sprint 24',
      created: '2026-01-15',
      dueDate: '2026-03-01'
    },
    {
      key: 'AIML-118',
      modelId: 'MDL-006',
      modelName: 'Fraud Detection Model v2',
      status: 'Planning',
      progress: 20,
      stories: 12,
      storiesCompleted: 2,
      assignee: 'Meera Singh',
      sprint: 'Sprint 25',
      created: '2026-01-20',
      dueDate: '2026-04-15'
    },
    {
      key: 'AIML-115',
      modelId: 'MDL-005',
      modelName: 'Data Analyst Agent',
      status: 'Done',
      progress: 100,
      stories: 10,
      storiesCompleted: 10,
      assignee: 'Gaurav',
      sprint: 'Sprint 22',
      created: '2025-12-01',
      dueDate: '2026-01-25'
    }
  ];

  const jiraVelocity = [
    { sprint: 'S20', planned: 34, completed: 28, aiStories: 12 },
    { sprint: 'S21', planned: 38, completed: 35, aiStories: 15 },
    { sprint: 'S22', planned: 40, completed: 38, aiStories: 18 },
    { sprint: 'S23', planned: 42, completed: 36, aiStories: 16 },
    { sprint: 'S24', planned: 45, completed: 42, aiStories: 20 }
  ];

  // Previous data (models, approvals, etc.) - keeping from original
  const portfolioData = [
    { tier: 'Critical', count: 8, revenue: 450 },
    { tier: 'High', count: 23, revenue: 280 },
    { tier: 'Medium', count: 45, revenue: 120 },
    { tier: 'Low', count: 67, revenue: 30 }
  ];

  const models = [
    {
      id: 'MDL-001',
      name: 'Smart Order Routing Engine',
      owner: 'Priya Sharma',
      team: 'Trading Tech',
      riskTier: 'Critical',
      status: 'Production',
      compliance: 'Compliant',
      lastReview: '2026-01-15',
      businessImpact: '₹320 Cr',
      performance: 98.5,
      alerts: 0,
      useCase: 'Algorithmic trading optimization',
      regulatoryApplicability: ['SEBI - Algo Trading', 'Exchange Guidelines'],
      jiraEpic: 'AIML-095'
    },
    {
      id: 'MDL-004',
      name: 'Investment Recommendation System',
      owner: 'Vikram Patel',
      team: 'Advisory Tech',
      riskTier: 'High',
      status: 'Staging',
      compliance: 'Review Needed',
      lastReview: '2026-02-01',
      businessImpact: '₹200 Cr (Est.)',
      performance: null,
      alerts: 2,
      useCase: 'Personalized investment advisory',
      regulatoryApplicability: ['SEBI - Investment Advisory', 'Disclosure Requirements'],
      jiraEpic: 'AIML-123'
    },
    {
      id: 'MDL-005',
      name: 'Data Analyst Agent',
      owner: 'Gaurav (You)',
      team: 'Data Strategy',
      riskTier: 'Medium',
      status: 'Production',
      compliance: 'Compliant',
      lastReview: '2026-01-28',
      businessImpact: '₹15 Cr (Efficiency)',
      performance: 97.1,
      alerts: 0,
      useCase: 'Internal analytics automation',
      regulatoryApplicability: ['Internal Data Governance'],
      jiraEpic: 'AIML-115'
    }
  ];

  const COLORS = ['#10b981', '#f59e0b', '#ef4444', '#3b82f6'];

  // AI Tools Dashboard
  const AIToolsDashboard = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">AI Tools & Services Tracking</h2>
          <p className="text-gray-600">Comprehensive visibility across all AI usage</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2">
            <Filter className="w-4 h-4" />
            Filter
          </button>
          <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export Cost Report
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Request New Tool
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-600">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total AI Tools</p>
              <p className="text-3xl font-bold text-gray-900">58</p>
              <p className="text-sm text-green-600 mt-1">5 approved, 3 shadow AI</p>
            </div>
            <Cpu className="w-10 h-10 text-blue-600" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-green-600">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Monthly AI Spend</p>
              <p className="text-3xl font-bold text-gray-900">₹10.35 L</p>
              <p className="text-sm text-amber-600 mt-1">6% under budget</p>
            </div>
            <DollarSign className="w-10 h-10 text-green-600" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-purple-600">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Active Users</p>
              <p className="text-3xl font-bold text-gray-900">578</p>
              <p className="text-sm text-green-600 mt-1">82% adoption rate</p>
            </div>
            <Users className="w-10 h-10 text-purple-600" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-amber-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Shadow AI Detected</p>
              <p className="text-3xl font-bold text-gray-900">8</p>
              <p className="text-sm text-amber-600 mt-1">Needs review</p>
            </div>
            <AlertCircle className="w-10 h-10 text-amber-500" />
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">AI Spend Trend by Category</h3>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={aiCostTrend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Area type="monotone" dataKey="llm" stackId="1" stroke="#8b5cf6" fill="#8b5cf6" name="LLM (₹K)" />
              <Area type="monotone" dataKey="code" stackId="1" stroke="#3b82f6" fill="#3b82f6" name="Code Assist (₹K)" />
              <Area type="monotone" dataKey="productivity" stackId="1" stroke="#10b981" fill="#10b981" name="Productivity (₹K)" />
              <Area type="monotone" dataKey="analytics" stackId="1" stroke="#f59e0b" fill="#f59e0b" name="Analytics (₹K)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Tool Approval Status</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={shadowAIData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({name, value}) => `${name}: ${value}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {shadowAIData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Usage by Department */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold mb-4">AI Usage by Department</h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={toolUsageByDept}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="dept" />
            <YAxis yAxisId="left" />
            <YAxis yAxisId="right" orientation="right" />
            <Tooltip />
            <Legend />
            <Bar yAxisId="left" dataKey="users" fill="#3b82f6" name="Active Users" />
            <Bar yAxisId="right" dataKey="cost" fill="#10b981" name="Cost (₹K)" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* AI Tools Table */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">AI Tools Inventory</h3>
          <div className="flex gap-2">
            <button className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded-lg">All</button>
            <button className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded-lg">Approved</button>
            <button className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded-lg">Shadow AI</button>
            <button className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded-lg">High Cost</button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase">Tool</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase">Category</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase">Status</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase">Users</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase">Utilization</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase">Monthly Cost</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase">Compliance</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {aiTools.map(tool => (
                <tr key={tool.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div>
                      <div className="font-medium text-gray-900 flex items-center gap-2">
                        {tool.name}
                        {tool.type === 'API' && <Code className="w-4 h-4 text-gray-400" />}
                        {tool.type === 'SaaS' && <Globe className="w-4 h-4 text-gray-400" />}
                      </div>
                      <div className="text-sm text-gray-500">{tool.vendor}</div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                      {tool.category}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                      tool.status === 'Approved' ? 'bg-green-100 text-green-800' : 
                      tool.status === 'Shadow AI' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {tool.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-900">
                    {tool.users}{tool.licenses ? `/${tool.licenses}` : ''}
                  </td>
                  <td className="px-4 py-3">
                    {tool.utilization > 0 ? (
                      <div className="flex items-center">
                        <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                          <div 
                            className={`h-2 rounded-full ${tool.utilization > 80 ? 'bg-green-600' : 'bg-amber-500'}`}
                            style={{width: `${tool.utilization}%`}}
                          ></div>
                        </div>
                        <span className="text-sm text-gray-700">{tool.utilization}%</span>
                      </div>
                    ) : (
                      <span className="text-sm text-gray-500">N/A</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-900">
                    ₹{(tool.monthlyCost / 1000).toFixed(0)}K
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                      tool.complianceStatus === 'Compliant' ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {tool.complianceStatus}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <button 
                      onClick={() => setSelectedTool(tool)}
                      className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                    >
                      Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Cost Optimization Insights */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg p-6">
        <div className="flex items-start gap-4">
          <div className="bg-green-600 text-white rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0">
            <Zap className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-green-900 mb-2">Cost Optimization Opportunities</h3>
            <div className="space-y-2">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900">Consolidate overlapping LLM tools → Save ₹2.4L/month</p>
                  <p className="text-sm text-gray-600">ChatGPT and Claude have 67% use case overlap</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900">Optimize GitHub Copilot licenses → Save ₹45K/month</p>
                  <p className="text-sm text-gray-600">44 licenses unused (22% waste)</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900">Review Shadow AI tools for compliance risks</p>
                  <p className="text-sm text-gray-600">8 unapproved tools detected with ₹1.2L estimated spend</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Jira Integration Dashboard
  const JiraDashboard = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">AI Projects & Workflows (Jira Integration)</h2>
          <p className="text-gray-600">Track AI initiatives and governance workflows</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2">
            <ExternalLink className="w-4 h-4" />
            Open in Jira
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Create Epic
          </button>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Active Epics</p>
              <p className="text-3xl font-bold text-gray-900">12</p>
            </div>
            <FileText className="w-8 h-8 text-blue-600" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">AI Stories (Sprint 24)</p>
              <p className="text-3xl font-bold text-gray-900">20/45</p>
            </div>
            <Activity className="w-8 h-8 text-green-600" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Avg Cycle Time</p>
              <p className="text-3xl font-bold text-gray-900">8.5d</p>
            </div>
            <Clock className="w-8 h-8 text-purple-600" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Velocity (Sprint)</p>
              <p className="text-3xl font-bold text-gray-900">42</p>
            </div>
            <TrendingUp className="w-8 h-8 text-amber-600" />
          </div>
        </div>
      </div>

      {/* Velocity Chart */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold mb-4">Sprint Velocity & AI Story Distribution</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={jiraVelocity}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="sprint" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="planned" fill="#94a3b8" name="Planned Points" />
            <Bar dataKey="completed" fill="#3b82f6" name="Completed Points" />
            <Bar dataKey="aiStories" fill="#8b5cf6" name="AI Story Points" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Active Epics */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold mb-4">Active AI Model Epics</h3>
        <div className="space-y-4">
          {jiraEpics.map(epic => (
            <div key={epic.key} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <LinkIcon className="w-5 h-5 text-blue-600" />
                    <span className="font-mono text-sm text-blue-600 font-semibold">{epic.key}</span>
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                      epic.status === 'Done' ? 'bg-green-100 text-green-800' :
                      epic.status === 'In Progress' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                      {epic.status}
                    </span>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-1">{epic.modelName}</h4>
                  <div className="grid grid-cols-3 gap-4 text-sm mb-3">
                    <div>
                      <span className="text-gray-600">Model ID:</span>
                      <span className="ml-2 text-gray-900 font-medium">{epic.modelId}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Assignee:</span>
                      <span className="ml-2 text-gray-900">{epic.assignee}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Sprint:</span>
                      <span className="ml-2 text-gray-900">{epic.sprint}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Stories:</span>
                      <span className="ml-2 text-gray-900">{epic.storiesCompleted}/{epic.stories}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Created:</span>
                      <span className="ml-2 text-gray-900">{epic.created}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Due:</span>
                      <span className="ml-2 text-gray-900">{epic.dueDate}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full"
                        style={{width: `${epic.progress}%`}}
                      ></div>
                    </div>
                    <span className="text-sm text-gray-700 font-medium">{epic.progress}%</span>
                  </div>
                </div>
                <div className="ml-4 flex gap-2">
                  <button 
                    onClick={() => setShowJiraModal(epic)}
                    className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
                  >
                    View Stories
                  </button>
                  <button className="px-3 py-1 bg-white border border-gray-300 rounded text-sm hover:bg-gray-50">
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Governance Workflow Automation */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-blue-900 mb-3">Automated Jira Workflows</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white rounded-lg p-4">
            <div className="flex items-start gap-3">
              <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm flex-shrink-0">1</div>
              <div>
                <p className="font-medium text-gray-900">Model Registration</p>
                <p className="text-sm text-gray-600">Auto-creates epic with 8-12 user stories based on risk tier</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg p-4">
            <div className="flex items-start gap-3">
              <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm flex-shrink-0">2</div>
              <div>
                <p className="font-medium text-gray-900">Approval Tasks</p>
                <p className="text-sm text-gray-600">Assigns Jira tasks to approvers with SLA deadlines</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg p-4">
            <div className="flex items-start gap-3">
              <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm flex-shrink-0">3</div>
              <div>
                <p className="font-medium text-gray-900">Alert Incidents</p>
                <p className="text-sm text-gray-600">Performance alerts create incident tickets automatically</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg p-4">
            <div className="flex items-start gap-3">
              <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm flex-shrink-0">4</div>
              <div>
                <p className="font-medium text-gray-900">Status Sync</p>
                <p className="text-sm text-gray-600">Real-time bi-directional sync between platforms</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Executive Dashboard (updated with new tabs)
  const ExecutiveDashboard = () => {
    const [execTab, setExecTab] = useState('overview');
    
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Executive Dashboard</h2>
            <p className="text-gray-600">Comprehensive AI governance insights</p>
          </div>
          <div className="flex gap-3">
            <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2">
              <Download className="w-4 h-4" />
              Export Report
            </button>
          </div>
        </div>

        {/* Sub-navigation */}
        <div className="bg-white rounded-lg shadow">
          <div className="flex border-b">
            <button
              onClick={() => setExecTab('overview')}
              className={`px-6 py-3 text-sm font-medium ${
                execTab === 'overview'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Portfolio Overview
            </button>
            <button
              onClick={() => setExecTab('tools')}
              className={`px-6 py-3 text-sm font-medium ${
                execTab === 'tools'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              AI Tools & Spend
            </button>
            <button
              onClick={() => setExecTab('jira')}
              className={`px-6 py-3 text-sm font-medium ${
                execTab === 'jira'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Project Tracking
            </button>
          </div>
        </div>

        {execTab === 'overview' && (
          <div className="space-y-6">
            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-600">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Total AI Models</p>
                    <p className="text-3xl font-bold text-gray-900">143</p>
                    <p className="text-sm text-green-600 mt-1">↑ 12% from last month</p>
                  </div>
                  <Activity className="w-10 h-10 text-blue-600" />
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6 border-l-4 border-green-600">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Revenue Impact</p>
                    <p className="text-3xl font-bold text-gray-900">₹880 Cr</p>
                    <p className="text-sm text-green-600 mt-1">Target: ₹600 Cr</p>
                  </div>
                  <TrendingUp className="w-10 h-10 text-green-600" />
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6 border-l-4 border-purple-600">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Total AI Spend</p>
                    <p className="text-3xl font-bold text-gray-900">₹10.35 L</p>
                    <p className="text-sm text-gray-600 mt-1">Monthly</p>
                  </div>
                  <DollarSign className="w-10 h-10 text-purple-600" />
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6 border-l-4 border-amber-500">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Compliance Rate</p>
                    <p className="text-3xl font-bold text-gray-900">89%</p>
                    <p className="text-sm text-amber-600 mt-1">11 items pending</p>
                  </div>
                  <Shield className="w-10 h-10 text-amber-500" />
                </div>
              </div>
            </div>

            {/* Charts - keeping original from first version */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold mb-4">Models by Risk Tier</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={portfolioData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="tier" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip />
                    <Legend />
                    <Bar yAxisId="left" dataKey="count" fill="#3b82f6" name="Model Count" />
                    <Bar yAxisId="right" dataKey="revenue" fill="#10b981" name="Revenue (₹Cr)" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold mb-4">AI Investment Breakdown</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={[
                        { name: 'Models (Platform)', value: 35, color: '#3b82f6' },
                        { name: 'LLM APIs', value: 30, color: '#8b5cf6' },
                        { name: 'Code Assistants', value: 20, color: '#10b981' },
                        { name: 'Other Tools', value: 15, color: '#f59e0b' }
                      ]}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({name, value}) => `${name}: ${value}%`}
                      outerRadius={80}
                      dataKey="value"
                    >
                      {[
                        { color: '#3b82f6' },
                        { color: '#8b5cf6' },
                        { color: '#10b981' },
                        { color: '#f59e0b' }
                      ].map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {execTab === 'tools' && <AIToolsDashboard />}
        {execTab === 'jira' && <JiraDashboard />}
      </div>
    );
  };

  // AI Tool Detail Modal
  const AIToolDetailModal = ({ tool }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{tool.name}</h2>
            <p className="text-gray-600">{tool.vendor} • {tool.category}</p>
          </div>
          <button onClick={() => setSelectedTool(null)} className="text-gray-400 hover:text-gray-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Status Badges */}
          <div className="flex gap-2">
            <span className={`px-3 py-1 text-sm font-semibold rounded-full ${
              tool.status === 'Approved' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
            }`}>
              {tool.status}
            </span>
            <span className="px-3 py-1 text-sm font-semibold rounded-full bg-blue-100 text-blue-800">
              {tool.riskLevel} Risk
            </span>
            <span className="px-3 py-1 text-sm font-semibold rounded-full bg-purple-100 text-purple-800">
              {tool.type}
            </span>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-4 gap-4">
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm text-gray-600">Monthly Cost</p>
              <p className="text-xl font-bold text-gray-900">₹{(tool.monthlyCost / 1000).toFixed(0)}K</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm text-gray-600">Active Users</p>
              <p className="text-xl font-bold text-gray-900">{tool.users}</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm text-gray-600">API Calls (MTD)</p>
              <p className="text-xl font-bold text-gray-900">{(tool.apiCalls / 1e6).toFixed(1)}M</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm text-gray-600">Utilization</p>
              <p className="text-xl font-bold text-gray-900">{tool.utilization}%</p>
            </div>
          </div>

          {/* Details */}
          <div className="border-t pt-6">
            <h3 className="text-lg font-semibold mb-4">Tool Information</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-600">Data Residency</p>
                <p className="text-gray-900 font-medium">{tool.dataResidency}</p>
              </div>
              <div>
                <p className="text-gray-600">SSO Enabled</p>
                <p className="text-gray-900 font-medium">{tool.ssoEnabled ? 'Yes' : 'No'}</p>
              </div>
              <div>
                <p className="text-gray-600">Compliance Status</p>
                <p className="text-gray-900 font-medium">{tool.complianceStatus}</p>
              </div>
              <div>
                <p className="text-gray-600">Contract End</p>
                <p className="text-gray-900 font-medium">{tool.contractEnd || 'Pay-as-you-go'}</p>
              </div>
            </div>
          </div>

          {/* Top Use Cases */}
          <div className="border-t pt-6">
            <h3 className="text-lg font-semibold mb-3">Top Use Cases</h3>
            <div className="flex flex-wrap gap-2">
              {tool.topUseCases.map((useCase, idx) => (
                <span key={idx} className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                  {useCase}
                </span>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="border-t pt-6 flex gap-3">
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              View Usage Analytics
            </button>
            <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
              Manage Access
            </button>
            <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
              Download Report
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  // Jira Epic Detail Modal
  const JiraEpicModal = ({ epic }) => {
    const userStories = [
      { key: 'AIML-123-1', title: 'Define model requirements and success criteria', status: 'Done', points: 3 },
      { key: 'AIML-123-2', title: 'Develop model architecture and training pipeline', status: 'Done', points: 8 },
      { key: 'AIML-123-3', title: 'Complete risk assessment and classification', status: 'Done', points: 5 },
      { key: 'AIML-123-4', title: 'Implement monitoring and alerting', status: 'In Progress', points: 5 },
      { key: 'AIML-123-5', title: 'Create documentation and model card', status: 'In Progress', points: 3 },
      { key: 'AIML-123-6', title: 'Complete bias assessment', status: 'To Do', points: 5 },
      { key: 'AIML-123-7', title: 'Obtain High Risk approvals', status: 'To Do', points: 2 },
      { key: 'AIML-123-8', title: 'Deploy to production with rollback plan', status: 'To Do', points: 5 }
    ];

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg max-w-5xl w-full max-h-[90vh] overflow-y-auto">
          <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex justify-between items-start">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="font-mono text-lg text-blue-600 font-bold">{epic.key}</span>
                <button className="text-blue-600 hover:text-blue-800">
                  <ExternalLink className="w-5 h-5" />
                </button>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">{epic.modelName}</h2>
            </div>
            <button onClick={() => setShowJiraModal(false)} className="text-gray-400 hover:text-gray-600">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="p-6 space-y-6">
            {/* Epic Info */}
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div>
                <p className="text-gray-600">Model ID</p>
                <p className="text-gray-900 font-medium">{epic.modelId}</p>
              </div>
              <div>
                <p className="text-gray-600">Assignee</p>
                <p className="text-gray-900 font-medium">{epic.assignee}</p>
              </div>
              <div>
                <p className="text-gray-600">Sprint</p>
                <p className="text-gray-900 font-medium">{epic.sprint}</p>
              </div>
            </div>

            {/* Progress */}
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">Epic Progress</span>
                <span className="text-gray-900 font-medium">{epic.storiesCompleted}/{epic.stories} stories • {epic.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className="bg-blue-600 h-3 rounded-full"
                  style={{width: `${epic.progress}%`}}
                ></div>
              </div>
            </div>

            {/* User Stories */}
            <div>
              <h3 className="text-lg font-semibold mb-4">User Stories</h3>
              <div className="space-y-2">
                {userStories.map(story => (
                  <div key={story.key} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
                    <div className="flex items-center gap-3 flex-1">
                      <span className={`w-3 h-3 rounded-full ${
                        story.status === 'Done' ? 'bg-green-500' :
                        story.status === 'In Progress' ? 'bg-blue-500' : 'bg-gray-300'
                      }`}></span>
                      <span className="font-mono text-xs text-gray-600">{story.key}</span>
                      <span className="text-sm text-gray-900">{story.title}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className={`px-2 py-1 text-xs font-semibold rounded ${
                        story.status === 'Done' ? 'bg-green-100 text-green-800' :
                        story.status === 'In Progress' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'
                      }`}>
                        {story.status}
                      </span>
                      <span className="text-sm text-gray-600">{story.points} pts</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Auto-generated Info */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <Zap className="w-5 h-5 text-blue-600 mt-0.5" />
                <div>
                  <p className="font-medium text-blue-900">Auto-Generated Epic</p>
                  <p className="text-sm text-blue-700 mt-1">
                    This epic was automatically created when the model was registered. Stories were generated based on High Risk tier requirements.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Keep all other dashboard components from original (EngineerDashboard, RiskDashboard, etc.)
  const EngineerDashboard = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">My Models</h2>
          <p className="text-gray-600">Manage and monitor your AI models</p>
        </div>
        <button 
          onClick={() => setShowRegisterModal(true)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Register New Model
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">My Models</p>
              <p className="text-2xl font-bold text-gray-900">5</p>
            </div>
            <Activity className="w-8 h-8 text-blue-600" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Linked Jira Epics</p>
              <p className="text-2xl font-bold text-gray-900">3</p>
            </div>
            <LinkIcon className="w-8 h-8 text-purple-600" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Active Alerts</p>
              <p className="text-2xl font-bold text-gray-900">0</p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
        </div>
      </div>

      {/* Models table - simplified */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold mb-4">Your Models</h3>
        <div className="space-y-3">
          {models.filter(m => m.owner === 'Gaurav (You)').map(model => (
            <div key={model.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="font-semibold text-gray-900">{model.name}</h4>
                    <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                      {model.status}
                    </span>
                    {model.jiraEpic && (
                      <a href="#" className="flex items-center gap-1 text-blue-600 hover:text-blue-800 text-sm">
                        <LinkIcon className="w-4 h-4" />
                        {model.jiraEpic}
                      </a>
                    )}
                  </div>
                  <p className="text-sm text-gray-600">{model.useCase}</p>
                </div>
                <button onClick={() => setSelectedModel(model)} className="px-4 py-2 text-blue-600 hover:text-blue-800 font-medium text-sm">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center gap-3">
              <Shield className="w-8 h-8 text-blue-600" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Angel One AI Governance Platform</h1>
                <p className="text-sm text-gray-600">Models • Tools • Workflows • Compliance</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-gray-600" />
                <span className="text-sm text-gray-700">Gaurav (Head of Strategy)</span>
              </div>
              <button className="relative p-2 text-gray-600 hover:text-gray-900">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-600 rounded-full"></span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Role Switcher */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-1">
            <button
              onClick={() => setActiveRole('executive')}
              className={`px-6 py-3 text-sm font-medium ${
                activeRole === 'executive'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Executive View
            </button>
            <button
              onClick={() => setActiveRole('engineer')}
              className={`px-6 py-3 text-sm font-medium ${
                activeRole === 'engineer'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              ML Engineer View
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeRole === 'executive' && <ExecutiveDashboard />}
        {activeRole === 'engineer' && <EngineerDashboard />}
      </div>

      {/* Modals */}
      {selectedModel && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-3xl w-full p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-bold">{selectedModel.name}</h3>
                <p className="text-gray-600">{selectedModel.id}</p>
              </div>
              <button onClick={() => setSelectedModel(null)} className="text-gray-400 hover:text-gray-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="space-y-4">
              <div className="flex gap-2">
                <span className="px-3 py-1 text-sm font-semibold rounded-full bg-orange-100 text-orange-800">
                  {selectedModel.riskTier} Risk
                </span>
                <span className="px-3 py-1 text-sm font-semibold rounded-full bg-green-100 text-green-800">
                  {selectedModel.status}
                </span>
                {selectedModel.jiraEpic && (
                  <a href="#" className="px-3 py-1 text-sm font-semibold rounded-full bg-purple-100 text-purple-800 flex items-center gap-1">
                    <LinkIcon className="w-4 h-4" />
                    {selectedModel.jiraEpic}
                  </a>
                )}
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-600">Owner</p>
                  <p className="font-medium">{selectedModel.owner}</p>
                </div>
                <div>
                  <p className="text-gray-600">Business Impact</p>
                  <p className="font-medium">{selectedModel.businessImpact}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {selectedTool && <AIToolDetailModal tool={selectedTool} />}
      {showJiraModal && <JiraEpicModal epic={showJiraModal} />}
    </div>
  );
};

export default AIGovernancePlatform;
