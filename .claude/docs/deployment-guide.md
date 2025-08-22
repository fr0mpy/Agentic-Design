# Deployment & Infrastructure Guide

## 🚀 Deployment Strategy

### Development → Production Pipeline

```mermaid
graph LR
    Dev[Local Development] --> Test[Testing Environment]
    Test --> Staging[Staging Environment] 
    Staging --> Prod[Production Deployment]
    
    Dev --> Docker[Docker Container]
    Docker --> Registry[Container Registry]
    Registry --> Deploy[Deployment Platform]
```

## 🐳 Container Strategy

### Multi-Stage Dockerfile
```dockerfile
# Dockerfile
# Stage 1: Build
FROM node:18-alpine as builder

WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build
RUN npm prune --production

# Stage 2: Runtime
FROM node:18-alpine as runtime

# Security: Create non-root user
RUN addgroup -g 1001 -S nodejs
RUN adduser -S pipeline -u 1001

WORKDIR /app

# Copy built application
COPY --from=builder --chown=pipeline:nodejs /app/dist ./dist
COPY --from=builder --chown=pipeline:nodejs /app/node_modules ./node_modules
COPY --from=builder --chown=pipeline:nodejs /app/config ./config
COPY --from=builder --chown=pipeline:nodejs /app/package.json ./

# Security: Switch to non-root user
USER pipeline

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node dist/health-check.js

EXPOSE 3000
CMD ["node", "dist/index.js"]
```

### Docker Compose for Development
```yaml
# docker-compose.yml
version: '3.8'

services:
  agentic-design:
    build: .
    environment:
      - NODE_ENV=development
      - LOG_LEVEL=debug
      - CLI_MODE=presentation
    volumes:
      - ./config:/app/config
      - ./logs:/app/logs
    networks:
      - agentic-network

  # Optional: Local mock API server for development
  mock-apis:
    image: mockserver/mockserver:latest
    ports:
      - "1080:1080"
    environment:
      MOCKSERVER_INITIALIZATION_JSON_PATH: /config/mock-expectations.json
    volumes:
      - ./mock-config:/config
    networks:
      - agentic-network

networks:
  agentic-network:
    driver: bridge
```

## ☁️ Cloud Deployment Options

### Option 1: AWS Container Service (Recommended)
```yaml
# aws-deployment.yml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: agentic-design
  namespace: production
spec:
  replicas: 2
  selector:
    matchLabels:
      app: agentic-design
  template:
    metadata:
      labels:
        app: agentic-design
    spec:
      containers:
      - name: pipeline
        image: your-registry/agentic-design:latest
        ports:
        - containerPort: 3000
        env:
        - name: NODE_ENV
          value: "production"
        - name: FULLSTORY_API_KEY
          valueFrom:
            secretKeyRef:
              name: api-secrets
              key: fullstory-key
        - name: FIGMA_ACCESS_TOKEN
          valueFrom:
            secretKeyRef:
              name: api-secrets
              key: figma-token
        - name: OPENAI_API_KEY
          valueFrom:
            secretKeyRef:
              name: api-secrets
              key: openai-key
        resources:
          requests:
            memory: "256Mi"
            cpu: "250m"
          limits:
            memory: "512Mi"
            cpu: "500m"
        livenessProbe:
          httpGet:
            path: /health
            port: 3000
          initialDelaySeconds: 30
          periodSeconds: 10
        readinessProbe:
          httpGet:
            path: /ready
            port: 3000
          initialDelaySeconds: 5
          periodSeconds: 5
---
apiVersion: v1
kind: Service
metadata:
  name: agentic-design-service
spec:
  selector:
    app: agentic-design
  ports:
  - port: 80
    targetPort: 3000
  type: LoadBalancer
```

### Option 2: Serverless (AWS Lambda)
```yaml
# serverless.yml
service: agentic-design-pipeline

provider:
  name: aws
  runtime: nodejs18.x
  region: us-east-1
  timeout: 900  # 15 minutes for long pipeline runs
  memorySize: 1024
  environment:
    NODE_ENV: production
    FULLSTORY_API_KEY: ${ssm:/agentic-design/fullstory-key}
    FIGMA_ACCESS_TOKEN: ${ssm:/agentic-design/figma-token}
    OPENAI_API_KEY: ${ssm:/agentic-design/openai-key}

functions:
  runPipeline:
    handler: dist/lambda.handler
    events:
      - http:
          path: /pipeline/run
          method: post
      - schedule:
          rate: rate(1 hour)  # Optional: scheduled runs
          input:
            mode: "automated"
    layers:
      - ${cf:lambda-layers.NodeModulesLayerExport}

  healthCheck:
    handler: dist/health.handler
    events:
      - http:
          path: /health
          method: get

plugins:
  - serverless-webpack
  - serverless-offline

custom:
  webpack:
    webpackConfig: webpack.config.js
```

### Option 3: Railway/Render (Simple Deployment)
```yaml
# railway.json
{
  "build": {
    "builder": "DOCKERFILE"
  },
  "deploy": {
    "restartPolicyType": "ON_FAILURE",
    "sleepApplication": false,
    "numReplicas": 1
  }
}
```

## 🔐 Environment & Secrets Management

### Production Environment Variables
```bash
# Production .env template
NODE_ENV=production
LOG_LEVEL=info
CLI_MODE=quiet

# API Keys (use secret management service)
FULLSTORY_API_KEY=${VAULT:fullstory-key}
FULLSTORY_ORG_ID=${VAULT:fullstory-org}
FIGMA_ACCESS_TOKEN=${VAULT:figma-token}
FIGMA_FILE_KEY=${VAULT:figma-file}
OPENAI_API_KEY=${VAULT:openai-key}

# Infrastructure
REDIS_URL=${VAULT:redis-url}
DATABASE_URL=${VAULT:postgres-url}
S3_BUCKET=${VAULT:s3-bucket}

# Monitoring
DATADOG_API_KEY=${VAULT:datadog-key}
SENTRY_DSN=${VAULT:sentry-dsn}

# Performance
MAX_CONCURRENT_PIPELINES=3
PIPELINE_TIMEOUT_MS=900000
API_RATE_LIMIT_BUFFER=0.8
```

### AWS Secrets Manager Integration
```typescript
// src/config/secretsManager.ts
import { SecretsManager } from 'aws-sdk';

export class AWSSecretsManager {
  private client = new SecretsManager({
    region: process.env.AWS_REGION || 'us-east-1'
  });
  
  async getSecret(secretName: string): Promise<string> {
    try {
      const result = await this.client.getSecretValue({
        SecretId: secretName
      }).promise();
      
      return result.SecretString || '';
    } catch (error) {
      throw new Error(`Failed to retrieve secret ${secretName}: ${error.message}`);
    }
  }
  
  async getAllSecrets(): Promise<Record<string, string>> {
    const secretNames = [
      'agentic-design/fullstory-key',
      'agentic-design/figma-token', 
      'agentic-design/openai-key'
    ];
    
    const secrets = await Promise.all(
      secretNames.map(async name => ({
        key: name.split('/')[1],
        value: await this.getSecret(name)
      }))
    );
    
    return secrets.reduce((acc, { key, value }) => {
      acc[key.toUpperCase().replace('-', '_')] = value;
      return acc;
    }, {} as Record<string, string>);
  }
}
```

## 📊 Monitoring & Observability

### Production Logging Setup
```typescript
// src/utils/productionLogger.ts
import winston from 'winston';
import { DatadogWinston } from 'datadog-winston';

export const createProductionLogger = () => {
  const transports: winston.transport[] = [
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.json()
      )
    })
  ];
  
  // Add Datadog transport in production
  if (process.env.DATADOG_API_KEY) {
    transports.push(
      new DatadogWinston({
        apikey: process.env.DATADOG_API_KEY,
        hostname: process.env.HOSTNAME || 'agentic-design',
        service: 'agentic-design-pipeline',
        ddsource: 'nodejs'
      })
    );
  }
  
  return winston.createLogger({
    level: process.env.LOG_LEVEL || 'info',
    transports
  });
};
```

### Health Check Endpoints
```typescript
// src/health/healthCheck.ts
import express from 'express';
import { HealthChecker } from '../utils/healthCheck';

const router = express.Router();
const healthChecker = new HealthChecker();

router.get('/health', async (req, res) => {
  try {
    const result = await healthChecker.performHealthCheck();
    
    res.status(result.healthy ? 200 : 503).json({
      status: result.healthy ? 'healthy' : 'unhealthy',
      timestamp: result.timestamp,
      checks: result.checks
    });
  } catch (error) {
    res.status(503).json({
      status: 'unhealthy',
      error: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

router.get('/ready', async (req, res) => {
  // Readiness check - can the service handle requests?
  try {
    const configValid = ConfigurationManager.getInstance().validateConfiguration();
    const apiConnectivity = await healthChecker.checkAPIConnectivity();
    
    if (configValid && apiConnectivity) {
      res.status(200).json({ status: 'ready' });
    } else {
      res.status(503).json({ status: 'not ready' });
    }
  } catch (error) {
    res.status(503).json({ status: 'not ready', error: error.message });
  }
});

export default router;
```

## 🔄 CI/CD Pipeline

### GitHub Actions Workflow
```yaml
# .github/workflows/deploy.yml
name: Deploy Agentic Design Pipeline

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

env:
  REGISTRY: ghcr.io
  IMAGE_NAME: ${{ github.repository }}

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run type check
        run: npm run typecheck
      
      - name: Run linter
        run: npm run lint
      
      - name: Run tests
        run: npm run test:ci
        env:
          NODE_ENV: test
      
      - name: Upload coverage
        uses: codecov/codecov-action@v3

  build:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Set up Docker Buildx
        uses: docker/setup-buildx-action@v2
      
      - name: Log in to Container Registry
        uses: docker/login-action@v2
        with:
          registry: ${{ env.REGISTRY }}
          username: ${{ github.actor }}
          password: ${{ secrets.GITHUB_TOKEN }}
      
      - name: Extract metadata
        id: meta
        uses: docker/metadata-action@v4
        with:
          images: ${{ env.REGISTRY }}/${{ env.IMAGE_NAME }}
          tags: |
            type=ref,event=branch
            type=ref,event=pr
            type=sha
      
      - name: Build and push
        uses: docker/build-push-action@v4
        with:
          context: .
          push: true
          tags: ${{ steps.meta.outputs.tags }}
          labels: ${{ steps.meta.outputs.labels }}
          cache-from: type=gha
          cache-to: type=gha,mode=max

  deploy-staging:
    if: github.ref == 'refs/heads/main'
    needs: build
    runs-on: ubuntu-latest
    environment: staging
    steps:
      - name: Deploy to staging
        run: |
          # Deploy to staging environment
          echo "Deploying to staging..."
          
  deploy-production:
    if: github.ref == 'refs/heads/main'
    needs: [build, deploy-staging]
    runs-on: ubuntu-latest
    environment: production
    steps:
      - name: Deploy to production
        run: |
          # Deploy to production environment
          echo "Deploying to production..."
```

## 🔧 Production Configuration

### Performance Tuning
```typescript
// config/production.config.json
{
  "stages": [
    "01-ingest-fullstory",
    "02-analyze-user-behavior-ai", 
    "03-suggest-solutions-ai",
    "03a-human-ux-review",
    "04-search-figma-components",
    "05-generate-mockups"
  ],
  "performance": {
    "maxConcurrentPipelines": 3,
    "stageTimeoutMs": 300000,
    "apiRateLimitBuffer": 0.8,
    "circuitBreakerThreshold": 5,
    "circuitBreakerRecoveryMs": 60000
  },
  "retry": {
    "maxAttempts": 3,
    "baseDelayMs": 1000,
    "maxDelayMs": 10000,
    "backoffMultiplier": 2
  },
  "cli": {
    "mode": "quiet",
    "useColor": false,
    "logLevel": "info"
  },
  "humanStage": {
    "mode": "AI_ONLY",
    "timeoutMs": 30000
  },
  "cache": {
    "aiResponses": {
      "enabled": true,
      "ttlSeconds": 3600
    },
    "figmaComponents": {
      "enabled": true,
      "ttlSeconds": 86400
    }
  }
}
```

### Scaling Configuration
```typescript
// src/config/scalingConfig.ts
export interface ScalingConfig {
  horizontal: {
    minInstances: number;
    maxInstances: number;
    targetCPUPercent: number;
    targetMemoryPercent: number;
  };
  vertical: {
    memoryLimitMB: number;
    cpuLimitMillicores: number;
  };
  queue: {
    maxQueueSize: number;
    processingTimeoutMs: number;
    deadLetterQueue: boolean;
  };
}

export const PRODUCTION_SCALING: ScalingConfig = {
  horizontal: {
    minInstances: 2,
    maxInstances: 10,
    targetCPUPercent: 70,
    targetMemoryPercent: 80
  },
  vertical: {
    memoryLimitMB: 1024,
    cpuLimitMillicores: 1000
  },
  queue: {
    maxQueueSize: 100,
    processingTimeoutMs: 900000, // 15 minutes
    deadLetterQueue: true
  }
};
```

## 📈 Monitoring & Alerting

### Key Metrics to Monitor
```typescript
// src/monitoring/metrics.ts
export const CRITICAL_METRICS = {
  // Pipeline Performance
  'pipeline.execution_time_ms': 'Average pipeline execution time',
  'pipeline.success_rate': 'Percentage of successful pipeline runs',
  'pipeline.error_rate': 'Percentage of failed pipeline runs',
  
  // API Health
  'api.fullstory.response_time_ms': 'FullStory API response time',
  'api.figma.response_time_ms': 'Figma API response time', 
  'api.openai.response_time_ms': 'OpenAI API response time',
  'api.error_rate': 'External API error rate',
  
  // Resource Usage
  'system.memory_usage_percent': 'Memory usage percentage',
  'system.cpu_usage_percent': 'CPU usage percentage',
  'system.disk_usage_percent': 'Disk usage percentage',
  
  // Business Metrics
  'business.mockups_generated': 'Number of mockups generated',
  'business.insights_discovered': 'Number of UX insights found',
  'business.user_issues_resolved': 'Number of user issues addressed'
};
```

### Alert Thresholds
```yaml
# alerts.yml
alerts:
  - name: "High Pipeline Error Rate"
    condition: "pipeline.error_rate > 0.1"
    severity: "critical"
    notification: ["slack", "email"]
    
  - name: "Slow API Response"
    condition: "api.*.response_time_ms > 5000"
    severity: "warning"
    notification: ["slack"]
    
  - name: "Memory Usage High"
    condition: "system.memory_usage_percent > 0.85"
    severity: "warning"
    notification: ["slack"]
    
  - name: "Pipeline Timeout"
    condition: "pipeline.execution_time_ms > 600000"
    severity: "critical"
    notification: ["slack", "email", "pagerduty"]
```

This deployment guide provides multiple deployment options, from simple cloud platforms to enterprise Kubernetes deployments, with comprehensive monitoring and scaling strategies.