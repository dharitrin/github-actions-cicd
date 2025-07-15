#!/usr/bin/env bash
set -euo pipefail
SHA="${1:?usage: staging.sh <sha>}"
echo "deploying ${SHA} to staging..."
kubectl set image deployment/orders-api orders-api="ghcr.io/orders-api:${SHA}" -n staging
kubectl rollout status deployment/orders-api -n staging --timeout=120s
