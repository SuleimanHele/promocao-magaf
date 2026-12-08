import { test, expect } from '@playwright/test';

const SITE_URL = 'https://formacoes.magaf.ao'; // Substitui pelo teu domínio de produção

test('Auditoria de UI e Console', async ({ page }) => {
  const consoleErrors: string[] = [];
  
  // Ouve os erros do console
  page.on('console', msg => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });

  // Abre o site
  await page.goto(SITE_URL, { waitUntil: 'networkidle' });
  
  // 1. Verifica se não há erros no console
  if (consoleErrors.length > 0) {
    console.error('❌ Erros encontrados no console:', consoleErrors);
  } else {
    console.log('✅ Nenhum erro no console.');
  }

  // 2. Verifica se o botão principal de WhatsApp está visível e tem o link certo
  const whatsappButton = page.getByRole('link', { name: /whatsapp/i }).first();
  await expect(whatsappButton).toBeVisible();
  
  const href = await whatsappButton.getAttribute('href');
  if (href && href.includes('wa.me/244936351564')) {
    console.log('✅ Botão de WhatsApp com link correto.');
  } else {
    console.error('❌ Botão de WhatsApp com link incorreto:', href);
  }

  // 3. Testa a responsividade básica (verifica se o menu hambúrguer existe no mobile)
  await page.setViewportSize({ width: 375, height: 812 }); // Tamanho iPhone X
  const menuButton = page.locator('button[aria-label*="menu"]');
  if (await menuButton.isVisible()) {
    console.log('✅ Menu mobile visível.');
  } else {
    console.error('❌ Menu mobile não encontrado.');
  }
});