#!/usr/bin/env bash
set -euo pipefail
SHA="${1:?usage: production.sh <sha>}"
echo "deploying ${SHA} to production..."
kubectl set image deployment/orders-api orders-api="ghcr.io/orders-api:${SHA}" -n production
kubectl rollout status deployment/orders-api -n production --timeout=180s
