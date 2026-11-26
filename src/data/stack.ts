/**
 * The tech page renders this as a bill of materials.
 * Part numbers are generated from `code` + position, so reordering is safe.
 */
export interface StackGroup {
  code: string;
  title: string;
  blurb: string;
  items: { name: string; use: string }[];
}

export const stack: StackGroup[] = [
  {
    code: 'MOD',
    title: 'Foundation models',
    blurb: 'Chosen per task on quality, latency, cost and where the data is allowed to go.',
    items: [
      { name: 'Anthropic Claude', use: 'Reasoning, long documents, agentic tool use' },
      { name: 'OpenAI GPT', use: 'General assistants, structured extraction, voice' },
      { name: 'Google Gemini', use: 'Multimodal input, long context, Google Workspace' },
      { name: 'Llama · Qwen · Mistral · Gemma', use: 'Private and on-premises deployments, fine-tuning' },
      { name: 'Embedding and rerank models', use: 'Multilingual retrieval across Japanese and English' },
    ],
  },
  {
    code: 'PLT',
    title: 'AI platforms',
    blurb: 'Managed platforms that keep models inside the cloud and identity you already use.',
    items: [
      { name: 'Amazon Bedrock', use: 'Managed models in your AWS account, HIPAA-eligible workloads' },
      { name: 'Microsoft Foundry', use: 'Azure OpenAI and other models inside your Azure tenant' },
      { name: 'Google Vertex AI', use: 'Gemini and open models on Google Cloud' },
      { name: 'Salesforce Agentforce', use: 'Agents grounded in CRM records and Data 360' },
      { name: 'Microsoft Copilot Studio', use: 'Agents for Microsoft 365, Teams and SharePoint' },
    ],
  },
  {
    code: 'AGT',
    title: 'Agents and orchestration',
    blurb: 'How agents reach your systems, and how long-running work survives retries and approvals.',
    items: [
      { name: 'Model Context Protocol (MCP)', use: 'Standard, permissioned tool access to business systems' },
      { name: 'LangGraph', use: 'Stateful, multi-step agent workflows' },
      { name: 'Claude Agent SDK · OpenAI Agents SDK', use: 'Tool-using agents with guardrails' },
      { name: 'LlamaIndex', use: 'Document ingestion and retrieval pipelines' },
      { name: 'Temporal', use: 'Durable workflows with retries and human approval steps' },
      { name: 'Power Automate', use: 'Approvals and flows across Microsoft 365' },
      { name: 'n8n · Make · Zapier', use: 'Event-driven integrations between SaaS tools' },
    ],
  },
  {
    code: 'RET',
    title: 'Retrieval and search',
    blurb: 'The layer that decides what the model gets to read, and who is allowed to see it.',
    items: [
      { name: 'PostgreSQL + pgvector', use: 'Vector search next to operational data' },
      { name: 'Azure AI Search', use: 'Hybrid search with document-level security trimming' },
      { name: 'Elasticsearch · OpenSearch', use: 'Keyword and vector hybrid search at scale' },
      { name: 'Pinecone · Qdrant', use: 'Managed or self-hosted vector databases' },
    ],
  },
  {
    code: 'EVL',
    title: 'Evaluation and observability',
    blurb: 'Quality, cost and drift as numbers on a dashboard, not impressions from a demo.',
    items: [
      { name: 'Langfuse', use: 'Tracing, prompt versions and cost tracking' },
      { name: 'Ragas · promptfoo', use: 'Automated evaluation of answers and retrieval' },
      { name: 'Arize Phoenix', use: 'Quality and drift monitoring' },
      { name: 'OpenTelemetry', use: 'Traces across agents, APIs and services' },
    ],
  },
  {
    code: 'SYS',
    title: 'Business systems we integrate',
    blurb: 'The systems of record agents read from and write to, through official APIs.',
    items: [
      { name: 'Salesforce', use: 'Sales Cloud, Service Cloud, Experience Cloud, Data 360' },
      { name: 'Microsoft 365 · Dynamics 365', use: 'Teams, SharePoint, Outlook, Excel, Dataverse' },
      { name: 'HubSpot · GoHighLevel · Zoho', use: 'CRM, marketing automation, pipelines' },
      { name: 'SAP · Oracle NetSuite', use: 'S/4HANA, Business One, NetSuite ERP' },
      { name: 'QuickBooks Online · Xero · Sage Intacct', use: 'Accounting, AP/AR, reconciliation' },
      { name: 'Google Workspace · Slack · Notion · Airtable', use: 'Collaboration and lightweight databases' },
      { name: 'Zendesk · ServiceNow · Intercom', use: 'Customer service and IT service management' },
      { name: 'Workday · BambooHR · Gusto · Rippling', use: 'HR, payroll and onboarding' },
      { name: 'Shopify · Stripe', use: 'Commerce, billing and payments' },
      { name: 'kintone · freee · Money Forward · SmartHR', use: 'Systems common in Japanese mid-size companies' },
      { name: 'LINE · LINE WORKS · Chatwork', use: 'Messaging channels in Japan and wider Asia' },
    ],
  },
  {
    code: 'DAT',
    title: 'Data platform',
    blurb: 'A warehouse your dashboards, forecasts and AI assistants can all trust.',
    items: [
      { name: 'Snowflake', use: 'Cloud warehouse, secure data sharing' },
      { name: 'Databricks', use: 'Lakehouse, ML and large-scale processing' },
      { name: 'Google BigQuery', use: 'Serverless warehouse on Google Cloud' },
      { name: 'Microsoft Fabric', use: 'OneLake, pipelines and Power BI on one platform' },
      { name: 'Amazon Redshift', use: 'Warehouse inside AWS' },
      { name: 'dbt', use: 'Tested, documented SQL models' },
      { name: 'Fivetran · Airbyte', use: 'Managed and open-source connectors' },
      { name: 'Azure Data Factory', use: 'Pipelines for Azure and on-premises sources' },
      { name: 'Apache Airflow · Dagster', use: 'Orchestration and scheduling' },
    ],
  },
  {
    code: 'BIA',
    title: 'BI and analytics',
    blurb: 'Dashboards people open without being reminded.',
    items: [
      { name: 'Power BI', use: 'Microsoft-centric reporting with row-level security' },
      { name: 'Tableau', use: 'Visual analytics in the Salesforce ecosystem' },
      { name: 'Looker · Looker Studio', use: 'Semantic modeling and reporting on Google Cloud' },
      { name: 'Metabase', use: 'Lightweight self-serve BI' },
      { name: 'Streamlit', use: 'Internal data apps in Python' },
    ],
  },
  {
    code: 'MLE',
    title: 'Data science and ML',
    blurb: 'Forecasts and predictions with honest error bars.',
    items: [
      { name: 'Python · pandas · Polars', use: 'Data preparation and analysis' },
      { name: 'scikit-learn · LightGBM · XGBoost', use: 'Classification, regression, scoring' },
      { name: 'statsforecast · Prophet', use: 'Time-series and hierarchical forecasting' },
      { name: 'PyTorch', use: 'Deep learning and fine-tuning' },
      { name: 'MLflow', use: 'Experiment tracking and model registry' },
    ],
  },
  {
    code: 'ENG',
    title: 'Cloud and engineering',
    blurb: 'Deployed in your accounts, reproducible, and handed over with the keys.',
    items: [
      { name: 'AWS · Microsoft Azure · Google Cloud', use: 'Deployed in your account and region' },
      { name: 'Docker · Terraform', use: 'Reproducible infrastructure as code' },
      { name: 'GitHub Actions', use: 'CI/CD with automated tests and evaluations' },
      { name: 'FastAPI · TypeScript', use: 'APIs, integrations and internal apps' },
    ],
  },
  {
    code: 'SEC',
    title: 'Security and governance',
    blurb: 'Built in from the first commit, not bolted on before launch.',
    items: [
      { name: 'SSO with Entra ID · Okta · Google', use: 'People sign in with the accounts they already have' },
      { name: 'Role-based and row-level access', use: 'AI sees only what the user is allowed to see' },
      { name: 'PII redaction · audit logs', use: 'Sensitive fields masked, every agent action recorded' },
      { name: 'Data residency', use: 'Region-pinned deployments in Japan, the US or elsewhere' },
      { name: 'Compliance-aware design', use: 'HIPAA-eligible services for US healthcare, APPI-aware handling in Japan' },
    ],
  },
];

export const stackCount = stack.reduce((n, g) => n + g.items.length, 0);
