#!/usr/bin/env bash

set -e

GENERATOR_IMAGE="tech-hw3-generator"
REPORTER_IMAGE="tech-hw3-reporter"
PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DATA_DIR="$PROJECT_DIR/data"
LOCAL_DATA_DIR="$PROJECT_DIR/local_data"

mkdir -p "$DATA_DIR" "$LOCAL_DATA_DIR"

case "$1" in
  build_generator)
    docker build -t "$GENERATOR_IMAGE" "$PROJECT_DIR/generator"
    ;;
  run_generator)
    docker run --rm -v "$DATA_DIR:/data" "$GENERATOR_IMAGE"
    ;;
  create_local_data)
    python3 "$PROJECT_DIR/generator/generate.py" "$LOCAL_DATA_DIR"
    ;;
  build_reporter)
    docker build -t "$REPORTER_IMAGE" "$PROJECT_DIR/reporter"
    ;;
  run_reporter)
    docker run --rm -v "$DATA_DIR:/data" "$REPORTER_IMAGE"
    ;;
  structure)
    find "$PROJECT_DIR" -print | sed "s|$PROJECT_DIR|.|"
    ;;
  clear_data)
    find "$DATA_DIR" -type f \( -name "*.csv" -o -name "*.html" \) -delete
    ;;
  inside_generator)
    docker run --rm -v "$DATA_DIR:/data" "$GENERATOR_IMAGE" sh -c "ls -la /data"
    ;;
  inside_reporter)
    docker run --rm -v "$DATA_DIR:/data" "$REPORTER_IMAGE" sh -c "ls -la /data"
    ;;
  report_server)
    docker run --rm -p 8080:80 -v "$DATA_DIR:/usr/share/nginx/html:ro" nginx:alpine
    ;;
  *)
    echo "Usage: ./run.sh {build_generator|run_generator|create_local_data|build_reporter|run_reporter|structure|clear_data|inside_generator|inside_reporter|report_server}"
    exit 1
    ;;
esac

