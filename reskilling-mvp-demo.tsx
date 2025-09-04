import React, { useState, useEffect } from 'react';
import { MessageSquare, BarChart3, Brain, Zap, Users, ChevronRight, Send, Bot, User, TrendingUp, Clock, CheckCircle, Building2, Target, Award, BookOpen, AlertCircle, UserCheck, Calendar, Download, Phone, MapPin } from 'lucide-react';

export default function WorkforceReskillingPlatform() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [question, setQuestion] = useState('');
  const [chatHistory, setChatHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [showAddDepartmentForm, setShowAddDepartmentForm] = useState(false);
  const [showAddEmployeeForm, setShowAddEmployeeForm] = useState(false);
  const [showAddGroupForm, setShowAddGroupForm] = useState(false);
  
  // Multi-organization state
  const [organizations, setOrganizations] = useState([
    {
      id: 'org-1',
      name: 'ABC Awareness Group',
      description: 'Technology consulting and awareness organization',
      createdAt: new Date(),
      isActive: true
    }
  ]);
  const [currentOrganizationId, setCurrentOrganizationId] = useState('org-1');
  
  // Get current organization
  const currentOrganization = organizations.find(org => org.id === currentOrganizationId) || organizations[0];
  
  // Client company name state (now derived from current organization)
  const companyName = currentOrganization?.name || 'New Organization';
  
  // Currency state and conversion rates
  const [selectedCurrency, setSelectedCurrency] = useState('USD');
  const [exchangeRates, setExchangeRates] = useState({
    USD: 1,
    EUR: 0.85,
    ZAR: 15.5,
    CNY: 6.45,
    GBP: 0.73,
    JPY: 110.0,
    AUD: 1.35,
    CAD: 1.25
  });
  
  // New state for custom departments and employees (now organization-specific)
  const [customDepartments, setCustomDepartments] = useState([]);
  const [customEmployees, setCustomEmployees] = useState([]);
  
  // Employee sorting and organization state
  const [employeeSortBy, setEmployeeSortBy] = useState('name');
  const [employeeSortOrder, setEmployeeSortOrder] = useState('asc');
  const [employeeViewMode, setEmployeeViewMode] = useState('grid');
  
  // New state variables for forms
  const [newEmployee, setNewEmployee] = useState({
    name: '',
    department: '',
    role: '',
    currentSkills: '',
    missingSkills: ''
  });

  const [newDepartment, setNewDepartment] = useState({
    name: '',
    totalEmployees: '',
    description: ''
  });

  const [newGroup, setNewGroup] = useState({
    groupName: '',
    department: '',
    role: '',
    currentSkills: '',
    missingSkills: '',
    groupSize: 5,
    riskLevel: 'medium'
  });

  // Company workforce data
  const departmentStats = [
    { name: 'Engineering', total: 240, atRisk: 45, reskilled: 15, percentage: 81 },
    { name: 'Marketing', total: 85, atRisk: 35, reskilled: 8, percentage: 59 },
    { name: 'Sales', total: 120, atRisk: 28, reskilled: 12, percentage: 77 },
    { name: 'Operations', total: 95, atRisk: 22, reskilled: 6, percentage: 73 },
    { name: 'Finance', total: 60, atRisk: 18, reskilled: 4, percentage: 70 }
  ];

  const skillsGapData = [
    { skill: 'AI/ML Knowledge', currentLevel: 35, requiredLevel: 85, gap: 50, priority: 'high' },
    { skill: 'Data Analysis', currentLevel: 55, requiredLevel: 80, gap: 25, priority: 'high' },
    { skill: 'Cloud Computing', currentLevel: 40, requiredLevel: 75, gap: 35, priority: 'medium' },
    { skill: 'Automation Tools', currentLevel: 30, requiredLevel: 70, gap: 40, priority: 'high' },
    { skill: 'Digital Collaboration', currentLevel: 70, requiredLevel: 85, gap: 15, priority: 'low' },
    { skill: 'Cybersecurity Awareness', currentLevel: 45, requiredLevel: 80, gap: 35, priority: 'medium' }
  ];

  const employeeProfiles = [
    { id: 1, name: 'Sarah Chen', department: 'Engineering', role: 'Senior Developer', riskLevel: 'low', currentSkills: ['Python', 'React'], missingSkills: ['ML', 'Cloud'], progress: 75 },
    { id: 2, name: 'Mike Rodriguez', department: 'Marketing', role: 'Marketing Manager', riskLevel: 'high', currentSkills: ['Campaign Management'], missingSkills: ['AI Analytics', 'Automation'], progress: 25 },
    { id: 3, name: 'Emily Johnson', department: 'Sales', role: 'Sales Lead', riskLevel: 'medium', currentSkills: ['CRM', 'Communication'], missingSkills: ['Data Analysis', 'AI Tools'], progress: 50 },
    { id: 4, name: 'David Park', department: 'Operations', role: 'Operations Analyst', riskLevel: 'medium', currentSkills: ['Process Analysis'], missingSkills: ['Automation', 'AI'], progress: 60 }
  ];

  const upcomingInitiatives = [
    { title: 'AI Fundamentals Workshop', date: '2025-09-05', participants: 45, department: 'All' },
    { title: 'Data Analysis Bootcamp', date: '2025-09-12', participants: 28, department: 'Marketing, Sales' },
    { title: 'Cloud Migration Training', date: '2025-09-20', participants: 35, department: 'Engineering, Operations' },
    { title: 'Automation Tools Certification', date: '2025-09-25', participants: 22, department: 'Operations, Finance' }
  ];

  const companyQuestions = [
    "What skills gaps exist in our engineering department?",
    "How can we prepare our marketing team for AI-driven campaigns?",
    "Which employees are at highest risk of skill obsolescence?",
    "What training programs should we prioritize this quarter?"
  ];

  const handleQuestionSubmit = (e) => {
    if (e) e.preventDefault();
    if (!question.trim()) return;

    setIsLoading(true);
    const userMessage = { type: 'user', content: question, timestamp: new Date() };
    setChatHistory(prev => [...prev, userMessage]);

    setTimeout(() => {
      let response = '';
      if (question.toLowerCase().includes('engineering') || question.toLowerCase().includes('developer')) {
        response = "Our engineering department shows 81% AI readiness. Key gaps: 45 engineers need ML/AI training, 30 require cloud computing skills. Recommend immediate Python for AI workshop and AWS certification program. Timeline: 3-6 months for foundational skills.";
      } else if (question.toLowerCase().includes('marketing')) {
        response = "Marketing team faces significant AI transformation needs. 59% readiness rate. Critical areas: AI-powered analytics (35 staff), automated campaign management (28 staff), data visualization tools (32 staff). Suggest partnership with AI marketing platform for hands-on training.";
      } else if (question.toLowerCase().includes('risk') || question.toLowerCase().includes('obsolescence')) {
        response = "High-risk employees identified: 45 in Engineering (legacy system specialists), 35 in Marketing (traditional campaign managers), 28 in Sales (manual process dependent). Immediate intervention recommended with personalized reskilling paths.";
      } else if (question.toLowerCase().includes('training') || question.toLowerCase().includes('program')) {
        response = "Priority training programs: 1) AI Fundamentals (company-wide), 2) Data Analysis Bootcamp (Marketing/Sales), 3) Cloud Migration (Engineering/Ops), 4) Automation Certification (Ops/Finance). Budget allocation: $250K over 6 months, ROI expected: 300% within 18 months.";
      } else if (question.toLowerCase().includes('department') || question.toLowerCase().includes('team')) {
        response = "Department readiness analysis: Engineering 81% (strongest), Sales 77%, Operations 73%, Finance 70%, Marketing 59% (needs focus). Recommend cross-departmental AI literacy program and department-specific skill development tracks.";
      } else {
        const totalEmployees = employeeProfiles.length + customEmployees.length;
        const atRiskEmployees = [...employeeProfiles, ...customEmployees].filter(emp => emp.riskLevel === 'high').length;
        const inTrainingEmployees = [...employeeProfiles, ...customEmployees].filter(emp => emp.progress > 0).length;
        
        response = `Based on our workforce analysis, we have ${totalEmployees} total employees with ${atRiskEmployees} at risk of skill gaps. Our AI readiness initiative shows promising results with ${inTrainingEmployees} employees already enrolled in reskilling programs. Key focus areas include AI/ML knowledge, data analysis, and automation tools. Would you like specific recommendations for any department?`;
      }

      const aiMessage = { type: 'ai', content: response, timestamp: new Date() };
      setChatHistory(prev => [...prev, aiMessage]);
      setIsLoading(false);
    }, 1500);

    setQuestion('');
  };

  // New functions for adding employees and departments
  const handleAddEmployee = (e) => {
    e.preventDefault();
    if (!newEmployee.name || !newEmployee.department || !newEmployee.role) return;
    
    const skillsArray = newEmployee.currentSkills.split(',').map(s => s.trim()).filter(s => s);
    const missingSkillsArray = newEmployee.missingSkills.split(',').map(s => s.trim()).filter(s => s);
    
    const employee = {
      id: Date.now(),
      name: newEmployee.name,
      department: newEmployee.department,
      role: newEmployee.role,
      riskLevel: 'medium', // Default risk level
      currentSkills: skillsArray,
      missingSkills: missingSkillsArray,
      progress: 0
    };
    
    setCustomEmployees(prev => [...prev, employee]);
    setNewEmployee({ name: '', department: '', role: '', currentSkills: '', missingSkills: '' });
    setShowAddEmployeeForm(false);
  };

  const handleAddGroup = (e) => {
    e.preventDefault();
    if (!newGroup.groupName || !newGroup.department || !newGroup.role) return;
    
    const skillsArray = newGroup.currentSkills.split(',').map(s => s.trim()).filter(s => s);
    const missingSkillsArray = newGroup.missingSkills.split(',').map(s => s.trim()).filter(s => s);
    
    // Generate multiple employees with similar profiles
    const groupEmployees = [];
    for (let i = 1; i <= newGroup.groupSize; i++) {
      const employee = {
        id: Date.now() + i,
        name: `${newGroup.groupName} ${i}`,
        department: newGroup.department,
        role: newGroup.role,
        riskLevel: newGroup.riskLevel,
        currentSkills: skillsArray,
        missingSkills: missingSkillsArray,
        progress: Math.floor(Math.random() * 30) // Random progress 0-30%
      };
      groupEmployees.push(employee);
    }
    
    setCustomEmployees(prev => [...prev, ...groupEmployees]);
    setNewGroup({ 
      groupName: '', 
      department: '', 
      role: '', 
      currentSkills: '', 
      missingSkills: '', 
      groupSize: 5, 
      riskLevel: 'medium' 
    });
    setShowAddGroupForm(false);
  };

  const handleAddDepartment = (e) => {
    e.preventDefault();
    if (!newDepartment.name || !newDepartment.totalEmployees) return;
    
    const department = {
      name: newDepartment.name,
      total: parseInt(newDepartment.totalEmployees),
      atRisk: Math.floor(parseInt(newDepartment.totalEmployees) * 0.3), // Estimate 30% at risk
      reskilled: 0,
      percentage: 70 // Default percentage
    };
    
    setCustomDepartments(prev => [...prev, department]);
    setNewDepartment({ name: '', totalEmployees: '', description: '' });
    setShowAddEmployeeForm(false);
  };

  const analyzeDepartmentalRisk = (departmentName) => {
    const department = [...departmentStats, ...customDepartments].find(d => d.name === departmentName);
    if (!department) return null;
    
    const riskFactors = {
      low: department.percentage >= 80,
      medium: department.percentage >= 60 && department.percentage < 80,
      high: department.percentage < 60
    };
    
    const riskLevel = riskFactors.high ? 'high' : riskFactors.medium ? 'medium' : 'low';
    
    const recommendations = {
      high: [
        'Immediate intervention required',
        'Prioritize AI fundamentals training',
        'Consider external training partnerships',
        'Weekly progress monitoring needed'
      ],
      medium: [
        'Accelerated training program recommended',
        'Focus on critical skill gaps',
        'Monthly progress reviews',
        'Cross-training opportunities'
      ],
      low: [
        'Maintain current training pace',
        'Focus on advanced skills development',
        'Quarterly progress reviews',
        'Mentorship program development'
      ]
    };
    
    return {
      department: department.name,
      riskLevel,
      currentReadiness: department.percentage,
      atRiskEmployees: department.atRisk,
      recommendations: recommendations[riskLevel],
      timeline: riskLevel === 'high' ? '3-6 months' : riskLevel === 'medium' ? '6-9 months' : '9-12 months'
    };
  };

  const SkillsGapChart = ({ data, title }) => (
    <div className="bg-white p-6 rounded-lg shadow-sm border mb-6">
      <h3 className="text-lg font-semibold mb-4">{title}</h3>
      <div className="space-y-4">
        {data.map((item, index) => (
          <div key={index} className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="font-medium">{item.skill}</span>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">Gap: {item.gap}%</span>
                <span className={`px-2 py-1 text-xs rounded-full ${
                  item.priority === 'high' ? 'bg-red-100 text-red-700' :
                  item.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-green-100 text-green-700'
                }`}>
                  {item.priority}
                </span>
              </div>
            </div>
            <div className="relative">
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className="bg-blue-500 h-3 rounded-full" 
                  style={{ width: `${item.currentLevel}%` }}
                ></div>
                <div 
                  className="absolute top-0 bg-blue-300 h-3 rounded-full opacity-50"
                  style={{ width: `${item.requiredLevel}%` }}
                ></div>
              </div>
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>Current: {item.currentLevel}%</span>
                <span>Required: {item.requiredLevel}%</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const DepartmentChart = ({ data }) => (
    <div className="bg-white p-6 rounded-lg shadow-sm border">
      <h3 className="text-lg font-semibold mb-4">Department AI Readiness</h3>
      <div className="space-y-4">
        {data.map((dept, index) => (
          <div key={index} className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="font-medium">{dept.name}</span>
              <div className="text-sm text-gray-600">
                {dept.reskilled}/{dept.atRisk} in training
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div 
                className={`h-3 rounded-full ${
                  dept.percentage >= 80 ? 'bg-green-500' :
                  dept.percentage >= 70 ? 'bg-yellow-500' : 'bg-red-500'
                }`}
                style={{ width: `${dept.percentage}%` }}
              ></div>
            </div>
            <div className="flex justify-between text-xs text-gray-500">
              <span>{dept.total} total employees</span>
              <span>{dept.percentage}% ready</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // New component for Departmental Risk Analysis
  const DepartmentalRiskAnalysis = ({ departmentName }) => {
    const analysis = analyzeDepartmentalRisk(departmentName);
    
    if (!analysis) return null;
    
    return (
      <div className="bg-white p-6 rounded-lg shadow-sm border mb-6">
        <h3 className="text-lg font-semibold mb-4">Risk Analysis: {analysis.department}</h3>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium mb-4 ${
              analysis.riskLevel === 'high' ? 'bg-red-100 text-red-700' :
              analysis.riskLevel === 'medium' ? 'bg-yellow-100 text-yellow-700' :
              'bg-green-100 text-green-700'
            }`}>
              {analysis.riskLevel.toUpperCase()} RISK
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="font-medium">Current AI Readiness:</span>
                <span className={`font-bold ${
                  analysis.currentReadiness >= 80 ? 'text-green-600' :
                  analysis.currentReadiness >= 60 ? 'text-yellow-600' : 'text-red-600'
                }`}>
                  {analysis.currentReadiness}%
                </span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Employees at Risk:</span>
                <span className="font-bold text-red-600">{analysis.atRiskEmployees}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Transformation Timeline:</span>
                <span className="font-bold text-blue-600">{analysis.timeline}</span>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-3">Recommended Actions:</h4>
            <ul className="space-y-2">
              {analysis.recommendations.map((rec, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-blue-500 mr-2">•</span>
                  <span className="text-sm">{rec}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    );
  };

  // Currency conversion utility function
  const formatCurrency = (amount: number, currency = selectedCurrency) => {
    const convertedAmount = amount * exchangeRates[currency as keyof typeof exchangeRates];
    const currencySymbols: { [key: string]: string } = {
      USD: '$',
      EUR: '€',
      ZAR: 'R',
      CNY: '¥',
      GBP: '£',
      JPY: '¥',
      AUD: 'A$',
      CAD: 'C$'
    };
    
    return `${currencySymbols[currency]}${convertedAmount.toLocaleString(undefined, {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    })}`;
  };

  // Organization management functions
  const addOrganization = (orgData) => {
    const newOrg = {
      id: `org-${Date.now()}`,
      name: orgData.name,
      description: orgData.description,
      createdAt: new Date(),
      isActive: true
    };
    
    setOrganizations(prev => [...prev, newOrg]);
    setCurrentOrganizationId(newOrg.id);
    
    // Clear all organization-specific data for the new organization
    setCustomDepartments([]);
    setCustomEmployees([]);
  };

  const switchOrganization = (orgId) => {
    setCurrentOrganizationId(orgId);
    // In a real app, you'd load organization-specific data here
    // For now, we'll clear the data to simulate a fresh start
    setCustomDepartments([]);
    setCustomEmployees([]);
  };

  const deleteOrganization = (orgId) => {
    if (organizations.length <= 1) {
      alert('Cannot delete the last organization. At least one organization must remain.');
      return;
    }
    
    setOrganizations(prev => prev.filter(org => org.id !== orgId));
    
    // If we deleted the current organization, switch to the first available one
    if (orgId === currentOrganizationId) {
      const remainingOrgs = organizations.filter(org => org.id !== orgId);
      if (remainingOrgs.length > 0) {
        setCurrentOrganizationId(remainingOrgs[0].id);
        setCustomDepartments([]);
        setCustomEmployees([]);
      }
    }
  };

  // Employee sorting and organization logic
  const sortedEmployees = React.useMemo(() => {
    const allEmployees = [...employeeProfiles, ...customEmployees];
    
    return allEmployees.sort((a, b) => {
      let aValue, bValue;
      
      switch (employeeSortBy) {
        case 'name':
          aValue = a.name.toLowerCase();
          bValue = b.name.toLowerCase();
          break;
        case 'department':
          aValue = a.department.toLowerCase();
          bValue = b.department.toLowerCase();
          break;
        case 'riskLevel':
          const riskOrder = { high: 3, medium: 2, low: 1 };
          aValue = riskOrder[a.riskLevel] || 0;
          bValue = riskOrder[b.riskLevel] || 0;
          break;
        case 'progress':
          aValue = a.progress;
          bValue = b.progress;
          break;
        case 'role':
          aValue = a.role.toLowerCase();
          bValue = b.role.toLowerCase();
          break;
        default:
          aValue = a.name.toLowerCase();
          bValue = b.name.toLowerCase();
      }
      
      if (employeeSortOrder === 'desc') {
        return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
      }
      return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
    });
  }, [employeeProfiles, customEmployees, employeeSortBy, employeeSortOrder]);

  const employeesByDepartment = React.useMemo(() => {
    const grouped = {};
    sortedEmployees.forEach(emp => {
      if (!grouped[emp.department]) {
        grouped[emp.department] = [];
      }
      grouped[emp.department].push(emp);
    });
    return grouped;
  }, [sortedEmployees]);

  // CSV Export Functions
  const exportToCSV = (data: any[], filename: string) => {
    if (data.length === 0) return;
    
    const headers = Object.keys(data[0]);
    const csvContent = [
      headers.join(','),
      ...data.map(row => headers.map(header => `"${row[header]}"`).join(','))
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const exportEmployeeReport = () => {
    const allEmployees = [...employeeProfiles, ...customEmployees];
    const reportData = allEmployees.map(emp => ({
      Name: emp.name,
      Department: emp.department,
      Role: emp.role,
      RiskLevel: emp.riskLevel,
      CurrentSkills: emp.currentSkills.join(', '),
      MissingSkills: emp.missingSkills.join(', '),
      Progress: `${emp.progress}%`
    }));
    exportToCSV(reportData, `${companyName}_Employee_Report.csv`);
  };

  const exportDepartmentReport = () => {
    const allDepartments = [...departmentStats, ...customDepartments];
    const reportData = allDepartments.map(dept => ({
      Department: dept.name,
      TotalEmployees: dept.total,
      AtRisk: dept.atRisk,
      Reskilled: dept.reskilled,
      ReadinessPercentage: `${dept.percentage}%`
    }));
    exportToCSV(reportData, `${companyName}_Department_Report.csv`);
  };

  const exportSkillsGapReport = () => {
    const reportData = skillsGapData.map(skill => ({
      Skill: skill.skill,
      CurrentLevel: `${skill.currentLevel}%`,
      RequiredLevel: `${skill.requiredLevel}%`,
      Gap: `${skill.gap}%`,
      Priority: skill.priority
    }));
    exportToCSV(reportData, `${companyName}_Skills_Gap_Report.csv`);
  };

  const exportTrainingReport = () => {
    const reportData = upcomingInitiatives.map(initiative => ({
      Title: initiative.title,
      Date: initiative.date,
      Participants: initiative.participants,
      Department: initiative.department
    }));
    exportToCSV(reportData, `${companyName}_Training_Report.csv`);
  };

  const exportComprehensiveReport = () => {
    const allEmployees = [...employeeProfiles, ...customEmployees];
    const allDepartments = [...departmentStats, ...customDepartments];
    
    const summaryData = [
      { Metric: 'Total Employees', Value: allEmployees.length.toString() },
      { Metric: 'Total Departments', Value: allDepartments.length.toString() },
      { Metric: 'At Risk Employees', Value: allEmployees.filter(emp => emp.riskLevel === 'high').length.toString() },
      { Metric: 'In Training', Value: allEmployees.filter(emp => emp.progress > 0).length.toString() },
      { Metric: 'Average Readiness', Value: `${Math.round(allDepartments.reduce((sum, dept) => sum + dept.percentage, 0) / allDepartments.length)}%` }
    ];
    
    const csvContent = [
      `=== ${companyName} - WORKFORCE TRANSFORMATION REPORT ===`,
      `Generated: ${new Date().toLocaleDateString()}`,
      `Currency: ${selectedCurrency}`,
      '',
      '=== SUMMARY METRICS ===',
      ...summaryData.map(row => `${row.Metric},${row.Value}`),
      '',
      '=== EMPLOYEE DETAILS ===',
      'Name,Department,Role,RiskLevel,Progress,CurrentSkills,MissingSkills',
      ...allEmployees.map(emp => `${emp.name},${emp.department},${emp.role},${emp.riskLevel},${emp.progress}%,${emp.currentSkills.join(';')},${emp.missingSkills.join(';')}`),
      '',
      '=== DEPARTMENT READINESS ===',
      'Department,TotalEmployees,AtRisk,Reskilled,ReadinessPercentage',
      ...allDepartments.map(dept => `${dept.name},${dept.total},${dept.atRisk},${dept.reskilled},${dept.percentage}%`),
      '',
      '=== SKILLS GAP ANALYSIS ===',
      'Skill,CurrentLevel,RequiredLevel,Gap,Priority',
      ...skillsGapData.map(skill => `${skill.skill},${skill.currentLevel}%,${skill.requiredLevel}%,${skill.gap}%,${skill.priority}`),
      '',
      '=== TRAINING INITIATIVES ===',
      'Title,Date,Participants,Department',
      ...upcomingInitiatives.map(initiative => `${initiative.title},${initiative.date},${initiative.participants},${initiative.department}`),
      '',
      '=== ROI ASSUMPTIONS & METHODOLOGY ===',
      'Category,Detail,Value,Justification',
      'High Risk Training Cost,Comprehensive reskilling program,' + formatCurrency(15000) + ' per employee,6-9 months external training + coaching',
      'Medium Risk Training Cost,Standard reskilling program,' + formatCurrency(10000) + ' per employee,3-6 months training + mentoring',
      'Low Risk Training Cost,Basic skill enhancement,' + formatCurrency(5000) + ' per employee,1-3 months focused training',
      'Infrastructure & Tools,Platform and tool licenses,' + formatCurrency(50000) + ' total,Annual subscription for assessment and training tools',
      'Expected ROI,Productivity and cost savings,300% over 18 months,Based on industry benchmarks and transformation success rates'
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `${companyName}_Comprehensive_Report.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
            <header className="bg-red-800 shadow-lg border-b-4 border-red-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Line - Logo and Title */}
          <div className="flex justify-between items-center py-3 border-b border-red-700">
            <div className="flex items-center">
              <img src="/Images/aVontade-logo.svg" alt="Avontade PDS Logo" className="w-10 h-10 mr-3" />
              <div className="min-w-0">
                <h1 className="text-2xl font-bold text-white">Avontade Workforce Intelligence Model</h1>
                <p className="text-sm text-red-200">Client Assessment Platform</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-red-200 font-medium">Organization:</span>
                <select
                  value={currentOrganizationId}
                  onChange={(e) => switchOrganization(e.target.value)}
                  className="border border-red-600 rounded px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 bg-white text-gray-900"
                >
                  {organizations.map(org => (
                    <option key={org.id} value={org.id}>{org.name}</option>
                  ))}
                </select>
                <button
                  onClick={() => setActiveTab('organizations')}
                  className="text-red-200 hover:text-white text-sm font-medium hover:bg-red-700 px-2 py-1 rounded transition-colors"
                >
                  Manage
                </button>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-red-200 font-medium">Currency:</span>
                <select
                  value={selectedCurrency}
                  onChange={(e) => setSelectedCurrency(e.target.value)}
                  className="border border-red-600 rounded px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 bg-white text-gray-900"
                >
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                  <option value="ZAR">ZAR</option>
                  <option value="CNY">CNY</option>
                  <option value="GBP">GBP</option>
                  <option value="JPY">JPY</option>
                  <option value="AUD">AUD</option>
                  <option value="CAD">CAD</option>
                </select>
              </div>
            </div>
          </div>
          
          {/* Bottom Line - Navigation */}
          <div className="flex justify-center py-3">
            <nav className="flex space-x-8">
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === 'dashboard' ? 'text-red-800 bg-white shadow-md' : 'text-white hover:text-red-200 hover:bg-red-700'
                }`}
              >
                Dashboard
              </button>
              <button
                onClick={() => setActiveTab('skills')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === 'skills' ? 'text-red-800 bg-white shadow-md' : 'text-white hover:text-red-200 hover:bg-red-700'
                }`}
              >
                Skills Analysis
              </button>
              <button
                onClick={() => setActiveTab('employees')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === 'employees' ? 'text-red-800 bg-white shadow-md' : 'text-white hover:text-red-200 hover:bg-red-700'
                }`}
              >
                Employee Profiles
              </button>
              <button
                onClick={() => setActiveTab('consultant')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === 'consultant' ? 'text-red-800 bg-white shadow-md' : 'text-white hover:text-red-200 hover:bg-red-700'
                }`}
              >
                AI Consultant
              </button>
              <button
                onClick={() => setActiveTab('add-employee')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === 'add-employee' ? 'text-red-800 bg-white shadow-md' : 'text-white hover:text-red-200 hover:bg-red-700'
                }`}
              >
                Add Employee
              </button>
              <button
                onClick={() => setActiveTab('add-department')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === 'add-department' ? 'text-red-800 bg-white shadow-md' : 'text-white hover:text-red-200 hover:bg-red-700'
                }`}
              >
                Add Department
              </button>
              <button
                onClick={() => setActiveTab('organizations')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === 'organizations' ? 'text-red-800 bg-white shadow-md' : 'text-white hover:text-red-200 hover:bg-red-700'
                }`}
              >
                Organizations
              </button>
              <button
                onClick={() => setActiveTab('about')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === 'about' ? 'text-red-800 bg-white shadow-md' : 'text-white hover:text-red-200 hover:bg-red-700'
                }`}
              >
                About Us
              </button>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'dashboard' && (
          <div>
            {/* Key Metrics */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center space-x-3">
                  <img src="/Images/aVontade-logo.svg" alt="Avontade PDS Logo" className="w-8 h-8" />
                  <h2 className="text-2xl font-bold text-gray-900">{companyName} - Workforce Transformation Dashboard</h2>
                </div>
                <button
                  onClick={exportComprehensiveReport}
                  className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 flex items-center space-x-2"
                >
                  <Download className="w-4 h-4" />
                  <span>Export Full Report</span>
                </button>
              </div>
              <p className="text-gray-600 mb-4">AI Readiness Assessment & Reskilling Platform</p>
              
              {/* Organization Overview */}
              <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-semibold text-blue-900">Current Organization</h3>
                  <button
                    onClick={() => setActiveTab('organizations')}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 text-sm"
                  >
                    Manage Organizations
                  </button>
                </div>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="bg-white p-3 rounded border">
                    <div className="text-sm text-gray-600">Organization</div>
                    <div className="font-semibold text-gray-900">{currentOrganization?.name}</div>
                  </div>
                  <div className="bg-white p-3 rounded border">
                    <div className="text-sm text-gray-600">Departments</div>
                    <div className="font-semibold text-gray-900">{customDepartments.length + departmentStats.length}</div>
                  </div>
                  <div className="bg-white p-3 rounded border">
                    <div className="text-sm text-gray-600">Employees</div>
                    <div className="font-semibold text-gray-900">{customEmployees.length + employeeProfiles.length}</div>
                  </div>
                </div>
                <p className="text-xs text-blue-600 mt-3">
                  Switch organizations using the dropdown in the header. Each organization starts with empty departments and employees.
                </p>
              </div>
              
              <div className="grid md:grid-cols-4 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-sm border">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Total Employees</p>
                      <p className="text-3xl font-bold text-blue-600">{employeeProfiles.length + customEmployees.length}</p>
                    </div>
                    <Users className="w-10 h-10 text-blue-600" />
                  </div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm border">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">At Risk</p>
                      <p className="text-3xl font-bold text-red-600">148</p>
                    </div>
                    <AlertCircle className="w-10 h-10 text-red-600" />
                  </div>
                  <p className="text-xs text-red-600 mt-1">24% of workforce</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm border">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">In Training</p>
                      <p className="text-3xl font-bold text-orange-600">45</p>
                    </div>
                    <BookOpen className="w-10 h-10 text-orange-600" />
                  </div>
                  <div className="flex items-center mt-1">
                    <TrendingUp className="w-3 h-3 text-green-500 mr-1" />
                    <span className="text-xs text-green-600">+18% this month</span>
                  </div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm border">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">AI Ready</p>
                      <p className="text-3xl font-bold text-green-600">72%</p>
                    </div>
                    <CheckCircle className="w-10 h-10 text-green-600" />
                  </div>
                  <p className="text-xs text-green-600 mt-1">Company average</p>
                </div>
              </div>
            </div>

            {/* Department Overview */}
            <div className="grid lg:grid-cols-2 gap-8 mb-8">
              <div>
                <h3 className="text-lg font-semibold mb-4">Department AI Readiness Assessment</h3>
                <p className="text-gray-600 mb-4">Comprehensive evaluation of each department's preparedness for AI transformation</p>
                <DepartmentChart data={[...departmentStats, ...customDepartments]} />
              </div>
              
              {/* Upcoming Initiatives */}
              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <h3 className="text-lg font-semibold mb-4">Upcoming Training Initiatives</h3>
                <div className="space-y-4">
                  {upcomingInitiatives.map((initiative, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <h4 className="font-medium">{initiative.title}</h4>
                        <p className="text-sm text-gray-600">{initiative.department}</p>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center text-sm text-gray-500 mb-1">
                          <Calendar className="w-4 h-4 mr-1" />
                          {new Date(initiative.date).toLocaleDateString()}
                        </div>
                        <p className="text-sm font-medium">{initiative.participants} participants</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* ROI Assumptions & Methodology */}
            <div className="bg-white p-6 rounded-lg shadow-sm border mb-8">
              <h3 className="text-lg font-semibold mb-4">ROI Assumptions & Methodology</h3>
              <div className="grid lg:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Investment Assumptions</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                      <span className="font-medium">High Risk Training Cost</span>
                      <span className="font-bold text-blue-600">{formatCurrency(15000)}</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                      <span className="font-medium">Medium Risk Training Cost</span>
                      <span className="font-bold text-blue-600">{formatCurrency(10000)}</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                      <span className="font-medium">Low Risk Training Cost</span>
                      <span className="font-bold text-blue-600">{formatCurrency(5000)}</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                      <span className="font-medium">Infrastructure & Tools</span>
                      <span className="font-bold text-blue-600">{formatCurrency(50000)}</span>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Benefits Assumptions</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                      <span className="font-medium">Productivity Improvement</span>
                      <span className="font-bold text-green-600">+35%</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                      <span className="font-medium">Cost Reduction</span>
                      <span className="font-bold text-green-600">+25%</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                      <span className="font-medium">Innovation Capacity</span>
                      <span className="font-bold text-green-600">+40%</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                      <span className="font-medium">Employee Retention</span>
                      <span className="font-bold text-green-600">+20%</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">Methodology Notes</h4>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• ROI calculations based on 18-month transformation timeline</li>
                  <li>• Training costs include external programs, coaching, and certification</li>
                  <li>• Benefits measured through productivity metrics and cost savings</li>
                  <li>• Risk levels determined by current skill gaps and role criticality</li>
                </ul>
              </div>
            </div>

            {/* ROI Quadrant Matrix */}
            <div className="bg-white p-6 rounded-lg shadow-sm border mb-8">
              <h3 className="text-lg font-semibold mb-4">ROI Quadrant Matrix</h3>
              <p className="text-gray-600 mb-6">Investment vs. Risk Level Analysis</p>
              
              <div className="grid grid-cols-2 gap-4 max-w-2xl mx-auto">
                <div className="text-center">
                  <div className="text-xs text-gray-500 mb-2">LOW RISK</div>
                  <div className="text-xs text-gray-500 mb-1">HIGH INVESTMENT</div>
                  <div className="p-4 bg-yellow-100 border-2 border-yellow-300 rounded-lg">
                    <div className="text-lg font-bold text-yellow-800">Moderate ROI</div>
                    <div className="text-sm text-yellow-700">Expected: 150-200%</div>
                    <div className="text-xs text-yellow-600 mt-1">Long-term benefits</div>
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-xs text-gray-500 mb-2">HIGH RISK</div>
                  <div className="text-xs text-gray-500 mb-1">HIGH INVESTMENT</div>
                  <div className="p-4 bg-red-100 border-2 border-red-300 rounded-lg">
                    <div className="text-lg font-bold text-red-800">High ROI</div>
                    <div className="text-sm text-red-700">Expected: 300-400%</div>
                    <div className="text-xs text-red-600 mt-1">Immediate impact</div>
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-xs text-gray-500 mb-2">LOW RISK</div>
                  <div className="text-xs text-gray-500 mb-1">LOW INVESTMENT</div>
                  <div className="p-4 bg-green-100 border-2 border-green-300 rounded-lg">
                    <div className="text-lg font-bold text-green-800">Low ROI</div>
                    <div className="text-sm text-green-700">Expected: 50-100%</div>
                    <div className="text-xs text-green-600 mt-1">Maintenance focus</div>
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-xs text-gray-500 mb-2">HIGH RISK</div>
                  <div className="text-xs text-gray-500 mb-1">LOW INVESTMENT</div>
                  <div className="p-4 bg-orange-100 border-2 border-orange-300 rounded-lg">
                    <div className="text-lg font-bold text-orange-800">Medium ROI</div>
                    <div className="text-sm text-orange-700">Expected: 200-250%</div>
                    <div className="text-xs text-orange-600 mt-1">Strategic focus</div>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 text-center">
                <div className="text-sm text-gray-600">
                  <span className="font-medium">Legend:</span> Investment levels based on {selectedCurrency} currency
                </div>
              </div>
            </div>

            {/* Action Items */}
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <h3 className="text-lg font-semibold mb-4">Immediate Action Items</h3>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 bg-red-50 border-l-4 border-red-400 rounded">
                  <h4 className="font-medium text-red-800">High Priority</h4>
                  <p className="text-sm text-red-700 mt-1">35 Marketing employees need AI analytics training within 60 days</p>
                </div>
                <div className="p-4 bg-yellow-50 border-l-4 border-yellow-400 rounded">
                  <h4 className="font-medium text-yellow-800">Medium Priority</h4>
                  <p className="text-sm text-yellow-700 mt-1">Cloud computing skills gap across Engineering and Operations teams</p>
                </div>
                <div className="p-4 bg-blue-50 border-l-4 border-blue-400 rounded">
                  <h4 className="font-medium text-blue-800">Strategic</h4>
                  <p className="text-sm text-blue-700 mt-1">Develop AI governance framework and cross-functional collaboration protocols</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'skills' && (
          <div>
            <div className="mb-8">
              <div className="flex justify-between items-center mb-2">
                <h2 className="text-2xl font-bold text-gray-900">Skills Gap Analysis</h2>
                <button
                  onClick={exportSkillsGapReport}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2"
                >
                  <Download className="w-4 h-4" />
                  <span>Export Skills Report</span>
                </button>
              </div>
              <p className="text-gray-600">Current skill levels vs. AI economy requirements</p>
            </div>

            <SkillsGapChart data={skillsGapData} title="Critical Skills Assessment" />

            {/* Departmental Risk Analysis */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold mb-4">Departmental Risk Analysis</h3>
              <div className="grid md:grid-cols-2 gap-6">
                {[...departmentStats, ...customDepartments].map((dept, index) => (
                  <DepartmentalRiskAnalysis key={index} departmentName={dept.name} />
                ))}
              </div>
            </div>

            {/* Skills Development Recommendations */}
            <div className="grid lg:grid-cols-2 gap-8">
              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <h3 className="text-lg font-semibold mb-4">Recommended Training Paths</h3>
                <div className="space-y-4">
                  <div className="p-4 border-l-4 border-red-500 bg-red-50">
                    <h4 className="font-semibold text-red-800">Immediate (0-3 months)</h4>
                    <ul className="text-sm text-red-700 mt-2 space-y-1">
                      <li>• AI/ML Fundamentals for all departments</li>
                      <li>• Data Analysis Bootcamp for Marketing/Sales</li>
                      <li>• Automation Tools Workshop for Operations</li>
                    </ul>
                  </div>
                  <div className="p-4 border-l-4 border-yellow-500 bg-yellow-50">
                    <h4 className="font-semibold text-yellow-800">Medium-term (3-6 months)</h4>
                    <ul className="text-sm text-yellow-700 mt-2 space-y-1">
                      <li>• Cloud Computing Certification for Engineering</li>
                      <li>• Advanced Analytics for Finance</li>
                      <li>• AI-powered Customer Intelligence for Sales</li>
                    </ul>
                  </div>
                  <div className="p-4 border-l-4 border-green-500 bg-green-50">
                    <h4 className="font-semibold text-green-800">Strategic (6+ months)</h4>
                    <ul className="text-sm text-green-700 mt-2 space-y-1">
                      <li>• AI Leadership Development Program</li>
                      <li>• Cross-functional AI Project Management</li>
                      <li>• Ethical AI and Governance Training</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <h3 className="text-lg font-semibold mb-4">Skills Investment ROI</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                    <span className="font-medium">Training Investment</span>
                    <span className="text-lg font-bold text-blue-600">$250,000</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                    <span className="font-medium">Expected Productivity Gain</span>
                    <span className="text-lg font-bold text-green-600">+35%</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                    <span className="font-medium">Cost Savings (18 months)</span>
                    <span className="text-lg font-bold text-green-600">$750,000</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-green-100 rounded border border-green-200">
                    <span className="font-bold text-green-800">Net ROI</span>
                    <span className="text-xl font-bold text-green-600">300%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'employees' && (
          <div>
            <div className="mb-8">
              <div className="flex justify-between items-center mb-2">
                <div className="flex items-center space-x-3">
                  <img src="/Images/aVontade-logo.svg" alt="Avontade PDS Logo" className="w-8 h-8" />
                  <h2 className="text-2xl font-bold text-gray-900">Employee Skill Profiles</h2>
                </div>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => setShowAddGroupForm(true)}
                    className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 flex items-center space-x-2"
                  >
                    <Users className="w-4 h-4" />
                    <span>Add Group</span>
                  </button>
                  <button
                    onClick={exportEmployeeReport}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2"
                  >
                    <Download className="w-4 h-4" />
                    <span>Export Employee Report</span>
                  </button>
                </div>
              </div>
              <p className="text-gray-600">Individual assessment and development tracking</p>
            </div>

            {/* Employee Sorting and Organization Controls */}
            <div className="mb-6 bg-white p-4 rounded-lg shadow-sm border">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <label className="text-sm font-medium text-gray-700">Sort By:</label>
                    <select
                      value={employeeSortBy}
                      onChange={(e) => setEmployeeSortBy(e.target.value)}
                      className="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="name">Name</option>
                      <option value="department">Department</option>
                      <option value="riskLevel">Risk Level</option>
                      <option value="progress">Progress</option>
                      <option value="role">Role</option>
                    </select>
                  </div>
                  <div className="flex items-center space-x-2">
                    <label className="text-sm font-medium text-gray-700">Order:</label>
                    <select
                      value={employeeSortOrder}
                      onChange={(e) => setEmployeeSortOrder(e.target.value)}
                      className="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="asc">Ascending</option>
                      <option value="desc">Descending</option>
                    </select>
                  </div>
                  <div className="flex items-center space-x-2">
                    <label className="text-sm font-medium text-gray-700">View:</label>
                    <select
                      value={employeeViewMode}
                      onChange={(e) => setEmployeeViewMode(e.target.value)}
                      className="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="grid">Grid View</option>
                      <option value="department">By Department</option>
                      <option value="organization">Organization Chart</option>
                    </select>
                  </div>
                </div>
                <div className="text-sm text-gray-600">
                  {sortedEmployees.length} employees • {new Set(sortedEmployees.map(emp => emp.department)).size} departments
                </div>
              </div>
            </div>

            {/* Employee Display Based on View Mode */}
            {employeeViewMode === 'grid' && (
              <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {sortedEmployees.map((employee) => (
                  <div key={employee.id} className="bg-white p-6 rounded-lg shadow-sm border hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-semibold text-gray-900">{employee.name}</h3>
                        <p className="text-sm text-gray-600">{employee.role}</p>
                        <p className="text-xs text-gray-500">{employee.department}</p>
                      </div>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        employee.riskLevel === 'high' ? 'bg-red-100 text-red-700' :
                        employee.riskLevel === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-green-100 text-green-700'
                      }`}>
                        {employee.riskLevel} risk
                      </span>
                    </div>

                    <div className="mb-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium">Reskilling Progress</span>
                        <span className="text-sm text-gray-600">{employee.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            employee.progress >= 70 ? 'bg-green-500' :
                            employee.progress >= 40 ? 'bg-yellow-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${employee.progress}%` }}
                        ></div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <h4 className="text-sm font-medium text-green-700 mb-1">Current Skills</h4>
                        <div className="flex flex-wrap gap-1">
                          {employee.currentSkills.map((skill, index) => (
                            <span key={index} className="px-2 py-1 text-xs bg-green-100 text-green-700 rounded">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-orange-700 mb-1">Skills to Develop</h4>
                        <div className="flex flex-wrap gap-1">
                          {employee.missingSkills.map((skill, index) => (
                            <span key={index} className="px-2 py-1 text-xs bg-orange-100 text-orange-700 rounded">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => setSelectedEmployee(employee)}
                      className="mt-4 w-full bg-blue-600 text-white py-2 px-4 rounded text-sm hover:bg-blue-700 transition"
                    >
                      View Development Plan
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Department View */}
            {employeeViewMode === 'department' && (
              <div className="space-y-8">
                {Object.entries(employeesByDepartment).map(([deptName, employees]) => (
                  <div key={deptName} className="bg-white rounded-lg shadow-sm border overflow-hidden">
                    <div className="bg-gray-50 px-6 py-4 border-b">
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold text-gray-900">{deptName}</h3>
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <span>{employees.length} employees</span>
                          <span>•</span>
                          <span>{employees.filter(emp => emp.riskLevel === 'high').length} high risk</span>
                          <span>•</span>
                          <span>{employees.filter(emp => emp.progress > 0).length} in training</span>
                        </div>
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-4">
                        {employees.map((employee) => (
                          <div key={employee.id} className="bg-gray-50 p-4 rounded-lg border">
                            <div className="flex items-start justify-between mb-3">
                              <div>
                                <h4 className="font-medium text-gray-900">{employee.name}</h4>
                                <p className="text-sm text-gray-600">{employee.role}</p>
                              </div>
                              <span className={`px-2 py-1 text-xs rounded-full ${
                                employee.riskLevel === 'high' ? 'bg-red-100 text-red-700' :
                                employee.riskLevel === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                                'bg-green-100 text-green-700'
                              }`}>
                                {employee.riskLevel} risk
                              </span>
                            </div>
                            <div className="mb-3">
                              <div className="flex justify-between items-center mb-1">
                                <span className="text-xs text-gray-600">Progress</span>
                                <span className="text-xs font-medium">{employee.progress}%</span>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-1.5">
                                <div 
                                  className={`h-1.5 rounded-full ${
                                    employee.progress >= 70 ? 'bg-green-500' :
                                    employee.progress >= 40 ? 'bg-yellow-500' : 'bg-red-500'
                                  }`}
                                  style={{ width: `${employee.progress}%` }}
                                ></div>
                              </div>
                            </div>
                            <button
                              onClick={() => setSelectedEmployee(employee)}
                              className="w-full bg-blue-600 text-white py-2 px-3 rounded text-xs hover:bg-blue-700 transition"
                            >
                              View Details
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Organization Chart View */}
            {employeeViewMode === 'organization' && (
              <div className="bg-white rounded-lg shadow-sm border p-6">
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Organizational Structure</h3>
                  <p className="text-gray-600">Hierarchical view of departments and employee distribution</p>
                </div>
                
                <div className="space-y-6">
                  {Object.entries(employeesByDepartment).map(([deptName, employees]) => {
                    const deptStats = {
                      total: employees.length,
                      highRisk: employees.filter(emp => emp.riskLevel === 'high').length,
                      mediumRisk: employees.filter(emp => emp.riskLevel === 'medium').length,
                      lowRisk: employees.filter(emp => emp.riskLevel === 'low').length,
                      inTraining: employees.filter(emp => emp.progress > 0).length,
                      avgProgress: Math.round(employees.reduce((sum, emp) => sum + emp.progress, 0) / employees.length)
                    };
                    
                    return (
                      <div key={deptName} className="border border-gray-200 rounded-lg overflow-hidden">
                        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-4 py-3 border-b">
                          <div className="flex items-center justify-between">
                            <h4 className="font-semibold text-gray-900">{deptName}</h4>
                            <div className="flex items-center space-x-3 text-sm">
                              <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full">
                                {deptStats.total} employees
                              </span>
                              <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full">
                                {deptStats.avgProgress}% avg progress
                              </span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="p-4">
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                            <div className="text-center p-3 bg-red-50 rounded">
                              <div className="text-lg font-bold text-red-600">{deptStats.highRisk}</div>
                              <div className="text-xs text-red-600">High Risk</div>
                            </div>
                            <div className="text-center p-3 bg-yellow-50 rounded">
                              <div className="text-lg font-bold text-yellow-600">{deptStats.mediumRisk}</div>
                              <div className="text-xs text-yellow-600">Medium Risk</div>
                            </div>
                            <div className="text-center p-3 bg-green-50 rounded">
                              <div className="text-lg font-bold text-green-600">{deptStats.lowRisk}</div>
                              <div className="text-xs text-green-600">Low Risk</div>
                            </div>
                            <div className="text-center p-3 bg-blue-50 rounded">
                              <div className="text-lg font-bold text-blue-600">{deptStats.inTraining}</div>
                              <div className="text-xs text-blue-600">In Training</div>
                            </div>
                          </div>
                          
                          <div className="space-y-2">
                            {employees.slice(0, 5).map((employee) => (
                              <div key={employee.id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                                <div className="flex items-center space-x-3">
                                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                                    <span className="text-sm font-medium text-blue-600">
                                      {employee.name.charAt(0)}
                                    </span>
                                  </div>
                                  <div>
                                    <div className="font-medium text-sm text-gray-900">{employee.name}</div>
                                    <div className="text-xs text-gray-600">{employee.role}</div>
                                  </div>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <span className={`px-2 py-1 text-xs rounded-full ${
                                    employee.riskLevel === 'high' ? 'bg-red-100 text-red-700' :
                                    employee.riskLevel === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                                    'bg-green-100 text-green-700'
                                  }`}>
                                    {employee.riskLevel}
                                  </span>
                                  <span className="text-xs text-gray-500">{employee.progress}%</span>
                                </div>
                              </div>
                            ))}
                            {employees.length > 5 && (
                              <div className="text-center py-2 text-sm text-gray-500">
                                +{employees.length - 5} more employees
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Employee Detail Modal */}
            {selectedEmployee && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                <div className="bg-white rounded-lg p-6 max-w-2xl w-full max-h-96 overflow-y-auto">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h2 className="text-xl font-bold">{selectedEmployee.name}</h2>
                      <p className="text-gray-600">{selectedEmployee.role} - {selectedEmployee.department}</p>
                    </div>
                    <button
                      onClick={() => setSelectedEmployee(null)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      ×
                    </button>
                  </div>
                  <div className="space-y-4">
                    <div className="p-4 bg-blue-50 rounded">
                      <h3 className="font-semibold text-blue-800 mb-2">Recommended Development Path</h3>
                      <ul className="text-sm space-y-1">
                        <li>• AI Fundamentals Course (4 weeks)</li>
                        <li>• Department-specific AI applications (6 weeks)</li>
                        <li>• Hands-on project with mentorship (8 weeks)</li>
                        <li>• Advanced certification program (12 weeks)</li>
                      </ul>
                    </div>
                    <div className="p-4 bg-gray-50 rounded">
                      <h3 className="font-semibold mb-2">Timeline & Milestones</h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Month 1-2: Foundation Building</span>
                          <span className="text-blue-600">In Progress</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Month 3-4: Practical Application</span>
                          <span className="text-gray-500">Planned</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Month 5-6: Certification & Assessment</span>
                          <span className="text-gray-500">Planned</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Add Group Form Modal */}
            {showAddGroupForm && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold text-gray-900">Add Employee Group</h3>
                    <button
                      onClick={() => setShowAddGroupForm(false)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                  
                  <form onSubmit={handleAddGroup} className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Group Name</label>
                        <input
                          type="text"
                          value={newGroup.groupName}
                          onChange={(e) => setNewGroup(prev => ({ ...prev, groupName: e.target.value }))}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="e.g., Marketing Team, Dev Squad"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
                        <select
                          value={newGroup.department}
                          onChange={(e) => setNewGroup(prev => ({ ...prev, department: e.target.value }))}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                          required
                        >
                          <option value="">Select Department</option>
                          {[...departmentStats, ...customDepartments].map(dept => (
                            <option key={dept.name} value={dept.name}>{dept.name}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                        <input
                          type="text"
                          value={newGroup.role}
                          onChange={(e) => setNewGroup(prev => ({ ...prev, role: e.target.value }))}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="e.g., Marketing Specialist, Developer"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Risk Level</label>
                        <select
                          value={newGroup.riskLevel}
                          onChange={(e) => setNewGroup(prev => ({ ...prev, riskLevel: e.target.value }))}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="low">Low Risk</option>
                          <option value="medium">Medium Risk</option>
                          <option value="high">High Risk</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Group Size: {newGroup.groupSize} employees</label>
                      <input
                        type="range"
                        min="2"
                        max="50"
                        value={newGroup.groupSize}
                        onChange={(e) => setNewGroup(prev => ({ ...prev, groupSize: parseInt(e.target.value) }))}
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                      />
                      <div className="flex justify-between text-xs text-gray-500 mt-1">
                        <span>2</span>
                        <span>50</span>
                      </div>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Current Skills (comma-separated)</label>
                        <input
                          type="text"
                          value={newGroup.currentSkills}
                          onChange={(e) => setNewGroup(prev => ({ ...prev, currentSkills: e.target.value }))}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="e.g., Python, React, Communication"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Missing Skills (comma-separated)</label>
                        <input
                          type="text"
                          value={newGroup.missingSkills}
                          onChange={(e) => setNewGroup(prev => ({ ...prev, missingSkills: e.target.value }))}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="e.g., AI/ML, Cloud Computing"
                        />
                      </div>
                    </div>

                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h4 className="font-medium text-blue-900 mb-2">Group Preview</h4>
                      <p className="text-sm text-blue-700">
                        This will create <strong>{newGroup.groupSize}</strong> employees named "{newGroup.groupName} 1", "{newGroup.groupName} 2", etc.
                        <br />
                        All will have the same department, role, and skills but with varying progress levels.
                      </p>
                    </div>
                    
                    <div className="flex justify-end space-x-3 pt-4">
                      <button
                        type="button"
                        onClick={() => setNewGroup({ 
                          groupName: '', 
                          department: '', 
                          role: '', 
                          currentSkills: '', 
                          missingSkills: '', 
                          groupSize: 5, 
                          riskLevel: 'medium' 
                        })}
                        className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                      >
                        Clear Form
                      </button>
                      <button
                        type="submit"
                        className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                      >
                        Add {newGroup.groupSize} Employees
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'consultant' && (
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-lg shadow-sm border">
              <div className="p-6 border-b">
                <h2 className="text-2xl font-bold mb-2">AI Workforce Consultant</h2>
                <p className="text-gray-600">Get strategic guidance on workforce transformation and reskilling initiatives</p>
              </div>

              <div className="p-6 border-b bg-gray-50">
                <h3 className="font-semibold mb-3">Ask about:</h3>
                <div className="grid md:grid-cols-2 gap-2">
                  {companyQuestions.map((q, index) => (
                    <button
                      key={index}
                      onClick={() => setQuestion(q)}
                      className="bg-white border border-gray-300 px-3 py-2 rounded-lg text-sm text-left hover:bg-gray-50 transition"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>

              <div className="h-96 overflow-y-auto p-6">
                {chatHistory.length === 0 ? (
                  <div className="text-center text-gray-500 mt-20">
                    <Bot className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                    <p>Ask me anything about your workforce transformation strategy!</p>
                    <p className="text-sm mt-2">I can help with skills analysis, training recommendations, and implementation planning.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {chatHistory.map((message, index) => (
                      <div key={index} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-lg px-4 py-3 rounded-lg ${
                          message.type === 'user' 
                            ? 'bg-blue-600 text-white' 
                            : 'bg-gray-100 text-gray-800'
                        }`}>
                          <div className="flex items-start space-x-2">
                            {message.type === 'ai' && <Bot className="w-5 h-5 mt-1 flex-shrink-0" />}
                            <div className="flex-1">
                              <p className="text-sm">{message.content}</p>
                              <p className="text-xs opacity-70 mt-1">
                                {message.timestamp.toLocaleTimeString()}
                              </p>
                            </div>
                            {message.type === 'user' && <User className="w-5 h-5 mt-1 flex-shrink-0" />}
                          </div>
                        </div>
                      </div>
                    ))}
                    {isLoading && (
                      <div className="flex justify-start">
                        <div className="bg-gray-100 text-gray-800 px-4 py-3 rounded-lg">
                          <div className="flex items-center space-x-2">
                            <Bot className="w-5 h-5" />
                            <div className="flex space-x-1">
                              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="p-6 border-t">
                <div className="flex space-x-4">
                  <input
                    type="text"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleQuestionSubmit()}
                    placeholder="Ask about workforce transformation strategies..."
                    className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    disabled={isLoading}
                  />
                  <button
                    onClick={handleQuestionSubmit}
                    disabled={isLoading || !question.trim()}
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* New Add Employee Tab */}
        {activeTab === 'add-employee' && (
          <div>
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Add New Employee</h2>
              <p className="text-gray-600">Create new employee profiles for workforce planning</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <form onSubmit={handleAddEmployee} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input
                      type="text"
                      value={newEmployee.name}
                      onChange={(e) => setNewEmployee(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
                    <select
                      value={newEmployee.department}
                      onChange={(e) => setNewEmployee(prev => ({ ...prev, department: e.target.value }))}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    >
                      <option value="">Select Department</option>
                      {[...departmentStats, ...customDepartments].map(dept => (
                        <option key={dept.name} value={dept.name}>{dept.name}</option>
                      ))}
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Role/Position</label>
                  <input
                    type="text"
                    value={newEmployee.role}
                    onChange={(e) => setNewEmployee(prev => ({ ...prev, role: e.target.value }))}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Current Skills (comma-separated)</label>
                    <input
                      type="text"
                      value={newEmployee.currentSkills}
                      onChange={(e) => setNewEmployee(prev => ({ ...prev, currentSkills: e.target.value }))}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="e.g., Python, React, Communication"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Skills to Develop (comma-separated)</label>
                    <input
                      type="text"
                      value={newEmployee.missingSkills}
                      onChange={(e) => setNewEmployee(prev => ({ ...prev, missingSkills: e.target.value }))}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="e.g., AI/ML, Cloud Computing"
                    />
                  </div>
                </div>
                
                <div className="flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => setNewEmployee({ name: '', department: '', role: '', currentSkills: '', missingSkills: '' })}
                    className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                  >
                    Clear Form
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    Add Employee
                  </button>
                </div>
              </form>
            </div>

            {/* Display custom employees */}
            {customEmployees.length > 0 && (
              <div className="mt-8">
                <h3 className="text-lg font-semibold mb-4">Recently Added Employees</h3>
                <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
                  {customEmployees.map((employee) => (
                    <div key={employee.id} className="bg-white p-4 rounded-lg shadow-sm border">
                      <h4 className="font-semibold">{employee.name}</h4>
                      <p className="text-sm text-gray-600">{employee.role} - {employee.department}</p>
                      <div className="mt-2">
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          employee.riskLevel === 'high' ? 'bg-red-100 text-red-700' :
                          employee.riskLevel === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-green-100 text-green-700'
                        }`}>
                          {employee.riskLevel} risk
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* New Add Department Tab */}
        {activeTab === 'add-department' && (
          <div>
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Add New Department</h2>
              <p className="text-gray-600">Create new departments for organizational expansion</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <form onSubmit={handleAddDepartment} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Department Name</label>
                    <input
                      type="text"
                      value={newDepartment.name}
                      onChange={(e) => setNewDepartment(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Total Employees</label>
                    <input
                      type="number"
                      value={newDepartment.totalEmployees}
                      onChange={(e) => setNewDepartment(prev => ({ ...prev, totalEmployees: e.target.value }))}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea
                    value={newDepartment.description}
                    onChange={(e) => setNewDepartment(prev => ({ ...prev, description: e.target.value }))}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows="3"
                    placeholder="Enter department description"
                  ></textarea>
                </div>
                
                <div className="flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => setNewDepartment({ name: '', totalEmployees: '', description: '' })}
                    className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                  >
                    Clear Form
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    Add Department
                  </button>
                </div>
              </form>
            </div>

            {/* Display custom departments */}
            {customDepartments.length > 0 && (
              <div className="mt-8">
                <h3 className="text-lg font-semibold mb-4">Recently Added Departments</h3>
                <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
                  {customDepartments.map((department) => (
                    <div key={department.name} className="bg-white p-4 rounded-lg shadow-sm border">
                      <h4 className="font-semibold">{department.name}</h4>
                      <p className="text-sm text-gray-600">{department.total} total employees</p>
                      <div className="mt-2">
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          department.atRisk > 0 ? 'bg-red-100 text-red-700' :
                          department.reskilled > 0 ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'
                        }`}>
                          {department.atRisk > 0 ? `${department.atRisk} at risk` : `${department.reskilled} in training`}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Organizations Tab */}
        {activeTab === 'organizations' && (
          <div className="max-w-6xl mx-auto">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Organization Management</h2>
              <p className="text-gray-600">Manage multiple client organizations and their workforce assessments</p>
            </div>

            {/* Add New Organization */}
            <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
              <h3 className="text-lg font-semibold mb-4">Add New Organization</h3>
              <form onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.target);
                addOrganization({
                  name: formData.get('orgName'),
                  description: formData.get('orgDescription')
                });
                e.target.reset();
              }} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Organization Name</label>
                    <input
                      type="text"
                      name="orgName"
                      required
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter organization name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <input
                      type="text"
                      name="orgDescription"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Brief description of the organization"
                    />
                  </div>
                </div>
                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
                  >
                    Add Organization
                  </button>
                </div>
              </form>
            </div>

            {/* Organization List */}
            <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
              <div className="px-6 py-4 border-b bg-gray-50">
                <h3 className="text-lg font-semibold text-gray-900">All Organizations</h3>
              </div>
              <div className="divide-y divide-gray-200">
                {organizations.map((org) => (
                  <div key={org.id} className="p-6 hover:bg-gray-50">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3">
                          <h4 className="text-lg font-semibold text-gray-900">{org.name}</h4>
                          {org.id === currentOrganizationId && (
                            <span className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded-full">
                              Active
                            </span>
                          )}
                        </div>
                        <p className="text-gray-600 mt-1">{org.description}</p>
                        <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                          <span>Created: {org.createdAt.toLocaleDateString()}</span>
                          <span>•</span>
                          <span>ID: {org.id}</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        {org.id !== currentOrganizationId && (
                          <button
                            onClick={() => switchOrganization(org.id)}
                            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 text-sm"
                          >
                            Switch To
                          </button>
                        )}
                        {organizations.length > 1 && (
                          <button
                            onClick={() => deleteOrganization(org.id)}
                            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 text-sm"
                          >
                            Delete
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Organization Features */}
            <div className="mt-8 grid md:grid-cols-2 gap-6">
              <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
                <h4 className="text-lg font-semibold text-blue-900 mb-3">Multi-Organization Benefits</h4>
                <ul className="space-y-2 text-blue-800">
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">•</span>
                    <span>Separate data for each client organization</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">•</span>
                    <span>Independent departments and employee profiles</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">•</span>
                    <span>Organization-specific reports and exports</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">•</span>
                    <span>Easy switching between client assessments</span>
                  </li>
                </ul>
              </div>
              <div className="bg-green-50 rounded-lg p-6 border border-green-200">
                <h4 className="text-lg font-semibold text-green-900 mb-3">Data Isolation</h4>
                <ul className="space-y-2 text-green-800">
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">•</span>
                    <span>Each organization starts with empty data</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">•</span>
                    <span>No cross-contamination between clients</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">•</span>
                    <span>Secure client data separation</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">•</span>
                    <span>Professional consulting platform</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* About Us Tab */}
        {activeTab === 'about' && (
          <div className="max-w-6xl mx-auto">
            {/* Hero Section */}
            <div className="text-center mb-16">
              <div className="mb-8">
                <img src="/Images/aVontade-logo.svg" alt="Avontade PDS Logo" className="w-32 h-32 mx-auto mb-6" />
              </div>
              <h1 className="text-4xl font-bold text-gray-900 mb-6">Avontade PDS</h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Empowering organizations through strategic workforce transformation and AI readiness assessment. 
                We bridge the gap between current capabilities and future requirements in the Fourth Industrial Revolution.
              </p>
            </div>

            {/* Company Overview */}
            <div className="bg-white rounded-lg shadow-sm border p-8 mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Company Overview</h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Avontade PDS is a leading workforce intelligence and reskilling platform provider, specializing in 
                helping organizations navigate the complex landscape of digital transformation. Our comprehensive 
                assessment tools and strategic guidance enable businesses to identify skill gaps, implement targeted 
                training programs, and achieve sustainable competitive advantages.
              </p>
              <div className="grid md:grid-cols-3 gap-6 mt-8">
                <div className="text-center p-6 bg-blue-50 rounded-lg">
                  <Target className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Strategic Focus</h3>
                  <p className="text-gray-600">AI readiness assessment and workforce transformation planning</p>
                </div>
                <div className="text-center p-6 bg-green-50 rounded-lg">
                  <Users className="w-12 h-12 text-green-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Human-Centric</h3>
                  <p className="text-gray-600">People-first approach to technology adoption and skill development</p>
                </div>
                <div className="text-center p-6 bg-purple-50 rounded-lg">
                  <TrendingUp className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Results-Driven</h3>
                  <p className="text-gray-600">Measurable outcomes and ROI-focused transformation strategies</p>
                </div>
              </div>
            </div>

            {/* Core Services */}
            <div className="bg-white rounded-lg shadow-sm border p-8 mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Core Services</h2>
              <div className="grid lg:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Workforce Intelligence Platform</h3>
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span>Comprehensive skills gap analysis and assessment</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span>AI readiness evaluation and risk assessment</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span>Personalized reskilling roadmaps and training plans</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span>ROI calculation and transformation metrics</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Strategic Consulting</h3>
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span>Digital transformation strategy development</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span>Change management and organizational readiness</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span>Technology adoption and implementation support</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span>Performance measurement and continuous improvement</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* 4IR Gateway */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg p-8 mb-12">
              <h2 className="text-3xl font-bold mb-6">4IR Gateway - Your Bridge to the Future</h2>
              <p className="text-xl mb-8 leading-relaxed">
                The Fourth Industrial Revolution is reshaping industries at an unprecedented pace. Our platform 
                serves as your gateway to understanding, preparing for, and thriving in this new era of 
                technological advancement.
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-xl font-semibold mb-3">Understanding the Challenge</h3>
                  <p className="text-blue-100">
                    Rapid technological change creates skill obsolescence, requiring organizations to continuously 
                    adapt their workforce capabilities to remain competitive and relevant.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-3">Our Solution</h3>
                  <p className="text-blue-100">
                    Comprehensive assessment, strategic planning, and systematic reskilling that transforms 
                    challenges into opportunities for growth and innovation.
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div className="bg-white rounded-lg shadow-sm border p-8 mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Contact Information</h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Get in Touch</h3>
                  <div className="space-y-3 text-gray-700">
                    <p className="flex items-center">
                      <MessageSquare className="w-5 h-5 text-blue-600 mr-3" />
                      <span>info@avontadepds.com</span>
                    </p>
                    <p className="flex items-center">
                      <Phone className="w-5 h-5 text-blue-600 mr-3" />
                      <span>+1 (555) 123-4567</span>
                    </p>
                    <p className="flex items-center">
                      <MapPin className="w-5 h-5 text-blue-600 mr-3" />
                      <span>Innovation District, Tech Hub</span>
                    </p>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Ready to Transform?</h3>
                  <p className="text-gray-700 mb-6">
                    Start your workforce transformation journey today. Our platform provides the insights, 
                    tools, and guidance you need to succeed in the AI-driven economy.
                  </p>
                  <button
                    onClick={() => setActiveTab('dashboard')}
                    className="bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors"
                  >
                    Start Assessment
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
      
      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-lg font-semibold mb-2">Produced by Avontade PDS</p>
            <p className="text-gray-300 text-sm">Professional Workforce Intelligence & Transformation Solutions</p>
            <div className="mt-4 flex justify-center space-x-6 text-sm text-gray-400">
              <span>© 2025 Avontade PDS</span>
              <span>•</span>
              <span>All Rights Reserved</span>
              <span>•</span>
              <span>Enterprise Solutions</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}