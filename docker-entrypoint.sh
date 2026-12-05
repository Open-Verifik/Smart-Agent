#!/bin/sh
set -e

export __VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS=verifik.app

cd /usr/src/app/frontend

# Clean Angular's persistent disk cache on every start.
# This prevents EACCES/unlink errors on .angular/cache/.../vite/deps_ssr/_metadata.json
# and similar Vite cache issues that commonly occur with bind mounts on Docker Desktop (macOS/Windows).
# The cache can easily end up with stale files or ownership mismatches from previous container runs or host builds.
rm -rf .angular/cache 2>/dev/null || true
mkdir -p .angular/cache
# Ensure the cache dir is fully writable in the current container context (root).
# On some Docker Desktop FS layers (virtiofs), explicit chmod helps avoid transient EACCES on unlink/rename during Vite dep optimization.
chmod -R 777 .angular 2>/dev/null || true

if [ ! -d node_modules/@angular/cli ]; then
    echo "Installing frontend dependencies (Linux)..."
    npm install --force
fi

probe_port() {
    node -e "const s=require('net').connect(5555,'127.0.0.1',()=>process.exit(0));s.on('error',()=>process.exit(1));setTimeout(()=>process.exit(1),2000);"
}

npm run start:docker &
APP_PID=$!

trap 'kill -TERM "$APP_PID" 2>/dev/null || true; wait "$APP_PID" 2>/dev/null || true; exit 0' TERM INT

waited=0
ready=0
while [ "$waited" -lt 120 ]; do
    if ! kill -0 "$APP_PID" 2>/dev/null; then
        echo "[entrypoint] ng serve exited during startup" >&2
        exit 1
    fi
    if probe_port; then
        ready=1
        break
    fi
    sleep 5
    waited=$((waited + 5))
done

if [ "$ready" -ne 1 ]; then
    echo "[entrypoint] port 5555 failed to open within 120s — restarting smart-agent-frontend" >&2
    kill -TERM "$APP_PID" 2>/dev/null || true
    sleep 2
    kill -KILL "$APP_PID" 2>/dev/null || true
    exit 1
fi

fail_count=0
while true; do
    sleep 15
    if ! kill -0 "$APP_PID" 2>/dev/null; then
        echo "[entrypoint] ng serve exited — restarting container" >&2
        exit 1
    fi
    if probe_port; then
        fail_count=0
    else
        fail_count=$((fail_count + 1))
        echo "[entrypoint] port 5555 probe failed ($fail_count/3)" >&2
        if [ "$fail_count" -ge 3 ]; then
            echo "[entrypoint] port 5555 unresponsive — restarting smart-agent-frontend" >&2
            kill -TERM "$APP_PID" 2>/dev/null || true
            sleep 2
            kill -KILL "$APP_PID" 2>/dev/null || true
            exit 1
        fi
    fi
done
