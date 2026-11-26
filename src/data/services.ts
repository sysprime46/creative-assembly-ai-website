export type ServiceId = 'genai' | 'automation' | 'data';

export interface Service {
  id: ServiceId;
  code: string;
  anchor: string;
  title: string;
  /** compact name for filters and chips */
  label: string;
  short: string;
  pitch: string;
  offerings: { title: string; text: string }[];
  plugsInto: string[];
  firstStep: string;
}

export const services: Service[] = [
  {
    id: 'genai',
    code: '01',
    anchor: 'generative-ai',
    title: 'Generative AI systems',
    label: 'Generative AI',
    short: 'Assistants, retrieval and document AI that work from your own knowledge, not the open internet.',
    pitch:
      'We build generative AI products for businesses in Asia and the US: assistants that answer from your manuals and policies, recommendation engines, document pipelines and search. Each one is grounded in your data, respects who is allowed to see what, and ships with tests that show how well it actually works.',
    offerings: [
      {
        title: 'Knowledge assistants (RAG)',
        text: 'Answers grounded in your manuals, policies, tickets and drawings, with citations and permission-aware retrieval.',
      },
      {
        title: 'Customer and employee chatbots',
        text: 'Multilingual assistants for your website, LINE, Teams or Slack that know when to hand a conversation to a person.',
      },
      {
        title: 'Recommendation systems',
        text: 'Product, content and next-best-action recommendations for online stores, sales teams and service desks.',
      },
      {
        title: 'Document intelligence',
        text: 'Extraction and validation for invoices, purchase orders, claims, KYC files and medical forms.',
      },
      {
        title: 'Catalog and technical search',
        text: 'Semantic and hybrid search across product catalogs, specifications and engineering documentation.',
      },
      {
        title: 'Talk to your data',
        text: 'Plain-language questions over your warehouse, answered with governed SQL, tables and charts.',
      },
      {
        title: 'Call and meeting intelligence',
        text: 'Transcription, summaries and QA scoring for contact centers, sales calls and internal meetings.',
      },
      {
        title: 'Evaluation and guardrails',
        text: 'Test sets, quality metrics, PII redaction and monitoring, so quality is measured instead of assumed.',
      },
    ],
    plugsInto: [
      'Claude',
      'GPT',
      'Gemini',
      'Llama · Qwen · Mistral',
      'Amazon Bedrock',
      'Microsoft Foundry',
      'Vertex AI',
      'SharePoint',
      'Confluence',
      'Box',
      'Teams',
      'Slack',
      'LINE',
    ],
    firstStep: 'A 4–6 week pilot on one use case, built on your real documents and measured against a baseline.',
  },
  {
    id: 'automation',
    code: '02',
    anchor: 'agentic-automation',
    title: 'Agentic workflow automation',
    label: 'Automation',
    short: 'Agents that work inside your ERP, CRM, accounting, HR and marketing tools, with people approving what matters.',
    pitch:
      'Most of the work worth automating lives between systems: an order in an inbox that has to reach the ERP, a lead that needs research before routing, an invoice that has to match a PO. We build agents on top of the tools you already pay for, give them narrow permissions and clear hand-offs, and log every action they take.',
    offerings: [
      {
        title: 'Order-to-cash',
        text: 'Purchase orders from email or EDI into your ERP, invoices out to QuickBooks, Xero or freee, exceptions routed to a person.',
      },
      {
        title: 'Procure-to-pay',
        text: 'Invoice capture, three-way matching and approvals routed through Teams or Slack.',
      },
      {
        title: 'Sales and lead operations',
        text: 'Lead research, scoring, routing and follow-up drafts in Salesforce, HubSpot or GoHighLevel.',
      },
      {
        title: 'Customer service agents',
        text: 'Agentforce and custom agents that resolve routine cases and pass the rest on with full context.',
      },
      {
        title: 'Month-end close support',
        text: 'Reconciliations, variance commentary and missing-document follow-ups that take days out of the close.',
      },
      {
        title: 'HR and onboarding',
        text: 'Offer-to-day-one workflows across BambooHR or SmartHR, Microsoft 365 accounts and IT tickets.',
      },
      {
        title: 'Marketing operations',
        text: 'Campaign reporting, content workflows and CRM hygiene across HubSpot, GoHighLevel and ad platforms.',
      },
      {
        title: 'Copilots for Microsoft 365',
        text: 'Copilot Studio agents and Power Automate flows grounded in SharePoint, Outlook and Teams.',
      },
    ],
    plugsInto: [
      'Salesforce · Agentforce',
      'Microsoft 365',
      'Power Automate',
      'Copilot Studio',
      'Dynamics 365',
      'HubSpot',
      'GoHighLevel',
      'SAP',
      'NetSuite',
      'QuickBooks',
      'Xero',
      'Airtable',
      'Zendesk',
      'ServiceNow',
      'BambooHR',
      'kintone',
      'freee',
      'SmartHR',
      'n8n',
      'MCP',
    ],
    firstStep: 'Map one end-to-end process, then automate its highest-volume path first, with approval steps built in.',
  },
  {
    id: 'data',
    code: '03',
    anchor: 'data-analytics',
    title: 'Data engineering, analytics and BI',
    label: 'Data & analytics',
    short: 'Warehouses, pipelines, dashboards and forecasts that give people and AI the same trusted numbers.',
    pitch:
      'AI is only as good as the data under it, and so are management meetings. We consolidate your ERP, CRM, accounting and operational data into a modern warehouse, model it so revenue means the same thing everywhere, and build the dashboards, forecasts and predictive models your teams use every week.',
    offerings: [
      {
        title: 'Modern data warehouse',
        text: 'Snowflake, BigQuery, Databricks or Microsoft Fabric, modeled with dbt and documented.',
      },
      {
        title: 'ERP and CRM pipelines',
        text: 'Reliable ETL/ELT from Salesforce, HubSpot, SAP, NetSuite, QuickBooks, kintone and your own databases.',
      },
      {
        title: 'Semantic layer and KPIs',
        text: 'One definition of revenue, margin and churn, shared by dashboards, spreadsheets and AI assistants.',
      },
      {
        title: 'BI and dashboards',
        text: 'Executive, sales, operations and finance dashboards in Power BI, Tableau or Looker.',
      },
      {
        title: 'Forecasting',
        text: 'Demand, revenue, cash and staffing forecasts at SKU, site or team level, with error tracking.',
      },
      {
        title: 'Predictive analytics and ML',
        text: 'Churn, credit risk, no-show, lead scoring and predictive maintenance models, deployed and monitored.',
      },
      {
        title: 'Data quality and governance',
        text: 'Tests, lineage, access controls and data contracts that keep pipelines honest.',
      },
      {
        title: 'Embedded analytics',
        text: 'Customer-facing reports and portals built on the same governed data.',
      },
    ],
    plugsInto: [
      'Snowflake',
      'Databricks',
      'BigQuery',
      'Microsoft Fabric',
      'Redshift',
      'PostgreSQL',
      'dbt',
      'Fivetran',
      'Airbyte',
      'Azure Data Factory',
      'Airflow',
      'Dagster',
      'Power BI',
      'Tableau',
      'Looker',
      'Python',
    ],
    firstStep: 'A data audit, then one high-value dashboard or forecast running in production within 6–8 weeks.',
  },
];

export const serviceById = Object.fromEntries(services.map((s) => [s.id, s])) as Record<ServiceId, Service>;

/** Systems shown in the scrolling strip under the hero */
export const systems = [
  'Salesforce',
  'Agentforce',
  'Microsoft 365',
  'Azure',
  'Power Platform',
  'SAP',
  'NetSuite',
  'Dynamics 365',
  'HubSpot',
  'GoHighLevel',
  'QuickBooks',
  'Xero',
  'freee',
  'kintone',
  'Airtable',
  'Snowflake',
  'Databricks',
  'BigQuery',
  'Microsoft Fabric',
  'Power BI',
  'Tableau',
  'Slack',
  'Zendesk',
  'ServiceNow',
];
