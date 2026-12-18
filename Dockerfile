FROM python:3.12-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    POE2_HOST=0.0.0.0 \
    PORT=8766

WORKDIR /app

COPY index.html styles.css app.js official_price.js server.py ./
COPY data ./data
COPY _scripts/live_currency.json _scripts/live_essences.json _scripts/scout_items_raw.json ./_scripts/

EXPOSE 8766

HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD python -c "import os, urllib.request; urllib.request.urlopen(f'http://127.0.0.1:{os.environ.get(\"PORT\",\"8766\")}/healthz', timeout=4)"

CMD ["python", "server.py"]
