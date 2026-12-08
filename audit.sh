#!/bin/bash

# Configurações
SITE_URL="https://formacoes.magaf.ao" # Substitui pelo teu link real
REPORT_DIR="audit-reports"
mkdir -p "$REPORT_DIR"

echo "🚀 A iniciar Auditoria Completa do site $SITE_URL..."
echo "--------------------------------------------------"

# 1. LIGHTHOUSE (Performance, SEO, Acessibilidade)
echo "🔍 1/3: A correr Lighthouse (Performance e SEO)..."
npx lighthouse "$SITE_URL" \
  --output json \
  --output html \
  --output-path "$REPORT_DIR/lighthouse" \
  --chrome-flags="--headless" \
  --port=9222 \
  --quiet
echo "✅ Relatório Lighthouse gerado em $REPORT_DIR/lighthouse.report.html"

# 2. VERIFICAÇÃO DE LINKS QUEBRADOS (Linkinator)
echo "🔗 2/3: A verificar links quebrados..."
npx linkinator "$SITE_URL" --recurse --skip "mailto:,tel:,wa.me" --format json > "$REPORT_DIR/broken-links.json"
if [ $? -eq 0 ]; then
  echo "✅ Nenhum link quebrado encontrado."
else
  echo "⚠️ Atenção: Foram encontrados links quebrados. Verifica $REPORT_DIR/broken-links.json"
fi

# 3. TESTES DE INTERFACE E CONSOLE (Playwright)
echo "🖥️  3/3: A correr testes de interface e console..."
npx playwright test --config=playwright.audit.config.ts

echo "--------------------------------------------------"
echo "🎉 Auditoria concluída!"
echo "Abre o ficheiro $REPORT_DIR/lighthouse.report.html no teu browser para ver os resultados de performance."