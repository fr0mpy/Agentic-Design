#!/bin/bash

# Agentic Design - Development Setup Script

echo "🚀 Setting up Agentic Design development environment..."
echo

# Check Node.js version
echo "📋 Checking prerequisites..."
NODE_VERSION=$(node --version 2>/dev/null || echo "not found")
if [[ "$NODE_VERSION" == "not found" ]]; then
    echo "❌ Node.js not found. Please install Node.js >= 18.0.0"
    exit 1
fi

# Check if Node version is >= 18
NODE_MAJOR=$(echo $NODE_VERSION | cut -d. -f1 | sed 's/v//')
if [[ $NODE_MAJOR -lt 18 ]]; then
    echo "❌ Node.js version $NODE_VERSION found. Please upgrade to >= 18.0.0"
    exit 1
fi

echo "✅ Node.js $NODE_VERSION (compatible)"

# Check npm version
NPM_VERSION=$(npm --version 2>/dev/null || echo "not found")
if [[ "$NPM_VERSION" == "not found" ]]; then
    echo "❌ npm not found. Please install npm >= 8.0.0"
    exit 1
fi

echo "✅ npm $NPM_VERSION"
echo

# Install dependencies
echo "📦 Installing dependencies..."
npm install
if [[ $? -ne 0 ]]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo "✅ Dependencies installed"
echo

# Copy environment template
if [[ ! -f .env ]]; then
    echo "🔧 Creating environment configuration..."
    cp .env.example .env
    echo "✅ Created .env file from template"
    echo "📝 Edit .env file with your API keys when ready for live mode"
else
    echo "✅ .env file already exists"
fi

echo

# Test the setup
echo "🧪 Testing pipeline setup..."
npm run dev:test
if [[ $? -ne 0 ]]; then
    echo "❌ Pipeline test failed"
    exit 1
fi

echo
echo "🎉 Setup complete! 🎉"
echo
echo "Quick start commands:"
echo "  npm run dev:test          # Test pipeline setup"
echo "  npm run dev:run           # Run pipeline simulation"
echo "  npm run dev:watch         # Start development with hot reload"
echo "  npm run workspace:open    # Open VS Code workspace"
echo
echo "For full command list, see: npm run"
echo
echo "Ready to build the future of design automation! ✨"