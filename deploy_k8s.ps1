# Apply MongoDB first (Database)
kubectl apply -f wanderwallet/k8s/mongodb.yaml

# Apply Backend Services (Auth, Trip, Expense)
kubectl apply -f wanderwallet/k8s/backend.yaml

# Apply Frontend
kubectl apply -f wanderwallet/k8s/frontend.yaml

Write-Host "WanderWallet is deploying to Kubernetes! ☸️" -ForegroundColor Green
kubectl get pods
