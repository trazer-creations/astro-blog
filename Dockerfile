FROM node:24-alpine
WORKDIR /workspace
# Keep the container alive in the background so Antigravity can attach to it
CMD ["sh", "-c", "while true; do sleep 3600; done"]
