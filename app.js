/* ============================================================
   AWS Career OS — app.js
   All data, state management, persistence, PWA logic
   ============================================================ */

'use strict';

/* ---- DATA ---------------------------------------------------------------- */

const PHASES = [
  {
    n: 0, dates: 'Jun–Jul 2025', label: 'Phase 0',
    theme: 'Foundation Boot Camp', cert: '—', status: 'done',
    detail: 'Linux, networking, cloud concepts, AWS account, Notion OS deployed, automation live',
    tags: ['Linux', 'Networking', 'Cloud Concepts', 'AWS Account', 'Notion OS']
  },
  {
    n: 1, dates: 'Aug–Sep 2025', label: 'Phase 1',
    theme: 'AWS Cloud Practitioner', cert: 'CLF-C02', status: 'done',
    detail: 'Cloud concepts, Shared Responsibility, pricing models, Well-Architected Framework',
    tags: ['CLF-C02', 'Pricing Models', 'WAF', 'Billing']
  },
  {
    n: 2, dates: 'Oct 2025–Feb 2026', label: 'Phase 2',
    theme: 'Solutions Architect Associate', cert: 'SAA-C03', status: 'done',
    detail: 'VPC, EC2, S3, IAM, RDS, Lambda, CloudFormation, monitoring, security',
    tags: ['SAA-C03', 'VPC', 'EC2', 'Lambda', 'CloudFormation']
  },
  {
    n: 3, dates: 'Mar–May 2026', label: 'Phase 3',
    theme: 'SysOps Administrator', cert: 'SOA-C02', status: 'done',
    detail: 'SSM, CloudTrail, Config, DR patterns, Elastic Beanstalk, cost optimisation',
    tags: ['SOA-C02', 'SSM', 'Config', 'DR', 'Cost']
  },
  {
    n: 4, dates: 'Jun–Sep 2026', label: 'Phase 4',
    theme: 'Advanced Engineering', cert: '—', status: 'current',
    detail: 'Terraform IaC, GitHub Actions CI/CD, Python boto3, Transit Gateway, Security hardening, Consulting skills',
    tags: ['Terraform', 'CI/CD', 'Python', 'TGW', 'Security', 'Consulting']
  },
  {
    n: 5, dates: 'Oct–Nov 2026', label: 'Phase 5',
    theme: 'SA Professional', cert: 'SAP-C02', status: 'upcoming',
    detail: 'Organizations, Control Tower, migrations, data analytics, advanced networking, hybrid architectures',
    tags: ['SAP-C02', 'Organizations', 'Migrations', 'Data Lake', 'Hybrid']
  },
  {
    n: 6, dates: 'Dec 2026–Mar 2027', label: 'Phase 6',
    theme: 'Job Search → Hired', cert: '—', status: 'upcoming',
    detail: '60+ applications, technical interviews, architecture presentations, offers, negotiation, signed',
    tags: ['Applications', 'Interviews', 'Architecture', 'Offers', 'Hired']
  }
];

const CERTS = [
  {
    n: 1, code: 'CLF-C02', name: 'Cloud Practitioner',
    status: 'passed', cost: '$100', hours: '40h', target: 'Sep 2025', pass: '700/1000',
    course: 'Stephane Maarek (Udemy $14.99) or FreeCodeCamp (free)',
    value: 'Admission ticket — shows commitment to the learning path. Not sufficient alone for London roles.',
    pct: 100, color: '#10B981'
  },
  {
    n: 2, code: 'SAA-C03', name: 'Solutions Architect Associate',
    status: 'passed', cost: '$150', hours: '90h', target: 'Feb 2026', pass: '720/1000',
    course: 'Adrian Cantrill (cantrill.io £40 — best quality) or Stephane Maarek ($14.99)',
    value: 'Most valuable cert. Required for 80% of London cloud roles. +£5–10k salary vs CCP alone.',
    pct: 100, color: '#10B981'
  },
  {
    n: 3, code: 'SOA-C02', name: 'SysOps Administrator Associate',
    status: 'passed', cost: '$150', hours: '85h', target: 'May 2026', pass: '720/1000',
    course: 'Stephane Maarek SysOps (Udemy) + AWS Skill Builder official labs',
    value: 'Operational credibility — MSPs and consulting firms specifically value this cert. Shows you can run infrastructure, not just design it.',
    pct: 100, color: '#10B981'
  },
  {
    n: 4, code: 'SAP-C02', name: 'Solutions Architect Professional',
    status: 'active', cost: '$300', hours: '120h', target: 'Nov 2026', pass: '750/1000',
    course: 'Adrian Cantrill SAP-C02 (cantrill.io £40) — no close second exists for this cert',
    value: 'Senior-level credential. Required for Big 4 consulting roles. +£15–20k salary vs SAA alone.',
    pct: 0, color: '#2563EB'
  }
];

const PROJECTS = [
  { n: 1,  name: 'AWS Account Hardening + IAM Baseline',        cat: 'B', svcs: 'IAM, CloudTrail, Config, GuardDuty',                       status: 'done',     tf: false },
  { n: 2,  name: 'Static Website — S3 + CloudFront + Route 53', cat: 'B', svcs: 'S3, CloudFront, ACM, Route 53',                             status: 'done',     tf: false },
  { n: 3,  name: 'Linux Server Management on EC2',              cat: 'B', svcs: 'EC2, EBS, CloudWatch Agent',                                status: 'done',     tf: false },
  { n: 4,  name: 'VPC Three-Tier Network from Scratch',         cat: 'B', svcs: 'VPC, IGW, NAT, SGs, NACLs, Flow Logs',                     status: 'done',     tf: true  },
  { n: 5,  name: 'Highly Available Web Application',           cat: 'B', svcs: 'EC2, ALB, ASG, RDS Multi-AZ, CloudWatch',                  status: 'done',     tf: false },
  { n: 6,  name: 'Serverless REST API',                         cat: 'I', svcs: 'Lambda, API Gateway, DynamoDB, Cognito, X-Ray',             status: 'done',     tf: false },
  { n: 7,  name: 'CloudFormation Multi-Stack Infrastructure',   cat: 'I', svcs: 'CloudFormation, nested stacks, SSM',                       status: 'done',     tf: false },
  { n: 8,  name: 'Monitoring + Automated Remediation',          cat: 'I', svcs: 'CloudWatch, SNS, Lambda, EventBridge',                     status: 'done',     tf: false },
  { n: 9,  name: 'Automated DR Runbook (Cross-Region)',         cat: 'I', svcs: 'AWS Backup, RDS, EC2, SSM Automation',                     status: 'done',     tf: false },
  { n: 10, name: 'Cost Optimisation Audit + Business Case',     cat: 'I', svcs: 'Cost Explorer, Trusted Advisor, Compute Optimizer',        status: 'done',     tf: false },
  { n: 11, name: 'SSM Patch Management Fleet',                  cat: 'I', svcs: 'Systems Manager, EC2 fleet, CloudWatch',                   status: 'done',     tf: false },
  { n: 12, name: 'S3 Compliance Architecture',                  cat: 'I', svcs: 'S3, Object Lock, Macie, Config, KMS',                      status: 'done',     tf: false },
  { n: 13, name: 'Terraform Three-Tier IaC',                    cat: 'A', svcs: 'Terraform, VPC, EC2, RDS, ALB, ASG',                       status: 'current',  tf: true  },
  { n: 14, name: 'GitHub Actions CI/CD Pipeline',               cat: 'A', svcs: 'GitHub Actions, ECR, ECS, OIDC, tfsec',                    status: 'upcoming', tf: false },
  { n: 15, name: 'Python boto3 Automation Suite',               cat: 'A', svcs: 'Lambda, EC2, S3, IAM, CloudWatch',                         status: 'upcoming', tf: false },
  { n: 16, name: 'Transit Gateway Multi-VPC',                   cat: 'A', svcs: 'TGW, VPC ×4, Network Firewall',                            status: 'upcoming', tf: true  },
  { n: 17, name: 'Security Hardening Stack',                    cat: 'A', svcs: 'GuardDuty, Security Hub, WAF, Inspector, Macie',            status: 'upcoming', tf: false },
  { n: 18, name: 'Cloud Migration Plan (Consulting)',            cat: 'A', svcs: 'DMS, MGN, Migration Hub, Snow, DataSync',                  status: 'upcoming', tf: false },
  { n: 19, name: 'Well-Architected Review',                     cat: 'A', svcs: 'WAF Tool + improvement services',                          status: 'upcoming', tf: true  },
  { n: 20, name: 'Enterprise Full-Stack Production Platform',   cat: 'P', svcs: 'ECS Fargate, Aurora, ElastiCache, CloudFront, WAF, Terraform, CI/CD', status: 'upcoming', tf: true  }
];

const WEEKS = [
  {
    n: 1, dates: 'Jun 11–24, 2026', title: 'Terraform foundations',
    phase: 'Phase 4', phaseColor: '#2563EB', status: 'current', xp: '+340 XP',
    startDate: '2026-06-11',
    learn: [
      'HCL syntax: providers, resources, variables with validation, outputs, locals',
      'Terraform workflow: init → plan → apply → destroy — what each does to state',
      'Remote backend: S3 + DynamoDB locking — never commit state to Git',
      'Writing a reusable VPC module with parametrized CIDRs and AZ counts'
    ],
    actions: [
      'Install Terraform locally, run terraform version',
      'Read HashiCorp Learn: Get Started — AWS (free, 2 hours)',
      'Write main.tf: create VPC + 2 subnets — run apply, verify in console',
      'Configure S3 bucket + DynamoDB table for remote state backend',
      'Migrate local state to remote (terraform init -migrate-state)',
      'Build reusable VPC module: variables for CIDR, AZs, subnet counts',
      'Start Project 13: commit initial structure to aws-terraform-three-tier'
    ],
    cp: 'By Jun 24: custom VPC deployable end-to-end with single terraform apply'
  },
  {
    n: 2, dates: 'Jun 25–Jul 8, 2026', title: 'Terraform advanced + Project 13',
    phase: 'Phase 4', phaseColor: '#2563EB', status: 'current', xp: '+380 XP',
    startDate: '2026-06-25',
    learn: [
      'count and for_each: create multi-AZ subnets from one resource block',
      'cidrsubnet() function: automatic CIDR slice calculation',
      'lifecycle: prevent_destroy for production databases',
      'Workspaces: dev/prod separation via terraform.tfvars files'
    ],
    actions: [
      'Add EC2, RDS, ALB, ASG to Project 13 using reusable modules',
      'Add monitoring module (CloudWatch alarms + SNS topics)',
      'Create dev.tfvars and prod.tfvars with different instance sizes',
      'Test workspace separation: dev → apply → prod → apply',
      'Write README with architecture diagram and cost breakdown',
      'Push Project 13 to GitHub — pin the repository',
      'Resume bullet ready: Full modular Terraform IaC, S3+DynamoDB remote state'
    ],
    cp: 'By Jul 8: Project 13 live on GitHub with diagram, deploys in under 10 minutes'
  },
  {
    n: 3, dates: 'Jul 9–22, 2026', title: 'GitHub Actions CI/CD pipeline',
    phase: 'Phase 4', phaseColor: '#2563EB', status: 'upcoming', xp: '+410 XP',
    startDate: '2026-07-09',
    learn: [
      'GitHub Actions YAML: on triggers (push/PR/schedule), jobs, steps, env',
      'OIDC federation: AWS OIDC provider + IAM role — no static keys in GitHub Secrets',
      'tflint, tfsec, checkov: security scanning that fails the pipeline on CRITICAL findings',
      'PR automation: terraform plan posted as comment via github-script action'
    ],
    actions: [
      'Configure AWS OIDC provider in IAM (trust policy for github.com)',
      'Create IAM role with deploy permissions for the GitHub Actions workflow',
      'Write terraform.yml: checkout → configure-aws-credentials (OIDC) → init → plan',
      'Add tfsec + checkov steps — pipeline fails on CRITICAL findings only',
      'Add job to post terraform plan as PR comment',
      'Add terraform apply gated on merge to main',
      'Complete Project 14: push pipeline to GitHub, test on real PR'
    ],
    cp: 'By Jul 22: push to branch triggers scan + plan; merge to main triggers deploy'
  },
  {
    n: 4, dates: 'Jul 23–Aug 5, 2026', title: 'Python boto3 automation suite',
    phase: 'Phase 4', phaseColor: '#2563EB', status: 'upcoming', xp: '+450 XP',
    startDate: '2026-07-23',
    learn: [
      'boto3 session/client/resource model — when each is appropriate',
      'EC2: describe_instances with tag filters, start/stop by environment tag',
      'S3: list buckets, put/get objects, generate_presigned_url',
      'Lambda handler structure: event parsing, error handling, structured logging'
    ],
    actions: [
      'Write EC2 start/stop Lambda — EventBridge trigger, filter by Environment tag',
      'Write S3 public bucket scanner — find and report all public buckets',
      'Write IAM key age reporter — flag access keys older than 90 days',
      'Write weekly cost report Lambda — Cost Explorer API → SES email',
      'Write S3 lifecycle enforcer — add missing lifecycle policies to non-compliant buckets',
      'Deploy all 12 functions via EventBridge schedules in Terraform',
      'Complete Project 15: GitHub repo documenting hours saved per month'
    ],
    cp: 'By Aug 5: all 12 automation functions deployed, tested, and documented'
  },
  {
    n: 5, dates: 'Aug 6–19, 2026', title: 'Transit Gateway multi-VPC',
    phase: 'Phase 4', phaseColor: '#2563EB', status: 'upcoming', xp: '+420 XP',
    startDate: '2026-08-06',
    learn: [
      'Transit Gateway: hub-and-spoke replaces VPC peering for more than 3 VPCs',
      'TGW route tables: per-VPC routing enables environment isolation',
      'PrivateLink: Interface Endpoints for AWS services without internet route',
      'Network Firewall: stateful packet inspection inline with all inter-VPC traffic'
    ],
    actions: [
      'Create 4 VPCs: Production/10.1, Dev/10.2, Shared/10.3, Security/10.4',
      'Attach all 4 to Transit Gateway with distinct attachments',
      'Create TGW route tables: Prod-RT routes to Shared only, Dev-RT routes to Shared only',
      'Verify: Prod EC2 cannot ping Dev EC2 — isolation confirmed',
      'Verify: both Prod and Dev EC2 can reach Shared Services subnet',
      'Add Network Firewall in Security VPC for centralised traffic inspection',
      'Complete Project 16: Terraform entire architecture + Excalidraw diagram'
    ],
    cp: 'By Aug 19: 4 VPCs connected, environment isolation verified, diagram complete'
  },
  {
    n: 6, dates: 'Aug 20–Sep 2, 2026', title: 'Security hardening stack',
    phase: 'Phase 4', phaseColor: '#2563EB', status: 'upcoming', xp: '+440 XP',
    startDate: '2026-08-20',
    learn: [
      'GuardDuty findings: DNS exfiltration, crypto mining, brute force, recon activity',
      'Security Hub: CIS AWS Benchmark v1.4 — what each control checks and remediates',
      'WAF web ACL: OWASP managed rule group, rate-based rules (2000 req/5min)',
      'Auto-remediation: EventBridge on GuardDuty finding → Lambda → EC2 isolation'
    ],
    actions: [
      'Enable GuardDuty in lab account — review every finding category',
      'Enable Security Hub CIS Benchmark — note initial compliance score',
      'Create WAF web ACL: attach OWASP managed rules, add IP rate limiting',
      'Enable Inspector v2: scan EC2 and Lambda functions',
      'Enable Macie: scan S3 buckets for PII — review findings report',
      'Build auto-remediation Lambda: isolate compromised EC2 on GuardDuty finding',
      'Complete Project 17: document compliance score before and after'
    ],
    cp: 'By Sep 2: Security Hub compliance score documented — before/after comparison'
  },
  {
    n: 7, dates: 'Sep 3–16, 2026', title: 'Cloud consulting + migration plan',
    phase: 'Phase 4', phaseColor: '#2563EB', status: 'upcoming', xp: '+390 XP',
    startDate: '2026-09-03',
    learn: [
      'Discovery call: business context (15 min) → current state (20 min) → constraints (10 min)',
      '6Rs: Rehost / Replatform / Repurchase / Refactor / Retire / Retain — decision criteria',
      'TCO analysis: hardware amortisation + DC overhead (30–40%) vs AWS 3-year cost',
      'DMS vs MGN: DMS for schema conversion, MGN for VM rehost with minimal downtime'
    ],
    actions: [
      'Write 10-question discovery questionnaire for fictional fintech migration client',
      'Classify 15 fictional workloads by 6R strategy with written justification',
      'Build TCO spreadsheet: 20 on-prem servers vs AWS 3-year comparison',
      'Complete Project 18: 6Rs classification, target architecture, TCO, wave plan, risk register',
      'Begin applications: 5–10 per week from Sep 3',
      'Set up Notion DB6 (Job Applications) — track every submission',
      'Configure LinkedIn Open to Work (recruiters only)'
    ],
    cp: 'By Sep 16: Project 18 on GitHub, first real job applications submitted'
  },
  {
    n: 8, dates: 'Sep 17–30, 2026', title: 'Well-Architected review + Resume v3',
    phase: 'Phase 4', phaseColor: '#2563EB', status: 'upcoming', xp: '+360 XP',
    startDate: '2026-09-17',
    learn: [
      '6 WAF pillars: Operational Excellence, Security, Reliability, Performance, Cost, Sustainability',
      'WAF Tool process: answer questions → HRIs and MRIs surface automatically',
      'Common HRIs: no MFA on root, no Multi-AZ for critical DB, public S3, no CloudTrail',
      'Review report format: executive summary → findings by pillar → prioritised plan'
    ],
    actions: [
      'Enable AWS Well-Architected Tool in console',
      'Conduct 6-pillar review of Project 13 — answer all questions honestly',
      'Implement top 3 HRIs: GuardDuty, SSM (close port 22), second NAT Gateway',
      'Complete Project 19: professional review report with before/after comparison',
      'Update Resume v3: all 4 certs (SAP in progress), 19 projects, Terraform + Python',
      'Increase applications to 10–15/week',
      'Start 2 mock interviews/week: 1 technical + 1 behavioral'
    ],
    cp: 'By Sep 30: Project 19 complete, Resume v3 live, 30+ applications submitted total'
  },
  {
    n: 9, dates: 'Oct 1–14, 2026', title: 'SAP — organisational architecture',
    phase: 'Phase 5', phaseColor: '#6366F1', status: 'upcoming', xp: '+340 XP',
    startDate: '2026-10-01',
    learn: [
      'AWS Organizations: OU design, SCP inheritance, trusted access for services',
      'Control Tower: landing zone, guardrails (preventive=SCPs, detective=Config)',
      'IAM Identity Center: permission sets, account assignments, ABAC with attribute tags',
      'Transit Gateway advanced: inter-region peering, complex route table design'
    ],
    actions: [
      'Start Adrian Cantrill SAP-C02 course — Week 1 content',
      'Create test Organizations setup: management account + 2 member accounts',
      'Apply SCP denying all actions outside eu-west-2 to one member account',
      'Enable Control Tower — observe baseline resources it creates automatically',
      'Configure IAM Identity Center with 2 users and 2 permission sets',
      'Continue applications 10–15/week — do not reduce for SAP study',
      'Mock interviews 2x/week — include architecture design questions now'
    ],
    cp: 'By Oct 14: SAP 25% complete, Organizations + Control Tower hands-on done'
  },
  {
    n: 10, dates: 'Oct 15–28, 2026', title: 'SAP — migrations + hybrid networking',
    phase: 'Phase 5', phaseColor: '#6366F1', status: 'upcoming', xp: '+320 XP',
    startDate: '2026-10-15',
    learn: [
      'MGN: application migration service for VM rehost with minimal cutover window',
      'DMS + SCT: heterogeneous database migration (Oracle → Aurora) with continuous replication',
      'Snow family thresholds: Snowcone <8TB, Snowball Edge <80TB, Snowmobile >10PB',
      'Direct Connect resiliency models: non-redundant, HA, maximum resiliency patterns'
    ],
    actions: [
      'Complete Cantrill SAP migration module — all video content',
      'Draw all 3 Direct Connect resiliency models from memory',
      'Complete 50 Tutorial Dojo SAP practice questions — log score',
      'Study hybrid networking: VPN as DX failover, Accelerated VPN with Global Accelerator',
      'Continue applications + mock interviews',
      'Debrief every real interview in Notion DB7 — note questions asked + weak areas'
    ],
    cp: 'By Oct 28: SAP 50% complete, migration tools mastered, first interviews active'
  },
  {
    n: 11, dates: 'Oct 29–Nov 11, 2026', title: 'SAP — advanced services + data',
    phase: 'Phase 5', phaseColor: '#6366F1', status: 'upcoming', xp: '+310 XP',
    startDate: '2026-10-29',
    learn: [
      'Data analytics: S3 → Glue → Athena → QuickSight, Lake Formation row/column security',
      'Kinesis decision: Data Streams (real-time/replay) vs Firehose (delivery) vs Analytics (SQL)',
      'MSK vs SQS vs Kinesis — decision criteria for streaming architecture scenarios',
      'Step Functions Standard vs Express: cost, duration, and error-handling differences'
    ],
    actions: [
      'Complete Cantrill advanced services module',
      'Start Tutorial Dojo SAP practice exams — target 65%+ at this stage',
      'Draw data analytics architecture end-to-end: source → Glue → Athena → QuickSight',
      'Study Step Functions patterns: parallel, map, wait, catch — for orchestration questions',
      'Continue applications 10–15/week and mock interviews 2x/week',
      'Review Oct interview feedback — identify weakest topics and target them directly'
    ],
    cp: 'By Nov 11: SAP 75% complete, data analytics stack mastered, practice score 65%+'
  },
  {
    n: 12, dates: 'Nov 12–25, 2026', title: 'SAP final sprint + exam day',
    phase: 'Phase 5', phaseColor: '#6366F1', status: 'upcoming', xp: '+520 XP',
    startDate: '2026-11-12',
    learn: [
      'Revision only — no new material after Nov 12',
      'Focus 1: organisational complexity (26% of exam — most unique SAP content)',
      'Focus 2: networking depth (TGW + Direct Connect = effective 30% of SAP)',
      'Architecture synthesis: multi-account + multi-region + hybrid in a single design'
    ],
    actions: [
      'Final full practice exam → review ALL wrong answers with Cantrill source',
      'Identify 5 weakest topics → targeted 2-hour review sessions each',
      'Whiteboard exercise: multi-account landing zone design in 15 minutes timed',
      'Book SAP-C02 via Pearson VUE — test centre preferred over online proctoring',
      'SIT SAP-C02 — target 750+/1000 — Certification #4',
      'Post SAP achievement on LinkedIn immediately after results',
      'Begin Project 20 GitHub repo and initial infrastructure structure'
    ],
    cp: 'By Nov 25: SAP-C02 PASSED — Certification #4 earned — Level 12 unlocked'
  },
  {
    n: 13, dates: 'Nov 26–Dec 9, 2026', title: 'Project 20 + interview conversion',
    phase: 'Phase 6', phaseColor: '#10B981', status: 'upcoming', xp: '+460 XP',
    startDate: '2026-11-26',
    learn: [
      'Architecture presentation: 30-min structured walkthrough of an enterprise system',
      'Whiteboard technique: HA 3-tier app diagram in 5 minutes — practise daily',
      'STAR method: write all 10 behavioral answers, record yourself, review the recording'
    ],
    actions: [
      'Deploy Project 20: ECS Fargate + Aurora + ElastiCache + CloudFront + WAF',
      'Add full Terraform IaC + GitHub Actions CI/CD with blue/green ECS deployment',
      'Target: complete infrastructure deploys in under 30 minutes from scratch',
      'Write the best README of your career: diagram, costs, deploy guide, architecture decisions',
      'Apply 15–20 roles/week — maximum volume from now until signed',
      'Prepare 30-minute architecture walkthrough: rehearse Project 20 presentation timed',
      'Target: Deloitte, KPMG, PwC, EY cloud practices; Accenture/Capgemini; MSPs; fintech'
    ],
    cp: 'By Dec 9: Project 20 deployed, 3+ active interview processes running'
  },
  {
    n: 14, dates: 'Dec 10–23, 2026', title: 'Portfolio polish + offer preparation',
    phase: 'Phase 6', phaseColor: '#10B981', status: 'upcoming', xp: '+260 XP',
    startDate: '2026-12-10',
    learn: [
      'Salary negotiation: BATNA, anchoring, competing offer leverage tactics',
      'Offer evaluation dimensions: base + bonus + pension + remote + learning budget + path'
    ],
    actions: [
      'Audit all 20 GitHub repos: every README has architecture diagram and cost estimate',
      'Portfolio website final: 20 project cards, 4 cert badges (Credly), GitHub + LinkedIn',
      'Brief 2 references: target role, likely contact timing, key talking points',
      'Research salary via Glassdoor + LinkedIn Salary + 3 recruiter conversations',
      'Write counter-offer script: I was hoping for £X based on market research',
      'Continue 10–15 applications/week — never stop until contract signed',
      'Build offer evaluation spreadsheet: base/bonus/remote/learning/path for each'
    ],
    cp: 'By Dec 23: portfolio complete, first offers expected or final rounds imminent'
  },
  {
    n: 15, dates: 'Dec 24–Jan 6, 2027', title: 'Holiday — maintain momentum',
    phase: 'Phase 6', phaseColor: '#10B981', status: 'upcoming', xp: '+140 XP',
    startDate: '2026-12-24',
    learn: [
      'Study target company engineering blogs — understand their AWS architecture',
      'Review all 50 interview questions — can you answer every one without notes?'
    ],
    actions: [
      'Minimum 3 applications/week — companies have skeleton staff over holidays',
      '1 mock interview per week — focus on architecture design questions',
      'LinkedIn: 1 post per week, 3 new connections per day, stay visible',
      'Prepare 90-second Project 20 elevator pitch — under 90 seconds total',
      'Identify top 5 dream companies — research their stack via blog + job postings',
      'Rest — 18 months of sustained effort deserves deliberate recovery'
    ],
    cp: 'By Jan 6: pipeline maintained, energy restored, ready for final push'
  },
  {
    n: 16, dates: 'Jan 7–20, 2027', title: 'Final interview conversion',
    phase: 'Phase 6', phaseColor: '#10B981', status: 'upcoming', xp: '+310 XP',
    startDate: '2027-01-07',
    learn: [
      'Pipeline compression: how to use competing offer pressure to accelerate timelines',
      'What to say at every stage: screen → technical → architecture → final → offer received'
    ],
    actions: [
      'Follow up every application >10 days with no response (email, not LinkedIn)',
      'Push every screening call toward technical: When can we schedule the technical round?',
      'Push technical to final: I have another process moving quickly — can you expedite?',
      'Continue 10–15 applications/week — do not slow down until ink on paper',
      'If offer received: thank them, ask for 48 hours, always counter',
      'Counter offer: I was hoping for £X — is there flexibility on the base?'
    ],
    cp: 'By Jan 20: at least 1 offer received or in final round at 2+ companies'
  },
  {
    n: 17, dates: 'Jan 21–Feb 3, 2027', title: 'Offer evaluation + negotiation',
    phase: 'Phase 6', phaseColor: '#10B981', status: 'upcoming', xp: '+200 XP',
    startDate: '2027-01-21',
    learn: [
      'Two competing offers: use each as explicit leverage on the other',
      'Benefits negotiation: remote flexibility and learning budget often have more flex than base'
    ],
    actions: [
      'Evaluate each offer: base + bonus + pension + remote + learning + path + culture',
      'Counter every offer — minimum +10% on base, always ask',
      'If 2 competing offers: I have another offer at a similar level — can you match?',
      'Check contract carefully: notice period, non-compete, IP assignment, benefits start',
      'Continue applying until contract signed — verbal offers are not contracts'
    ],
    cp: 'By Feb 3: offer accepted or multiple offers under active negotiation'
  },
  {
    n: 18, dates: 'Feb 4–17, 2027', title: 'Sign contract + prepare for Day 1',
    phase: 'Phase 6', phaseColor: '#10B981', status: 'upcoming', xp: '+120 XP',
    startDate: '2027-02-04',
    learn: [
      '90-day plan: listen × 30 days → contribute × 30 days → lead × 30 days',
      'Your new company\'s AWS environment: engineering blog + job postings reveal their stack'
    ],
    actions: [
      'Sign contract — confirm start date, negotiate 4–6 weeks notice as needed',
      'Update LinkedIn: remove Open to Work, add new role title',
      'Thank every recruiter and interviewer who helped throughout the process',
      'Study new company\'s specific AWS services — note gaps vs your knowledge',
      'Prepare 90-day plan in Notion: learn → deliver → improve milestones',
      'Rest — 21 months of sustained effort deserves genuine recovery time'
    ],
    cp: 'By Feb 17: contract signed, start date confirmed, prep complete'
  },
  {
    n: 19, dates: 'Feb 18–Mar 3, 2027', title: 'Day 1 week',
    phase: 'Phase 6', phaseColor: '#10B981', status: 'upcoming', xp: '+100 XP',
    startDate: '2027-02-18',
    learn: [
      'Listen more than you speak for the first 30 days — every question teaches you',
      'Every architectural decision has context you don\'t know yet — earn trust before suggesting changes'
    ],
    actions: [
      'Start your role as AWS Solutions Architect / Cloud Consultant',
      'Introduce yourself to 3+ team members each day for the first 2 weeks',
      'Request AWS console access and existing architecture documentation',
      'Ask: What are the biggest current infrastructure challenges?',
      'Write down what you know, don\'t know, and want to learn in your first week',
      'Do not suggest changes until you understand full context — observation first'
    ],
    cp: 'Week 1 complete — you are now a working AWS professional'
  },
  {
    n: 20, dates: 'Mar 4–17, 2027', title: 'First full month',
    phase: 'Phase 6', phaseColor: '#10B981', status: 'upcoming', xp: '+80 XP',
    startDate: '2027-03-04',
    learn: [
      'Production AWS differs from certification study — gaps are growth opportunities',
      'Every discrepancy between cert knowledge and real infrastructure is something to learn'
    ],
    actions: [
      'Contribute to at least one meaningful infrastructure task or project',
      'Subscribe to AWS What\'s New — the platform evolves continuously',
      'Plan next certification if relevant: DevOps Professional or Security Specialty',
      'Update GitHub portfolio with role — you are now a practitioner, not a student'
    ],
    cp: 'By Mar 17: first meaningful contribution made to production infrastructure'
  },
  {
    n: 21, dates: 'Mar 18–31, 2027', title: 'Mission complete',
    phase: 'Hired', phaseColor: '#10B981', status: 'upcoming', xp: '+1000 XP',
    startDate: '2027-03-18',
    learn: [
      'Beginner → Hired AWS Professional in 21 months. The foundation is exceptional.',
      'The learning never stops — but you now get paid to continue it.'
    ],
    actions: [
      'Reflect: what worked, what you\'d change, what you\'re most proud of',
      'Write a LinkedIn post about your journey — it will help the next person starting where you started',
      'Plan the next 12 months: Senior Architect track, Security Specialty, or DevOps Pro?',
      'You are no longer building to get hired. You are building to get promoted.'
    ],
    cp: 'March 31 2027 — mission accomplished'
  }
];

const RULES = [
  {
    n: 1, title: 'Log every session before 22:00',
    desc: 'No exceptions. 30 minutes counts. Logging consistently matters more than session length. The automation fires at 22:00 — be ahead of it.'
  },
  {
    n: 2, title: 'Architecture diagram in every GitHub README',
    desc: 'This is what interviewers check first. Before any repo goes public, use draw.io or Excalidraw. No diagram = project doesn\'t count toward the portfolio.'
  },
  {
    n: 3, title: 'Never book an exam before 80%+ on 3 consecutive practice exams',
    desc: 'Not 2. Not "I feel ready." Three consecutive Tutorial Dojo runs at 80%+. This prevents failed exam costs and schedule disruption.'
  },
  {
    n: 4, title: 'Never store credentials in code',
    desc: 'IAM roles for EC2, OIDC for GitHub Actions, Secrets Manager for everything else. No exceptions. One hardcoded key = instant disqualification at security-conscious employers.'
  },
  {
    n: 5, title: 'Apply before you feel ready',
    desc: 'With SAA + SysOps + 12 projects you are already more qualified than most applicants. Waiting for SAP before applying is a 6-month delay you don\'t need.'
  },
  {
    n: 6, title: 'Counter every job offer',
    desc: 'Always ask for 10–15% above the initial number. The worst they say is no. The best outcome is £5,000+ more per year for one conversation.'
  },
  {
    n: 7, title: 'The system is greater than willpower',
    desc: 'The automations fire at 07:30 and 22:00 regardless of motivation. Use the morning briefing as your daily trigger. Trust the streak.'
  },
  {
    n: 8, title: 'Architecture diagram first, code second',
    desc: 'For every project, draw the architecture before writing a single line of Terraform. This is how architects think. It also saves debugging time.'
  },
  {
    n: 9, title: 'Mock interview 2x per week from September 2026',
    desc: 'Technical knowledge without communication skill loses jobs. Record yourself answering architecture questions. Watch it back. Improve.'
  },
  {
    n: 10, title: 'Keep applying until ink on paper',
    desc: 'Never assume an offer is real until the contract is signed. Continue applying, even with a verbal offer, until the document is in your hands.'
  }
];

const SCHEDULE = [
  { day: 'Monday',    task: 'New topic study',              dur: '2h' },
  { day: 'Tuesday',   task: 'Lab / hands-on AWS',           dur: '2h' },
  { day: 'Wednesday', task: 'New topic study',              dur: '2h' },
  { day: 'Thursday',  task: 'Lab / hands-on AWS',           dur: '2h' },
  { day: 'Friday',    task: 'Practice questions + flashcards', dur: '1.5h' },
  { day: 'Saturday',  task: 'Project work',                 dur: '3h' },
  { day: 'Sunday',    task: 'Weekly review + light study',  dur: '0.5h' }
];

const BEHIND = [
  { lag: '1 month behind',  color: '#F59E0B', action: 'Reduce to 1.5h/day. Consistency beats volume. Don\'t skip study days trying to "catch up" in one big session.' },
  { lag: '3 months behind', color: '#F97316', action: 'Apply with SAA + SysOps now. These two certs open 90% of roles. Start SAP study in parallel with applications.' },
  { lag: '6 months behind', color: '#F87171', action: 'Restart. Re-read the mission statement. The math still works — the required daily hours simply increases. One session tonight resets the pattern.' }
];

const LEVELS = [
  {l:1,xp:0,rank:'Cloud Newcomer'},{l:2,xp:200,rank:'CLI Cadet'},{l:3,xp:500,rank:'Console Explorer'},
  {l:4,xp:1000,rank:'VPC Voyager'},{l:5,xp:2000,rank:'IAM Initiate'},{l:6,xp:3500,rank:'EC2 Engineer'},
  {l:7,xp:5500,rank:'Serverless Scout'},{l:8,xp:8000,rank:'Terraform Trainee'},{l:9,xp:11500,rank:'Solutions Builder'},
  {l:10,xp:15000,rank:'Certified Architect'},{l:11,xp:20000,rank:'Cloud Consultant'},
  {l:12,xp:27000,rank:'Senior Architect'},{l:13,xp:35000,rank:'Principal Engineer'},
  {l:14,xp:45000,rank:'Cloud Champion'},{l:15,xp:60000,rank:'AWS Master'}
];

const ACHIEVEMENTS = [
  { icon: '★', name: 'Cloud Practitioner' },
  { icon: '★', name: 'SA Associate' },
  { icon: '★', name: 'SysOps Certified' },
  { icon: '◆', name: 'Portfolio Builder' },
  { icon: '◆', name: 'Automation Eng' },
  { icon: '◆', name: 'Security Defender' }
];

/* ---- STATE / PERSISTENCE ------------------------------------------------- */

const LS_KEY = 'aws-career-os-progress';

function loadState() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
}

function saveState(state) {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(state));
  } catch (e) { /* storage full or private mode */ }
}

let appState = loadState();

function getChecked(weekN, actionIdx) {
  return !!(appState[`w${weekN}_a${actionIdx}`]);
}

function setChecked(weekN, actionIdx, val) {
  appState[`w${weekN}_a${actionIdx}`] = val;
  saveState(appState);
  updateProgressSummary();
}

function totalActions() {
  return WEEKS.reduce((s, w) => s + w.actions.length, 0);
}

function completedActions() {
  let count = 0;
  WEEKS.forEach(w => {
    w.actions.forEach((_, i) => { if (getChecked(w.n, i)) count++; });
  });
  return count;
}

function updateProgressSummary() {
  const el = document.getElementById('progress-summary');
  if (!el) return;
  const done = completedActions();
  const total = totalActions();
  const pct = Math.round(done / total * 100);
  el.innerHTML = `<strong>${done}</strong> / ${total} actions complete (${pct}%)`;
}

/* ---- CURRENT BLOCK DETECTION --------------------------------------------- */

function detectCurrentBlock() {
  const today = new Date();
  today.setHours(0,0,0,0);
  let best = WEEKS[0];
  for (const w of WEEKS) {
    const sd = new Date(w.startDate + 'T00:00:00');
    if (sd <= today) best = w;
  }
  return best.n;
}

/* ---- XP / LEVELS --------------------------------------------------------- */

function getLevel(xp) {
  let lv = LEVELS[0];
  for (const l of LEVELS) { if (xp >= l.xp) lv = l; }
  return lv;
}

function getNextLevel(xp) {
  const cur = getLevel(xp);
  const idx = LEVELS.findIndex(l => l.l === cur.l);
  return idx < LEVELS.length - 1 ? LEVELS[idx + 1] : null;
}

/* ---- SVG HELPERS --------------------------------------------------------- */

function svgIcon(path, size = 14) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
}

const ICONS = {
  dashboard: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  route:     '<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M12 19h4.5a3.5 3.5 0 0 0 0-7h-8a3.5 3.5 0 0 1 0-7H12"/>',
  bolt:      '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
  cert:      '<path d="M8 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v3m-4 14v-6m-3 3l3-3 3 3"/>',
  folder:    '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>',
  star:      '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
  clock:     '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  calendar:  '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
  target:    '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  chart:     '<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',
  pound:     '<line x1="9" y1="11" x2="15" y2="11"/><path d="M19 21H5l1.5-7.5A5 5 0 0 1 11 9h2a5 5 0 0 1 5 5v1"/>',
  export:    '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
  import:    '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
  reset:     '<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-3.01"/>',
  chevron:   '<polyline points="6 9 12 15 18 9"/>'
};

/* ---- RING SVG ------------------------------------------------------------ */

function makeRing(pct, color, size, labelText, subText) {
  const r = size / 2 - 5;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - pct / 100);
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="${labelText} ${pct}% complete">
    <circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="#1a2540" stroke-width="5"/>
    <circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${color}" stroke-width="5"
      stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}"
      stroke-linecap="round" transform="rotate(-90 ${size/2} ${size/2})"/>
    <text x="${size/2}" y="${size/2 - 2}" text-anchor="middle" font-size="${size > 60 ? 14 : 11}" font-weight="600"
      fill="#F8FAFC" font-family="-apple-system,BlinkMacSystemFont,sans-serif">${pct}%</text>
    ${subText ? `<text x="${size/2}" y="${size/2 + 12}" text-anchor="middle" font-size="9" fill="#64748B"
      font-family="-apple-system,BlinkMacSystemFont,sans-serif">${subText}</text>` : ''}
  </svg>`;
}

/* ---- RENDER FUNCTIONS ---------------------------------------------------- */

function renderOverview() {
  const currentBlock = detectCurrentBlock();
  const currentWeek = WEEKS.find(w => w.n === currentBlock) || WEEKS[0];

  document.getElementById('pg-overview').innerHTML = `
    <div class="hero">
      <div class="hero-top">
        <div class="hero-ring" aria-hidden="true">${makeRing(56, '#2563EB', 76, 'Roadmap', 'complete')}</div>
        <div class="hero-text">
          <div class="hero-eyebrow">Mission status — in progress</div>
          <div class="hero-title">Phase 4 — Advanced Engineering</div>
          <div class="hero-sub">Terraform · CI/CD · Python · Security · Consulting · SAP prep</div>
        </div>
      </div>
      <div class="hero-chips">
        <div class="hero-chip">${svgIcon(ICONS.clock)} <strong>293</strong> days remaining</div>
        <div class="hero-chip">${svgIcon(ICONS.cert)} Next: <strong>SAP-C02</strong> Nov 2026</div>
        <div class="hero-chip">${svgIcon(ICONS.folder)} Current: <strong>Project 13</strong> Terraform IaC</div>
        <div class="hero-chip">${svgIcon(ICONS.calendar)} Target hire: <strong>Mar 2027</strong></div>
        <div class="hero-chip">${svgIcon(ICONS.pound)} Target: <strong>£50–70k</strong> London</div>
      </div>
    </div>

    <div class="kpi-grid">
      <div class="kpi-card kpi-blue">
        <div class="kpi-label">Roadmap progress</div>
        <div class="kpi-value">56%</div>
        <div class="kpi-sub">12 of 21 mission blocks</div>
      </div>
      <div class="kpi-card kpi-em">
        <div class="kpi-label">Certifications earned</div>
        <div class="kpi-value">3 / 4</div>
        <div class="kpi-sub">CCP · SAA · SysOps ✓</div>
      </div>
      <div class="kpi-card kpi-ind">
        <div class="kpi-label">Projects complete</div>
        <div class="kpi-value">12 / 20</div>
        <div class="kpi-sub">8 remaining in phases 4–5</div>
      </div>
      <div class="kpi-card kpi-amb">
        <div class="kpi-label">Weeks to target</div>
        <div class="kpi-value">41</div>
        <div class="kpi-sub">13 hrs/week required</div>
      </div>
    </div>

    <div class="section">
      <div class="section-header">
        <div class="section-title">${svgIcon(ICONS.chart, 15)} Hiring readiness</div>
        <span class="section-badge badge-blue">Updated Jun 2026</span>
      </div>
    </div>

    <div class="readiness-grid">
      <div class="an-card">
        <div class="an-title">Readiness by dimension</div>
        ${[
          { label: 'Certifications', pct: 75,  color: '#10B981' },
          { label: 'Projects',       pct: 60,  color: '#2563EB' },
          { label: 'Terraform / IaC',pct: 20,  color: '#6366F1' },
          { label: 'CI/CD skills',   pct: 15,  color: '#6366F1' },
          { label: 'Consulting',     pct: 10,  color: '#F59E0B' },
          { label: 'Applications',   pct: 0,   color: '#64748B' }
        ].map(r => `
          <div class="hr-row">
            <div class="hr-label">${r.label}</div>
            <div class="hr-track"><div class="hr-fill" style="width:${r.pct}%;background:${r.color}"></div></div>
            <div class="hr-pct" style="color:${r.color || '#64748B'}">${r.pct > 0 ? r.pct + '%' : '—'}</div>
          </div>`).join('')}
      </div>
      <div class="an-card">
        <div class="an-title">Phase completion</div>
        ${[
          { label: 'Phase 0 Foundation', pct: 100, color: '#10B981', note: 'Done' },
          { label: 'Phase 1 CCP',        pct: 100, color: '#10B981', note: 'Done' },
          { label: 'Phase 2 SAA',        pct: 100, color: '#10B981', note: 'Done' },
          { label: 'Phase 3 SysOps',     pct: 100, color: '#10B981', note: 'Done' },
          { label: 'Phase 4 Advanced',   pct: 8,   color: '#2563EB', note: 'Now' },
          { label: 'Phase 5 SAP',        pct: 0,   color: '#6366F1', note: 'Oct 26' }
        ].map(r => `
          <div class="hr-row">
            <div class="hr-label">${r.label}</div>
            <div class="hr-track"><div class="hr-fill" style="width:${r.pct}%;background:${r.color}"></div></div>
            <div class="hr-pct" style="color:${r.color}">${r.note}</div>
          </div>`).join('')}
      </div>
    </div>`;
}

function renderRoadmap() {
  const currentN = detectCurrentBlock();
  document.getElementById('pg-roadmap').innerHTML = `
    <div class="section">
      <div class="section-header">
        <div class="section-title">${svgIcon(ICONS.route, 15)} 21-month career timeline</div>
        <span class="section-badge badge-emerald">3 phases complete</span>
      </div>
      <div class="timeline">
        ${PHASES.map((p, idx) => `
          <div class="tl-row">
            <div class="tl-left"><div class="tl-date">${p.dates}</div></div>
            <div class="tl-spine">
              <div class="tl-dot ${p.status}" aria-label="${p.status}"></div>
              ${idx < PHASES.length - 1 ? '<div class="tl-line"></div>' : ''}
            </div>
            <div class="tl-content">
              <div class="tl-card${p.status === 'current' ? ' is-current' : ''}" onclick="this.classList.toggle('open')" role="button" tabindex="0" aria-expanded="false" onkeydown="if(event.key==='Enter'||event.key===' '){this.classList.toggle('open');this.setAttribute('aria-expanded',this.classList.contains('open'))}">
                <div class="tl-top">
                  <span class="tl-phase ${p.status}">${p.label}</span>
                  <div class="tl-name">${p.theme}${p.cert !== '—' ? ' — ' + p.cert : ''}</div>
                </div>
                <div class="tl-detail">${p.detail}</div>
                <div class="tl-expanded">
                  <div class="tl-tags">${p.tags.map(t => `<span class="tl-tag">${t}</span>`).join('')}</div>
                </div>
              </div>
            </div>
          </div>`).join('')}
      </div>
    </div>`;
}

function renderMissions() {
  const autoCurrentN = detectCurrentBlock();
  document.getElementById('pg-missions').innerHTML = `
    <div class="section">
      <div class="section-header">
        <div class="section-title">${svgIcon(ICONS.bolt, 15)} Weekly mission blocks</div>
        <span class="section-badge badge-blue">21 blocks · Jun 2026 → Mar 2027</span>
      </div>
      <div class="week-list">
        ${WEEKS.map(w => {
          const isAuto = w.n === autoCurrentN;
          const progDone = w.actions.filter((_, i) => getChecked(w.n, i)).length;
          const progTotal = w.actions.length;
          const progPct = progTotal > 0 ? Math.round(progDone / progTotal * 100) : 0;
          const numClass = isAuto ? 'num-current' : progPct === 100 ? 'num-done' : 'num-upcoming';
          const fillClass = isAuto ? 'fill-current' : progPct === 100 ? 'fill-done' : 'fill-upcoming';
          const openDefault = isAuto;
          return `
            <div class="mission-card${isAuto ? ' current-block' : ''}${progPct === 100 ? ' complete-block' : ''}${openDefault ? ' open' : ''}" id="mc-${w.n}">
              <div class="mc-head" onclick="toggleMissionCard(${w.n})" role="button" tabindex="0" aria-expanded="${openDefault}" onkeydown="if(event.key==='Enter'||event.key===' '){toggleMissionCard(${w.n})}">
                <div class="mc-num ${numClass}">${w.n}</div>
                <div class="mc-meta">
                  <div class="mc-title">${w.title}${isAuto ? ' ← now' : ''}</div>
                  <div class="mc-dates">${w.dates} · <span style="color:${w.phaseColor}">${w.phase}</span></div>
                </div>
                <div class="mc-right">
                  <span class="mc-xp">${w.xp}</span>
                  <div class="mc-prog-wrap">
                    <div class="mc-prog-pct">${progPct}%</div>
                    <div class="mc-prog-track">
                      <div class="mc-prog-fill ${fillClass}" style="width:${progPct}%"></div>
                    </div>
                  </div>
                  <svg class="mc-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
                </div>
              </div>
              <div class="mc-body">
                ${w.learn && w.learn.length ? `
                  <div class="mc-section-label">What to learn</div>
                  ${w.learn.map(l => `<div class="learn-item">${l}</div>`).join('')}` : ''}
                <div class="mc-section-label">Actions this fortnight</div>
                ${w.actions.map((a, i) => {
                  const checked = getChecked(w.n, i);
                  return `<div class="action-row">
                    <div class="action-cb${checked ? ' checked' : ''}"
                      onclick="toggleAction(${w.n},${i},this)"
                      role="checkbox" tabindex="0" aria-checked="${checked}"
                      onkeydown="if(event.key==='Enter'||event.key===' '){toggleAction(${w.n},${i},this)}"
                      aria-label="Complete: ${a.replace(/"/g, '&quot;')}"
                    >${checked ? '✓' : ''}</div>
                    <div class="action-txt${checked ? ' completed' : ''}">${a}</div>
                  </div>`;
                }).join('')}
                <div class="mc-checkpoint"><strong>Checkpoint:</strong> ${w.cp}</div>
              </div>
            </div>`;
        }).join('')}
      </div>
    </div>`;
}

function renderCerts() {
  document.getElementById('pg-certs').innerHTML = `
    <div class="section">
      <div class="section-header">
        <div class="section-title">${svgIcon(ICONS.cert, 15)} Certification command centre</div>
        <span class="section-badge badge-emerald">3 passed · 1 remaining</span>
      </div>
    </div>
    <div class="cert-grid">
      ${CERTS.map(c => `
        <div class="cert-card${c.status === 'passed' ? ' cert-passed' : c.status === 'active' ? ' cert-active' : ''}">
          <div class="cert-ring-row">
            <div aria-hidden="true">${makeRing(c.pct, c.color, 52, c.name, '')}</div>
            <div class="cert-info">
              <div class="cert-code">${c.code}</div>
              <div class="cert-name">${c.name}</div>
              <span class="cert-status ${c.status === 'passed' ? 'cs-passed' : c.status === 'active' ? 'cs-active' : 'cs-upcoming'}">
                ${c.status === 'passed' ? 'Passed' : c.status === 'active' ? 'In progress' : 'Upcoming'}
              </span>
            </div>
          </div>
          <div class="cert-stats">
            <div class="cert-stat"><div class="cert-stat-n">${c.cost}</div><div class="cert-stat-l">Exam fee</div></div>
            <div class="cert-divider"></div>
            <div class="cert-stat"><div class="cert-stat-n">${c.hours}</div><div class="cert-stat-l">Study</div></div>
            <div class="cert-divider"></div>
            <div class="cert-stat"><div class="cert-stat-n" style="font-size:11px;line-height:1.3">${c.target}</div><div class="cert-stat-l">Target</div></div>
          </div>
          <div class="cert-value">${c.value}</div>
          <div class="cert-course">Course: <span>${c.course}</span></div>
        </div>`).join('')}
    </div>
    <div class="cert-notice">
      <strong>Universal booking rule:</strong> Never book an exam until scoring 80%+ on 3 consecutive Tutorial Dojo practice exams. Not 2. Not "I feel ready." Three consecutive runs at 80%+. This rule prevents wasted exam fees and schedule disruption.
    </div>`;
}

function renderPortfolio() {
  const catLabel = { B: 'Beginner', I: 'Intermediate', A: 'Advanced', P: 'Professional' };
  document.getElementById('pg-portfolio').innerHTML = `
    <div class="section">
      <div class="section-header">
        <div class="section-title">${svgIcon(ICONS.folder, 15)} Project portfolio</div>
        <span class="section-badge badge-blue">12 complete · 8 to build</span>
      </div>
      <div class="proj-github-note">
        <strong>GitHub standard (every repo):</strong> Architecture diagram in /architecture/diagram.png · README with deploy steps + cost estimate · .gitignore includes *.tfvars, .env, *.tfstate, *.pem · Naming: aws-[service]-[project]
      </div>
      <div class="proj-list">
        ${PROJECTS.map(p => `
          <div class="proj-card proj-${p.status}">
            <div class="proj-num">${p.n}</div>
            <div class="proj-main">
              <div class="proj-name">${p.name}</div>
              <div class="proj-svcs">${p.svcs}</div>
            </div>
            <div class="proj-tags">
              <span class="ptag ptag-${p.cat}">${catLabel[p.cat]}</span>
              ${p.tf ? '<span class="ptag ptag-tf">Terraform</span>' : ''}
              <span class="ptag ptag-${p.status}">${p.status === 'done' ? 'Complete' : p.status === 'current' ? 'Now' : '—'}</span>
            </div>
          </div>`).join('')}
      </div>
    </div>`;
}

function renderProgress() {
  const xp = 20400;
  const lv = getLevel(xp);
  const nxt = getNextLevel(xp);
  const pct = nxt ? Math.round((xp - lv.xp) / (nxt.xp - lv.xp) * 100) : 100;

  document.getElementById('pg-progress').innerHTML = `
    <div class="section" style="padding-top:20px">
      <div class="xp-panel">
        <div class="xp-top">
          <div class="xp-badge" aria-label="Level ${lv.l}">
            <div class="xp-badge-lv">${lv.l}</div>
            <div class="xp-badge-sub">Level</div>
          </div>
          <div class="xp-info">
            <div class="xp-rank">${lv.rank}</div>
            <div class="xp-total">${xp.toLocaleString()} / ${nxt ? nxt.xp.toLocaleString() : 'MAX'} XP${nxt ? ' to ' + nxt.rank : ''}</div>
          </div>
        </div>
        <div class="xp-bar-section">
          <div class="xp-bar-labels">
            <span>Level ${lv.l} — ${lv.xp.toLocaleString()} XP</span>
            <span>${nxt ? 'Level ' + nxt.l + ' — ' + nxt.xp.toLocaleString() + ' XP' : 'Max Level'}</span>
          </div>
          <div class="xp-track"><div class="xp-fill" style="width:${pct}%"></div></div>
        </div>
        <div class="achieve-grid">
          ${ACHIEVEMENTS.map(a => `
            <div class="achieve-item">
              <span class="achieve-icon" aria-hidden="true">${a.icon}</span>
              <div class="achieve-name">${a.name}</div>
            </div>`).join('')}
        </div>
      </div>

      <div class="xp-earnings-grid">
        <div class="an-card">
          <div class="an-title">XP earning sources</div>
          ${[
            { label: 'Study sessions',  pct: 85, color: '#06B6D4', note: '+8,400' },
            { label: 'Certifications',  pct: 72, color: '#6366F1', note: '+1,500' },
            { label: 'Labs completed',  pct: 55, color: '#F59E0B', note: '+3,750' },
            { label: 'Projects (×12)',  pct: 60, color: '#2563EB', note: '+1,275' },
            { label: 'Weekly reviews',  pct: 40, color: '#10B981', note: '+1,320' }
          ].map(r => `
            <div class="hr-row">
              <div class="hr-label">${r.label}</div>
              <div class="hr-track"><div class="hr-fill" style="width:${r.pct}%;background:${r.color}"></div></div>
              <div class="hr-pct" style="color:${r.color}">${r.note}</div>
            </div>`).join('')}
        </div>
        <div class="an-card">
          <div class="an-title">Level milestones</div>
          ${[
            { label: 'Lv 10 · 15,000 XP', pct: 100, color: '#10B981', note: '✓' },
            { label: 'Lv 11 · 20,000 XP', pct: 100, color: '#10B981', note: '✓' },
            { label: 'Lv 12 · 27,000 XP', pct: 58,  color: '#2563EB', note: '76%' },
            { label: 'Lv 13 · 35,000 XP', pct: 25,  color: '#6366F1', note: '25%' },
            { label: 'Lv 15 · 60,000 XP', pct: 15,  color: '#64748B', note: '15%' }
          ].map(r => `
            <div class="hr-row">
              <div class="hr-label">${r.label}</div>
              <div class="hr-track"><div class="hr-fill" style="width:${r.pct}%;background:${r.color}"></div></div>
              <div class="hr-pct" style="color:${r.color}">${r.note}</div>
            </div>`).join('')}
        </div>
      </div>
    </div>`;
}

function renderRules() {
  document.getElementById('pg-rules').innerHTML = `
    <div class="section" style="padding-top:20px">
      <div class="section-header">
        <div class="section-title">${svgIcon(ICONS.bolt, 15)} The 10 operating rules</div>
        <span class="section-badge badge-indigo">non-negotiable</span>
      </div>
      <div class="rules-panel">
        ${RULES.map(r => `
          <div class="rule-row">
            <div class="rule-num">${r.n}</div>
            <div class="rule-body">
              <div class="rule-title">${r.title}</div>
              <div class="rule-desc">${r.desc}</div>
            </div>
          </div>`).join('')}
      </div>

      <div class="section-header" style="margin-top:16px">
        <div class="section-title">${svgIcon(ICONS.clock, 15)} Weekly schedule</div>
      </div>
      <div class="schedule-card">
        ${SCHEDULE.map(s => `
          <div class="sched-row">
            <div class="sched-day">${s.day}</div>
            <div class="sched-task">${s.task}</div>
            <div class="sched-dur">${s.dur}</div>
          </div>`).join('')}
        <div class="sched-total"><span>Weekly total</span><strong>13 hours</strong></div>
      </div>

      <div class="section-header" style="margin-top:16px">
        <div class="section-title">${svgIcon(ICONS.chart, 15)} If behind schedule</div>
      </div>
      <div class="behind-card">
        ${BEHIND.map(b => `
          <div class="behind-row">
            <div class="behind-lag" style="color:${b.color}">${b.lag}</div>
            <div class="behind-action">${b.action}</div>
          </div>`).join('')}
      </div>
    </div>`;
}

/* ---- NAV ----------------------------------------------------------------- */

let activePage = 'overview';

const PAGE_RENDERERS = {
  overview:  renderOverview,
  roadmap:   renderRoadmap,
  missions:  renderMissions,
  certs:     renderCerts,
  portfolio: renderPortfolio,
  progress:  renderProgress,
  rules:     renderRules
};

function switchPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
  document.getElementById('pg-' + id).classList.add('active');
  document.getElementById('tab-' + id).classList.add('active');
  activePage = id;
  if (PAGE_RENDERERS[id]) PAGE_RENDERERS[id]();
  updateProgressSummary();
  window.scrollTo(0, 0);
}

/* ---- INTERACTIONS -------------------------------------------------------- */

function toggleMissionCard(n) {
  const card = document.getElementById('mc-' + n);
  if (!card) return;
  const wasOpen = card.classList.contains('open');
  card.classList.toggle('open');
  const head = card.querySelector('.mc-head');
  if (head) head.setAttribute('aria-expanded', !wasOpen);
}

function toggleAction(weekN, actionIdx, cbEl) {
  const newVal = !cbEl.classList.contains('checked');
  cbEl.classList.toggle('checked', newVal);
  cbEl.textContent = newVal ? '✓' : '';
  cbEl.setAttribute('aria-checked', newVal);
  const txtEl = cbEl.nextElementSibling;
  if (txtEl) txtEl.classList.toggle('completed', newVal);
  setChecked(weekN, actionIdx, newVal);

  const card = document.getElementById('mc-' + weekN);
  if (card) {
    const actions = card.querySelectorAll('.action-cb');
    const total = actions.length;
    const done = card.querySelectorAll('.action-cb.checked').length;
    const pct = total > 0 ? Math.round(done / total * 100) : 0;
    const pctEl = card.querySelector('.mc-prog-pct');
    const fillEl = card.querySelector('.mc-prog-fill');
    if (pctEl) pctEl.textContent = pct + '%';
    if (fillEl) fillEl.style.width = pct + '%';
    if (pct === 100) card.classList.add('complete-block');
    else card.classList.remove('complete-block');
  }
}

/* ---- TOAST --------------------------------------------------------------- */

function showToast(msg, type = '') {
  const t = document.createElement('div');
  t.className = 'toast' + (type ? ' ' + type : '');
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3200);
}

/* ---- UTILITY: EXPORT / IMPORT / RESET ------------------------------------ */

function exportProgress() {
  const data = JSON.stringify(appState, null, 2);
  const blob = new Blob([data], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'aws-career-os-progress-' + new Date().toISOString().slice(0, 10) + '.json';
  a.click();
  URL.revokeObjectURL(url);
  showToast('Progress exported successfully', 'success');
}

function importProgress() {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.json,application/json';
  input.onchange = e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      try {
        const data = JSON.parse(ev.target.result);
        if (typeof data !== 'object' || data === null) throw new Error('Invalid format');
        appState = data;
        saveState(appState);
        PAGE_RENDERERS[activePage]();
        updateProgressSummary();
        showToast('Progress imported successfully', 'success');
      } catch (err) {
        showToast('Import failed — invalid file format', 'error');
      }
    };
    reader.readAsText(file);
  };
  input.click();
}

function confirmReset() {
  const overlay = document.getElementById('confirm-overlay');
  overlay.classList.add('visible');
}

function cancelReset() {
  document.getElementById('confirm-overlay').classList.remove('visible');
}

function doReset() {
  appState = {};
  saveState(appState);
  cancelReset();
  PAGE_RENDERERS[activePage]();
  updateProgressSummary();
  showToast('Progress reset', '');
}

/* ---- PWA / SERVICE WORKER ------------------------------------------------ */

let deferredInstallPrompt = null;

function initPWA() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./service-worker.js')
      .catch(err => console.warn('SW registration failed:', err));
  }

  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    deferredInstallPrompt = e;
    const banner = document.getElementById('install-banner');
    if (banner) banner.classList.add('visible');
  });

  window.addEventListener('appinstalled', () => {
    const banner = document.getElementById('install-banner');
    if (banner) banner.classList.remove('visible');
    deferredInstallPrompt = null;
    showToast('App installed successfully', 'success');
  });
}

function triggerInstall() {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  deferredInstallPrompt.userChoice.then(choice => {
    deferredInstallPrompt = null;
    if (choice.outcome === 'accepted') {
      document.getElementById('install-banner').classList.remove('visible');
    }
  });
}

function dismissInstallBanner() {
  document.getElementById('install-banner').classList.remove('visible');
}

/* ---- BOOT ---------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
  initPWA();
  switchPage('overview');
  updateProgressSummary();
});
