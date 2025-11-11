#!/bin/bash

# Prompt Generator UI Test Runner
# Runs different test suites with various options

echo "🧪 Prompt Generator UI Test Suite"
echo "=================================="
echo ""

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to run tests
run_tests() {
  local test_type=$1
  local test_path=$2
  
  echo -e "${BLUE}Running ${test_type}...${NC}"
  npm test -- --testPathPattern="${test_path}" --verbose
  
  if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ ${test_type} passed${NC}"
  else
    echo -e "${YELLOW}✗ ${test_type} failed${NC}"
    return 1
  fi
  echo ""
}

# Parse command line arguments
case "$1" in
  "unit")
    echo "Running Unit Tests Only"
    run_tests "Unit Tests" "__tests__/(services|stores|components|hooks)"
    ;;
  "integration")
    echo "Running Integration Tests Only"
    run_tests "Integration Tests" "__tests__/integration"
    ;;
  "accessibility")
    echo "Running Accessibility Tests Only"
    run_tests "Accessibility Tests" "__tests__/accessibility"
    ;;
  "coverage")
    echo "Running All Tests with Coverage"
    npm test -- --coverage --verbose
    ;;
  "watch")
    echo "Running Tests in Watch Mode"
    npm test -- --watch
    ;;
  "ci")
    echo "Running Tests for CI/CD"
    npm test -- --coverage --ci --maxWorkers=2
    ;;
  *)
    echo "Running All Tests"
    echo ""
    
    run_tests "Unit Tests" "__tests__/(services|stores|components|hooks)"
    run_tests "Integration Tests" "__tests__/integration"
    run_tests "Accessibility Tests" "__tests__/accessibility"
    
    echo -e "${GREEN}=================================="
    echo -e "All Test Suites Completed"
    echo -e "==================================${NC}"
    ;;
esac
